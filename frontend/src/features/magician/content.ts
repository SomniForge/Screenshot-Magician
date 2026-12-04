import type { ShortcutGroup, TutorialStep } from './types';

// Text lives in src/i18n/locales/*.ts under tutorial.steps.*. The last entry is the closing card, not a step.
export const tutorialSteps: TutorialStep[] = [
  { id: 'screenshot', target: 'canvas', isRequired: true, autoAdvance: true },
  { id: 'frame', target: 'canvas' },
  { id: 'character', target: 'character', opensMenu: true },
  { id: 'paste', target: 'chat-input', isRequired: true },
  { id: 'parse', target: 'parse', isRequired: true, autoAdvance: true },
  { id: 'move', target: 'canvas' },
  { id: 'censor', target: 'chat-input', opensMenu: true },
  { id: 'save', target: 'save', autoAdvance: true },
  { id: 'finish', target: null }
];

// Text fields hold i18n message keys (see src/i18n/locales/en.ts); components render them with t().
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
