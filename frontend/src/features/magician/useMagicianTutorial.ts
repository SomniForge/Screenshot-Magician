import { computed, ref, watch, type Ref } from 'vue';
import Cookies from 'js-cookie';
import type { AnalyticsParams } from '@/composables/useAnalytics';
import { TUTORIAL_DISMISSED_COOKIE, TUTORIAL_STEP_STORAGE_KEY } from './constants';
import { tutorialSteps } from './content';
import type { ChatOverlay, TutorialStepId } from './types';

const AUTO_ADVANCE_DELAY_MS = 700;

interface UseMagicianTutorialOptions {
  activeChatOverlay: Readonly<Ref<ChatOverlay | null>>;
  characterName: Ref<string>;
  chatOverlays: Ref<ChatOverlay[]>;
  chatlogText: Ref<string>;
  droppedImageSrc: Ref<string | null>;
  dropZoneHeight: Ref<number | null>;
  dropZoneWidth: Ref<number | null>;
  getAnalyticsContext: () => AnalyticsParams;
  hasAnyEditorWork: () => boolean;
  imageTransform: { x: number; y: number; scale: number };
  isChatDraggingEnabled: Ref<boolean>;
  isImageDraggingEnabled: Ref<boolean>;
  selectedText: { lineIndex: number };
  trackEvent: (name: string, params?: AnalyticsParams) => void;
}

/** Walks the user through making a screenshot with their own picture and chat log. */
export const useMagicianTutorial = (options: UseMagicianTutorialOptions) => {
  const isTutorialActive = ref(false);
  const tutorialStepIndex = ref(0);
  const completedSteps = ref(new Set<TutorialStepId>());
  const hasSavedImage = ref(false);
  const positionOnEntry = ref('');
  let advanceTimer: number | null = null;

  const currentTutorialStep = computed(() => tutorialSteps[tutorialStepIndex.value]);

  // Moving the picture or the chat counts as done once it differs from where the step began.
  const currentPosition = computed(() => JSON.stringify(
    currentTutorialStep.value.id === 'move' ? options.activeChatOverlay.value?.transform ?? null : options.imageTransform
  ));

  const isConditionMet = computed(() => {
    switch (currentTutorialStep.value.id) {
      case 'screenshot':
        return Boolean(options.droppedImageSrc.value);
      case 'character':
        return options.characterName.value.trim().length > 0;
      case 'paste':
        return options.chatlogText.value.trim().length > 0;
      case 'parse':
        return options.chatOverlays.value.some((overlay) => overlay.parsedLines.length > 0);
      case 'censor':
        return options.chatOverlays.value.some((overlay) => overlay.censoredRegions.length > 0);
      case 'save':
        return hasSavedImage.value;
      case 'finish':
        return true;
      default:
        return currentPosition.value !== positionOnEntry.value;
    }
  });

  const isTutorialStepComplete = computed(() =>
    isConditionMet.value || completedSteps.value.has(currentTutorialStep.value.id)
  );

  // Censoring takes two actions, so the spotlight moves to the toolbar once text is selected.
  const tutorialTarget = computed(() =>
    currentTutorialStep.value.id === 'censor' && options.selectedText.lineIndex !== -1
      ? 'censor'
      : currentTutorialStep.value.target
  );

  const cancelAutoAdvance = () => {
    if (advanceTimer !== null) window.clearTimeout(advanceTimer);
    advanceTimer = null;
  };

  const goToTutorialStep = (index: number) => {
    cancelAutoAdvance();
    tutorialStepIndex.value = Math.min(Math.max(index, 0), tutorialSteps.length - 1);
    positionOnEntry.value = currentPosition.value;

    const { id } = currentTutorialStep.value;
    options.isImageDraggingEnabled.value = id === 'frame';
    options.isChatDraggingEnabled.value = id === 'move';

    if (id !== 'finish') {
      window.sessionStorage.setItem(TUTORIAL_STEP_STORAGE_KEY, String(tutorialStepIndex.value));
    } else {
      window.sessionStorage.removeItem(TUTORIAL_STEP_STORAGE_KEY);
      Cookies.set(TUTORIAL_DISMISSED_COOKIE, 'true', { expires: 365 });
      options.trackEvent('tutorial_complete', {
        total_steps: tutorialSteps.length - 1,
        ...options.getAnalyticsContext()
      });
    }
  };

  const openTutorial = (startIndex = 0) => {
    completedSteps.value = new Set();
    hasSavedImage.value = false;

    if (!options.hasAnyEditorWork()) {
      options.dropZoneWidth.value = 800;
      options.dropZoneHeight.value = 600;
    }

    isTutorialActive.value = true;
    goToTutorialStep(startIndex);
    options.trackEvent('tutorial_begin', options.getAnalyticsContext());
  };

  const closeTutorial = () => {
    if (currentTutorialStep.value.id !== 'finish') {
      options.trackEvent('tutorial_skip', { tutorial_step: currentTutorialStep.value.id });
    }

    cancelAutoAdvance();
    options.isImageDraggingEnabled.value = false;
    options.isChatDraggingEnabled.value = false;
    isTutorialActive.value = false;
    window.sessionStorage.removeItem(TUTORIAL_STEP_STORAGE_KEY);
    Cookies.set(TUTORIAL_DISMISSED_COOKIE, 'true', { expires: 365 });
  };

  /** Opens for first-time visitors, and picks up where it was after a page reload. */
  const showTutorialIfNeeded = () => {
    const storedStep = window.sessionStorage.getItem(TUTORIAL_STEP_STORAGE_KEY);

    if (storedStep !== null && options.hasAnyEditorWork()) {
      openTutorial(Number(storedStep) || 0);
    } else if (Cookies.get(TUTORIAL_DISMISSED_COOKIE) !== 'true' && !options.hasAnyEditorWork()) {
      openTutorial();
    }
  };

  watch([tutorialStepIndex, isConditionMet], ([index, isMet], [previousIndex]) => {
    if (!isTutorialActive.value || !isMet) return;

    const { id, autoAdvance } = currentTutorialStep.value;
    completedSteps.value.add(id);
    // A step that was already done on entry (existing work, or going back) must not skip past itself.
    if (!autoAdvance || index !== previousIndex) return;

    cancelAutoAdvance();
    advanceTimer = window.setTimeout(() => goToTutorialStep(index + 1), AUTO_ADVANCE_DELAY_MS);
  });

  return {
    closeTutorial,
    currentTutorialStep,
    goToTutorialStep,
    isTutorialActive,
    isTutorialStepComplete,
    markTutorialImageSaved: () => {
      hasSavedImage.value = true;
    },
    openTutorial,
    showTutorialIfNeeded,
    tutorialStepIndex,
    tutorialTarget
  };
};
