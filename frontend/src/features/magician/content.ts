import type { ShortcutGroup, TutorialStep } from './types';

// Text fields hold i18n message keys (see src/i18n/locales/en.ts); components render them with t().
export const tutorialSteps: TutorialStep[] = [
  {
    title: 'tutorial.steps.demo.title',
    icon: 'mdi-image-plus-outline',
    description: 'tutorial.steps.demo.description',
    actionLabel: 'tutorial.steps.demo.actionLabel',
    completionHint: 'tutorial.steps.demo.completionHint',
    target: 'canvas',
    task: 'tutorial.steps.demo.task'
  },
  {
    title: 'tutorial.steps.parse.title',
    icon: 'mdi-message-plus-outline',
    description: 'tutorial.steps.parse.description',
    actionLabel: 'tutorial.steps.parse.actionLabel',
    completionHint: 'tutorial.steps.parse.completionHint',
    target: 'chat-panel',
    task: 'tutorial.steps.parse.task'
  },
  {
    title: 'tutorial.steps.move.title',
    icon: 'mdi-cursor-move',
    description: 'tutorial.steps.move.description',
    actionLabel: 'tutorial.steps.move.actionLabel',
    completionHint: 'tutorial.steps.move.completionHint',
    target: 'canvas',
    task: 'tutorial.steps.move.task'
  },
  {
    title: 'tutorial.steps.censor.title',
    icon: 'mdi-eye-off-outline',
    description: 'tutorial.steps.censor.description',
    actionLabel: 'tutorial.steps.censor.actionLabel',
    completionHint: 'tutorial.steps.censor.completionHint',
    target: 'chat-panel',
    task: 'tutorial.steps.censor.task'
  },
  {
    title: 'tutorial.steps.polish.title',
    icon: 'mdi-image-filter-center-focus',
    description: 'tutorial.steps.polish.description',
    actionLabel: 'tutorial.steps.polish.actionLabel',
    completionHint: 'tutorial.steps.polish.completionHint',
    target: 'utility-panel',
    task: 'tutorial.steps.polish.task'
  },
  {
    title: 'tutorial.steps.finish.title',
    icon: 'mdi-content-save-outline',
    description: 'tutorial.steps.finish.description',
    actionLabel: 'tutorial.steps.finish.actionLabel',
    completionHint: 'tutorial.steps.finish.completionHint',
    target: 'project',
    task: 'tutorial.steps.finish.task'
  }
];

// Key names starting with "@" are translated (shortcuts.keyNames.*); others are shown literally.
export const shortcutGroups: ShortcutGroup[] = [
  {
    title: 'shortcuts.groups.project',
    items: [
      { label: 'shortcuts.items.openShortcuts', keys: ['?'] },
      { label: 'shortcuts.items.saveProject', keys: ['Ctrl', 'S'] },
      { label: 'shortcuts.items.undo', keys: ['Ctrl', 'Z'] },
      { label: 'shortcuts.items.redo', keys: ['Ctrl', 'Y'] },
      { label: 'shortcuts.items.redoAlt', keys: ['Ctrl', 'Shift', 'Z'] }
    ]
  },
  {
    title: 'shortcuts.groups.canvas',
    items: [
      { label: 'shortcuts.items.nudgeImage', keys: ['@arrows'] },
      { label: 'shortcuts.items.largeNudgeImage', keys: ['Shift', '@arrows'] },
      { label: 'shortcuts.items.zoomImage', keys: ['+', '/ -'] }
    ]
  },
  {
    title: 'shortcuts.groups.chat',
    items: [
      { label: 'shortcuts.items.updateChat', keys: ['Ctrl', 'Enter'] },
      { label: 'shortcuts.items.nudgeChat', keys: ['@arrows'] },
      { label: 'shortcuts.items.largeNudgeChat', keys: ['Shift', '@arrows'] },
      { label: 'shortcuts.items.zoomChat', keys: ['+', '/ -'] },
      { label: 'shortcuts.items.clearFormatting', keys: ['@delete'] }
    ]
  },
  {
    title: 'shortcuts.groups.guides',
    items: [
      { label: 'shortcuts.items.snapGuides', keys: ['@drag'] },
      { label: 'shortcuts.items.spacingGuides', keys: ['@drag'] }
    ]
  }
];
