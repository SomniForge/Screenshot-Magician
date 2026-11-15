import { defineStore } from 'pinia';
import { t } from '@/i18n';

// Browsers show their own text for the beforeunload prompt; this one is used for in-app navigation.
const unsavedNavigationMessage = () => t('notices.leaveUnsaved');

export const useUnsavedNavigationStore = defineStore('unsavedNavigation', {
  state: () => ({
    isEditorMounted: false,
    hasUnsavedChanges: false
  }),
  getters: {
    shouldWarnBeforeLeaving: (state) => state.isEditorMounted && state.hasUnsavedChanges
  },
  actions: {
    setEditorMounted(isMounted: boolean) {
      this.isEditorMounted = isMounted;
    },
    setHasUnsavedChanges(hasUnsavedChanges: boolean) {
      this.hasUnsavedChanges = hasUnsavedChanges;
    },
    reset() {
      this.isEditorMounted = false;
      this.hasUnsavedChanges = false;
    },
    confirmNavigation() {
      if (typeof window === 'undefined' || !this.shouldWarnBeforeLeaving) {
        return true;
      }

      return window.confirm(unsavedNavigationMessage());
    },
    getBeforeUnloadMessage() {
      return unsavedNavigationMessage();
    }
  }
});
