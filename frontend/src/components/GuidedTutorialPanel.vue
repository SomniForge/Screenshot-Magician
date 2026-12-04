<script setup lang="ts">
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import type { TutorialStep } from '@/features/magician/types';

const GAP = 16;
const EDGE = 12;
// Menus open below their button, so the card keeps clear of this much width around it.
const MENU_HALF_WIDTH = 330;

const { t } = useI18n();

const props = defineProps<{
  canvasHeight: number;
  canvasWidth: number;
  isStepComplete: boolean;
  step: TutorialStep;
  stepCount: number;
  stepIndex: number;
  target: string | null;
}>();

const emit = defineEmits<{
  (event: 'close'): void;
  (event: 'choose-screenshot'): void;
  (event: 'go-to-step', index: number): void;
}>();

const cardRef = ref<HTMLElement | null>(null);
const spot = reactive({ visible: false, left: 0, top: 0, width: 0, height: 0 });
const card = reactive({ left: 0, top: 0 });
let frame = 0;

const isFinished = computed(() => props.stepIndex >= props.stepCount);
const canContinue = computed(() => props.isStepComplete || !props.step.isRequired);

const placeCard = (rect: DOMRect | null, opensMenu: boolean) => {
  const width = cardRef.value?.offsetWidth ?? 0;
  const height = cardRef.value?.offsetHeight ?? 0;
  const maxLeft = window.innerWidth - width - EDGE;
  const maxTop = window.innerHeight - height - EDGE;
  let left = (window.innerWidth - width) / 2;
  let top = rect ? maxTop : (window.innerHeight - height) / 2;

  if (rect) {
    const isButton = rect.height < 80;
    const middle = rect.left + rect.width / 2;
    const besideTop = rect.top + (rect.height - height) / 2;

    if (isButton && window.innerHeight - rect.bottom >= height + GAP) {
      top = rect.bottom + GAP;
      left = middle - width / 2;
      if (opensMenu) {
        left = middle - MENU_HALF_WIDTH - width;
        if (left < EDGE) left = middle + MENU_HALF_WIDTH;
      }
    } else if (rect.left >= width + GAP + EDGE) {
      left = rect.left - GAP - width;
      top = besideTop;
    } else if (window.innerWidth - rect.right >= width + GAP + EDGE) {
      left = rect.right + GAP;
      top = besideTop;
    }
  }

  card.left = Math.round(Math.max(EDGE, Math.min(left, maxLeft)));
  card.top = Math.round(Math.max(EDGE, Math.min(top, maxTop)));
};

// Follows the highlighted control through resizes, scrolling and layout changes.
const followTarget = () => {
  const element = props.target ? document.querySelector(`[data-tour="${props.target}"]`) : null;
  const rect = element?.getBoundingClientRect() ?? null;

  spot.visible = Boolean(rect);
  if (rect) {
    spot.left = rect.left - 6;
    spot.top = rect.top - 6;
    spot.width = rect.width + 12;
    spot.height = rect.height + 12;
  }

  // On wide screens the character name is a plain field in the toolbar, without a menu.
  placeCard(rect, Boolean(props.step.opensMenu && element?.matches('button')));
  frame = window.requestAnimationFrame(followTarget);
};

onMounted(followTarget);
onUnmounted(() => window.cancelAnimationFrame(frame));
</script>

<template>
  <Teleport to="body">
    <div
      v-if="spot.visible"
      class="tour-spot"
      :style="{ left: `${spot.left}px`, top: `${spot.top}px`, width: `${spot.width}px`, height: `${spot.height}px` }"
    ></div>

    <section
      ref="cardRef"
      class="tour-card"
      role="dialog"
      aria-labelledby="tour-title"
      :style="{ left: `${card.left}px`, top: `${card.top}px` }"
    >
      <div class="tour-head">
        <span v-if="!isFinished">{{ t('tutorial.stepOf', { step: stepIndex + 1, total: stepCount }) }}</span>
        <span v-if="isStepComplete && !isFinished" class="tour-done">
          <v-icon icon="mdi-check" size="16"></v-icon>
          {{ t('tutorial.done') }}
        </span>
        <v-btn
          icon="mdi-close"
          size="x-small"
          variant="text"
          class="tour-close"
          :title="t('tutorial.end')"
          :aria-label="t('tutorial.end')"
          @click="emit('close')"
        ></v-btn>
      </div>
      <div class="tour-progress">
        <div :style="{ width: `${(Math.min(stepIndex + (isStepComplete ? 1 : 0), stepCount) / stepCount) * 100}%` }"></div>
      </div>

      <div aria-live="polite">
        <h2 id="tour-title">{{ t(`tutorial.steps.${step.id}.title`) }}</h2>
        <p>
          {{ t(`tutorial.steps.${step.id}.body`, {
            width: canvasWidth,
            height: canvasHeight,
            censor: t('toolbar.censor')
          }) }}
        </p>
      </div>

      <div class="tour-actions">
        <v-btn v-if="stepIndex > 0 && !isFinished" variant="text" @click="emit('go-to-step', stepIndex - 1)">
          {{ t('tutorial.back') }}
        </v-btn>
        <v-spacer></v-spacer>
        <v-btn v-if="isFinished" color="#64b5f6" variant="flat" @click="emit('close')">
          {{ t('tutorial.finish') }}
        </v-btn>
        <v-btn
          v-else-if="step.id === 'screenshot' && !isStepComplete"
          color="#64b5f6"
          variant="flat"
          @click="emit('choose-screenshot')"
        >
          {{ t('tutorial.chooseFile') }}
        </v-btn>
        <v-btn
          v-else
          :disabled="!canContinue"
          :color="isStepComplete ? '#64b5f6' : undefined"
          :variant="isStepComplete ? 'flat' : 'tonal'"
          @click="emit('go-to-step', stepIndex + 1)"
        >
          {{ isStepComplete || step.isRequired ? t('tutorial.next') : t('tutorial.skipStep') }}
        </v-btn>
      </div>
    </section>
  </Teleport>
</template>

<style scoped>
/* Both sit below Vuetify's menus and dialogs, and the spotlight never blocks the editor. */
.tour-spot {
  position: fixed;
  z-index: 1900;
  border: 2px solid #64b5f6;
  border-radius: 8px;
  box-shadow: 0 0 0 9999px rgba(8, 10, 12, 0.5);
  pointer-events: none;
}

.tour-card {
  position: fixed;
  z-index: 1901;
  width: min(340px, calc(100vw - 24px));
  padding: 14px 18px 16px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 10px;
  background: #1a1c1d;
  color: #f5f7fa;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
  font-size: 0.9375rem;
  line-height: 1.5;
}

.tour-head {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #a9afb6;
  font-size: 0.8125rem;
}

.tour-done {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: #66bb6a;
}

.tour-close {
  margin: 0 -8px 0 auto;
}

.tour-progress {
  height: 3px;
  margin: 6px 0 14px;
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
}

.tour-progress > div {
  height: 100%;
  background: #64b5f6;
  transition: width 0.25s ease;
}

.tour-card h2 {
  font-size: 1.125rem;
  line-height: 1.3;
}

.tour-card p {
  margin: 6px 0 16px;
  color: #c9ced4;
}

.tour-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.tour-actions :deep(.v-btn) {
  letter-spacing: 0;
  text-transform: none;
}
</style>
