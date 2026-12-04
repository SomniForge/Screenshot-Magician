export const DEFAULT_CHAT_LINE_WIDTH = 640;
export const HISTORY_LIMIT = 50;
export const HISTORY_COMMIT_DELAY_MS = 250;
export const PROJECT_AUTOSAVE_DELAY_MS = 1200;
export const DEFAULT_IMAGE_MASK_BRUSH_SIZE = 180;
export const DEFAULT_IMAGE_MASK_BRUSH_SOFTNESS = 0.72;
export const DEFAULT_IMAGE_MASK_BRUSH_STRENGTH = 0.78;
export const MIN_IMAGE_MASK_BRUSH_SIZE = 8;
export const MAX_IMAGE_MASK_BRUSH_SIZE = 640;
export const DEFAULT_SELECTED_TEXT = {
  lineIndex: -1,
  startOffset: 0,
  endOffset: 0,
  text: ''
};
export const PROJECTS_DB_NAME = 'screenshot-magician-projects';
export const PROJECTS_STORE_NAME = 'projects';
export const EDITOR_SESSION_STORE_NAME = 'editor-session';
export const PROJECTS_DB_VERSION = 2;
export const TUTORIAL_DISMISSED_COOKIE = 'magicianTutorialDismissed';
export const TUTORIAL_STEP_STORAGE_KEY = 'magicianTutorialStep';
export const CUSTOM_THEMES_STORAGE_KEY = 'magicianCustomThemes';
export const ACTIVE_THEME_STORAGE_KEY = 'magicianActiveTheme';
export const EDITOR_STATE_STORAGE_KEY = 'magicianEditorState';
export const EDITOR_SESSION_RECORD_ID = 'current-session';
export const SHOW_NAVIGATOR_STORAGE_KEY = 'magicianShowNavigator';
export const SMART_GUIDES_ENABLED_STORAGE_KEY = 'magicianSmartGuidesEnabled';
export const SMART_GUIDE_STRENGTH_STORAGE_KEY = 'magicianSmartGuideStrength';
export const IMAGE_HOSTING_IMGBB_API_KEY_STORAGE_KEY = 'magicianImageHostingImgBbApiKey';
export const SHARE_PROMPT_ENABLED_STORAGE_KEY = 'magicianSharePromptEnabled';
export const EXPORT_IMAGE_FORMAT_STORAGE_KEY = 'magicianExportImageFormat';
// JPEG quality for still exports: high enough that small coloured chat text stays clean.
export const JPEG_EXPORT_QUALITY = 0.92;
