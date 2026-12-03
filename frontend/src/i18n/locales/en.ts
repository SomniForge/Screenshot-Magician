// English source strings. Every other locale file is typed against this one, so adding a key here
// makes the build fail until each translation has it too.
//
// Placeholders use {name}. Plurals use "singular | plural" and are called as t(key, count).
// GTA World in-game terms (chat types, /me, PM, OOC...) are kept recognisable in every language.

const en = {
  common: {
    cancel: 'Cancel',
    close: 'Close',
    save: 'Save',
    create: 'Create',
    delete: 'Delete',
    apply: 'Apply',
    open: 'Open',
    share: 'Share',
    light: 'Light',
    dark: 'Dark',
    opacity: 'Opacity',
    amount: 'Amount',
    enable: 'Enable',
    enabled: 'Enabled',
    more: 'More',
    dontShowAgain: "Don't show this again",
    appName: 'Screenshot Magician'
  },
  language: {
    label: 'Language',
    choose: 'Choose language',
    machineNote: 'Translations are new. Spotted a mistake? Let us know.'
  },
  nav: {
    home: 'Home',
    editor: 'Screenshot Magician',
    sourceCode: 'Source Code'
  },
  layers: {
    project: 'Project',
    unsavedSession: 'Unsaved session',
    navigator: 'Navigator',
    navigatorHint: 'Click anywhere in the preview to recenter the screenshot.',
    navigatorPreviewAlt: 'Navigator preview',
    imageLayers: 'Image Layers',
    addImage: 'Add Image',
    baseScreenshot: 'Base Screenshot',
    primaryCanvasImage: 'Primary canvas image',
    noScreenshotYet: 'No screenshot loaded yet',
    layerMeta: 'Layer {index} of {total} · {opacity}% opacity',
    effectsOn: 'Effects On',
    effectsOff: 'Effects Off',
    masked: 'Masked',
    hidden: 'Hidden',
    locked: 'Locked',
    moveUp: 'Move this layer higher in the stack',
    moveDown: 'Move this layer lower in the stack',
    effectsEnabledTip: 'Effects are enabled for this layer',
    effectsDisabledTip: 'Effects are disabled for this layer',
    show: 'Show this layer',
    hide: 'Hide this layer',
    unlock: 'Unlock this layer for editing',
    lock: 'Lock this layer to prevent editing',
    duplicate: 'Duplicate this layer',
    delete: 'Delete this layer',
    emptyHint: 'Add PNG, JPG, WEBP, or any browser-supported image to stack props, decals, or cutouts over the screenshot.',
    selectedLayer: 'Selected Image Layer',
    selectedLayerHint: 'Drag, resize with the mouse wheel, or use arrows and +/- while Image Drag is enabled.',
    resetLayer: 'Reset Layer',
    maskModeHint: 'Move keeps drag and zoom active. Erase and Restore paint a non-destructive layer mask.',
    toolMove: 'Move',
    toolErase: 'Erase',
    toolRestore: 'Restore',
    brushSize: 'Brush Size',
    brushSizeHint: 'Mouse wheel over the selected layer adjusts brush size.',
    softness: 'Softness',
    softnessHint: 'Softer edges create a smoother blend into the layer below.',
    strength: 'Strength',
    clearMask: 'Clear Mask',
    defaultLayerName: 'Image {n}'
  },
  toolbar: {
    newSession: 'New Session',
    importChatlog: 'Import Chatlog',
    addImageOverlay: 'Add Image Overlay',
    openProjects: 'Open Projects',
    undo: 'Undo (Ctrl+Z)',
    redo: 'Redo (Ctrl+Y)',
    saveProject: 'Save Project (Ctrl+S)',
    keyboardShortcuts: 'Keyboard Shortcuts (?)',
    settings: 'Settings',
    showTutorial: 'Show Tutorial',
    character: 'Character',
    characterName: 'Character Name',
    canvas: 'Canvas',
    width: 'Width',
    height: 'Height',
    lineWidth: 'Line Width',
    imageDrag: 'Enable Image Drag/Zoom (Arrows, +/-)',
    resetImageView: 'Reset Image View',
    chatDrag: 'Enable Chat Drag/Zoom (Arrows, +/-)',
    blackBars: 'Toggle Black Bars',
    effects: 'Effects',
    censor: 'Censor',
    colorSelection: 'Color Selection',
    saveImage: 'Save Image',
    saveFrame: 'Save Current Frame',
    exportFormat: 'Image format',
    formatPngHint: 'Lossless, larger files',
    formatJpegHint: 'Smaller files, great for forum uploads',
    exportGif: 'Export GIF',
    uploadImgbb: 'Upload to ImgBB'
  },
  censor: {
    invisible: 'Invisible',
    invisibleHint: 'Hide the selected text entirely',
    blackBar: 'Black Bar',
    blackBarHint: 'Cover the selection with a solid black bar',
    blur: 'Blur',
    blurHint: 'Blur the selected text while keeping its space',
    remove: 'Remove Censor',
    removeHint: 'Clear censoring from the selected text',
    none: 'None',
    whitespaceSelection: '(Whitespace selection)'
  },
  canvas: {
    dropHint: 'Click or drag and drop your screenshot or video here',
    screenshotAlt: 'Dropped screenshot',
    effectPreviewAlt: 'Scene effect preview'
  },
  dialogs: {
    newSession: {
      title: 'Start New Session?',
      body: 'This will clear all current work, including any loaded images and chat data. This action cannot be undone.',
      confirm: 'Reset Everything'
    },
    unsaved: {
      title: 'Unsaved Changes',
      bodyOpenProject: 'Your current work has unsaved changes. Do you want to save before you open "{name}"?',
      bodyOpenAnother: 'Your current work has unsaved changes. Do you want to save before you open another project?',
      bodyNewSession: 'Your current work has unsaved changes. Do you want to save before you start a new session?',
      dontSave: "Don't Save"
    }
  },
  settings: {
    title: 'Settings',
    subtitle: 'Configure how the editor looks today, with room for more preferences later.',
    reopenTutorial: 'Reopen Tutorial',
    workflow: {
      title: 'Workflow',
      body: 'Keep the editor easy to learn with guided help and shortcut discovery that stays out of the way.',
      viewShortcuts: 'View Keyboard Shortcuts',
      showNavigator: 'Show navigator preview'
    },
    language: {
      body: 'Choose the language for the whole site. Your choice is remembered in this browser.'
    },
    guides: {
      title: 'Smart Guides',
      body: 'Control Photoshop-style snapping, alignment guides, and equal spacing guides while dragging layers.',
      enable: 'Enable Smart Guides and snapping',
      strength: 'Snap strength: {px} px',
      hint: 'Turn Smart Guides off here anytime you want completely free movement.'
    },
    sharing: {
      title: 'Sharing',
      body: 'Stay in control of whether the editor suggests sharing the app after a successful export or upload.',
      enable: 'Show share prompt after export or upload',
      hint: 'Turn this back on here anytime if you decide you want the reminder again.'
    },
    themes: {
      presetsTitle: 'Theme Presets',
      presetsBody: 'Switch the whole editor between built-in looks.',
      descriptions: {
        default: 'The familiar Screenshot Magician look, now with a dark companion.',
        steel: 'Cool blue-gray tones with a crisp studio feel.',
        ember: 'Warm editorial tones with orange highlights.',
        aurora: 'Sharper neon accents for a vivid control room vibe.',
        dracula: 'Moody purple-forward contrast inspired by the Dracula palette.',
        solarized: 'Balanced classic tones inspired by Solarized light and dark.',
        nord: 'Muted arctic colors with a calm, technical feel.'
      },
      customTitle: 'Custom Themes',
      customBody: 'Build your own look, save it locally, and share it with other users.',
      name: 'Theme Name',
      colors: {
        background: 'Background',
        surface: 'Surface',
        surfaceVariant: 'Surface Variant',
        primary: 'Primary',
        secondary: 'Secondary'
      },
      useActive: 'Use Active Theme',
      saveCustom: 'Save Custom Theme',
      savedTitle: 'Saved Custom Themes',
      savedOn: 'Saved {date}',
      noneSaved: 'No custom themes saved yet.',
      shareTitle: 'Share Themes',
      shareBody: 'Export your current theme to JSON or import one someone else made.',
      exportTitle: 'Export Current Theme',
      generateJson: 'Generate Theme JSON',
      importTitle: 'Import Shared Theme',
      importPlaceholder: 'Paste shared theme JSON here',
      import: 'Import Theme'
    },
    hosting: {
      title: 'Image Hosting',
      body: 'Upload the current screenshot to your own ImgBB setup, then copy the direct image link for forum sharing.',
      getKeyFrom: 'Get your ImgBB API key from',
      steps: 'Open that page, sign in if needed, copy your API key, then paste it here.',
      apiKey: 'ImgBB API Key',
      keyNote:
        'This key stays in local browser storage on this machine. Imgur account upload will need a backend OAuth step, so this first version uses ImgBB only.',
      openApiPage: 'Open ImgBB API Page',
      uploadCurrent: 'Upload Current Screenshot',
      copyLast: 'Copy Last Link',
      lastLink: 'Last uploaded direct link',
      lastLinkPlaceholder: 'Upload a screenshot to fill this in'
    },
    other: {
      title: 'Other Settings',
      body: 'More editor defaults and accessibility options can live here as the tool grows.'
    }
  },
  project: {
    saveTitle: 'Save Project',
    createTitle: 'Create Project',
    name: 'Project Name',
    storageNote:
      'Projects are stored locally in this browser on this machine, including the current image and all chat layers.',
    saveAsNew: 'Save As New',
    listTitle: 'Projects',
    importFile: 'Import .ssmag',
    newSave: 'New Project Save',
    current: 'Current project:',
    importExportNote:
      'Import exported .ssmag files into this browser, or export any saved project to move it between machines.',
    loading: 'Loading projects...',
    updatedAt: 'Updated {date}',
    exportFile: 'Export as .ssmag file',
    none: 'No saved projects yet. Save the current editor state to create one.',
    deleteTitle: 'Delete Project?',
    deleteBody: 'This will permanently delete {name} from local browser storage.',
    thisProject: 'this project',
    deleteNote: 'This action cannot be undone unless you exported the project to a .ssmag file earlier.',
    importedName: 'Imported Project',
    defaultName: 'Project {n}',
    status: {
      saving: 'Autosaving locally...',
      saved: 'Autosaved locally in this browser',
      error: 'Autosave failed. Use Save Project to try again.',
      unsavedAutosave: 'You have unsaved changes. Autosave will update this project shortly.',
      unsaved: 'You have unsaved changes.',
      savedLocal: 'Saved locally in this browser',
      notSaved: 'Use Save Project to keep this work for later'
    }
  },
  effects: {
    title: 'Image Effects',
    subtitle: 'Keep this panel open while you tweak the canvas.',
    activeCount: '{n} active',
    clearAll: 'Clear All',
    intro:
      'Stack texture and finishing layers over the screenshot to push the final mood. Base image is always affected, and each image overlay can opt in or stay clean from its own layer controls.',
    reroll: 'Generate a new texture pattern',
    presets: {
      'film-grain': {
        name: 'Film Grain',
        description: 'Adds fine monochrome grain for a gritty, cinematic finish.'
      },
      inverse: {
        name: 'Inverse',
        description: 'Inverts the screenshot colors so dark tones become light and vice versa.'
      },
      darken: {
        name: 'Darken',
        description: 'Pushes a smoky dark wash over the frame without crushing every highlight.'
      },
      'dust-scratches': {
        name: 'Dust & Scratches',
        description: 'Layers specks and hairline scratches for an aged-photo look.'
      },
      vignette: {
        name: 'Vignette',
        description: 'Darkens the edges to push attention toward the center.'
      },
      scanlines: {
        name: 'Scanlines',
        description: 'Adds subtle horizontal lines for a harsh broadcast feel.'
      },
      vhs: {
        name: 'VHS',
        description: 'Adds tracking noise, chroma drift, scanlines, and tape grime for a lo-fi cassette look.'
      },
      cctv: {
        name: 'CCTV',
        description:
          'Pushes the frame into high-contrast surveillance monochrome with scanlines, noise, and adjustable lens curvature.',
        amountLabel: 'Lens Curve'
      }
    }
  },
  colors: {
    title: 'Color Selection',
    body: 'Apply a manual color override to the currently selected text in the chat editor.',
    defaultSwatches: 'Default Swatches',
    customSwatches: 'Custom Swatches',
    noCustom: 'No custom swatches saved yet.',
    customColor: 'Custom Color',
    saveSwatch: 'Save Swatch',
    removeOverride: 'Remove Override',
    customSwatch: 'Custom swatch',
    defaultSwatch: 'Default swatch',
    usage: {
      standardText: 'Standard chat text',
      infoBody: 'Info and alert body text',
      blackBars: 'Black bars and dark masking accents',
      radio: 'Radio messages',
      cellphone: 'Cellphone text',
      carChat: 'Car chat',
      governmentChat: 'Government chat / g)',
      speech: 'Normal speech and shouting',
      roleplayAction: 'Roleplay action lines',
      whispers: 'Whispers',
      money: 'Money received / paid',
      paymentMarkers: 'Payment and phone markers',
      success: 'Success messages',
      lowChat: 'Low or lower chat',
      exclamationMarkers: '[!] markers',
      infoMarkers: '[INFO] and [ALERT] markers',
      gymMarkers: '[GYM] markers',
      advertisements: 'Advertisements',
      privateMessages: 'Private messages',
      ooc: 'Out of character chat',
      megaphone: 'Megaphone',
      microphone: 'Microphone',
      intercom: 'Intercom',
      ckText: 'Character kill text',
      ckMarker: 'Character kill marker'
    }
  },
  share: {
    headlineUpload: 'Your image link is copied. Want to share the app too?',
    headlineExport: 'Export complete. Want to share the app too?',
    bodyUpload: 'If this upload flow saved you time, send Screenshot Magician to someone still wrestling with Photoshop.',
    bodyExport: 'If this export saved you time, send Screenshot Magician to someone still wrestling with Photoshop.',
    snippetShort: 'Screenshot Magician saved me a ton of time for GTA World screenshots: {url}',
    snippetForum: 'Made this with Screenshot Magician.\nWay faster than Photoshop for GTA World screenshots.\n{url}',
    snippetCasual:
      'Been using Screenshot Magician for GTA World screenshots and it is way faster than Photoshop for this kind of work: {url}',
    chooseMessage: 'Choose a share message',
    styles: {
      short: 'Short',
      casual: 'Casual',
      forum: 'Forum'
    },
    messageLabel: 'Share message',
    linkNote: 'The app link points back to Screenshot Magician so friends can try it immediately.',
    copyAppLink: 'Copy App Link',
    copyMessage: 'Copy Share Message'
  },
  review: {
    title: 'Screenshot Magician seems useful for you',
    subtitle: 'If it has saved you time, a quick review helps other players know it is worth trying.',
    exports: 'exports',
    projectSaves: 'project saves',
    sessions: 'sessions',
    noPressure: 'No pressure. If now is not the moment, we will wait a good while before asking again.',
    dontAskAgain: "Don't ask me for a review again",
    later: 'Maybe Later',
    open: 'Open Review Page'
  },
  video: {
    frames: '{n} frame | {n} frames',
    window: 'Window {start}s - {end}s ({zoom}x)',
    reanchor: 'Re-anchor video controls',
    moveControlsTop: 'Move controls to top',
    moveControlsBottom: 'Move controls to bottom',
    exportGif: 'Export selected range as GIF',
    exportWebp: 'Export selected range as animated WebP',
    expand: 'Expand video controls',
    collapse: 'Collapse video controls',
    panEarlier: 'Pan earlier',
    panLater: 'Pan later',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    focusSelection: 'Focus on selection',
    showFull: 'Show full video',
    playPreview: 'Play selection preview',
    pausePreview: 'Pause selection preview',
    fps: 'FPS',
    colors: 'Colors',
    gifMode: 'GIF Mode',
    gifModes: {
      stable: 'Stable',
      detailed: 'Detailed',
      crisp: 'Crisp'
    }
  },
  notices: {
    chooseMedia: 'Choose an image or video file.',
    overlayAddFailed: 'Unable to add "{name}" as an image overlay.',
    chatFileFailed: 'Unable to read "{name}" as a chat file.',
    projectNotFound: 'That project could not be found for export.',
    projectExported: 'Exported "{name}" to a .ssmag file.',
    projectExportFailed: 'Unable to export that project right now.',
    unsupportedProject: 'Unsupported project file format.',
    projectImported: 'Imported "{name}" successfully.',
    addMediaFirst: 'Add an image or video before exporting.',
    videoLoopFailed: 'Unable to loop the selected video range.',
    videoLoadFailed: 'This video could not be loaded by the browser. Try MP4/H.264 or WebM.',
    videoFrameFailed: 'Unable to preview that video frame.',
    videoPlayFailed: 'Unable to play the selected video range.',
    importVideoForGif: 'Import a video before exporting a GIF.',
    importVideoForWebp: 'Import a video before exporting an animated WebP.',
    videoStillLoading: 'The video is still loading. Try again in a moment.',
    gifExported: 'Exported the GIF successfully.',
    gifExportFailed: 'Unable to export the GIF right now.',
    webpUnsupported: 'This browser cannot encode WebP from canvas.',
    webpExported: 'Exported the animated WebP successfully.',
    webpExportFailed: 'Unable to export the animated WebP right now.',
    reviewTabBlocked: 'Your browser blocked the review tab. Open the home page when you are ready to leave a review.',
    appLinkCopied: 'Copied the app link to your clipboard.',
    appLinkCopyFailed: 'Unable to copy the app link right now.',
    shareMessageCopied: 'Copied a share message to your clipboard.',
    shareMessageCopyFailed: 'Unable to copy the share message right now.',
    nativeShareUnavailable: 'Native sharing is not available in this browser.',
    shareSheetFailed: 'Unable to open the share sheet right now.',
    screenshotExported: 'Exported the screenshot successfully.',
    screenshotExportFailed: 'Unable to export the screenshot right now.',
    uploadFirst: 'Upload an image first to copy its direct link.',
    directLinkCopied: 'Copied the direct image link to your clipboard.',
    directLinkCopyFailed: 'Unable to copy the uploaded image link.',
    imgbbKeyMissing: 'Add your ImgBB API key in Settings before uploading.',
    imgbbUploaded: 'Uploaded to ImgBB and copied the direct image link.',
    imgbbUploadFailed: 'Unable to upload the screenshot to ImgBB right now.',
    imgbbRejected: 'ImgBB rejected the upload request.',
    imgbbKeyRejected: 'The ImgBB API key was rejected.',
    imgbbUnavailable: 'ImgBB is unavailable right now.',
    imgbbNotAccepted: 'The image host did not accept the upload.',
    clipboardUnavailable: 'Clipboard access is not available in this browser.',
    demoLoaded: 'Loaded a demo project for the walkthrough.',
    chatMoveOn: 'Chat move mode is on. Drag the chat or use arrow keys to nudge it.',
    demoCensored: 'Applied a black bar to the demo phrase.',
    demoPolished: 'Added a vignette and selected the demo image overlay.',
    demoReady: 'The demo project is ready. Save it or export when you want.',
    projectsLoadFailed: 'Unable to load your saved projects right now.',
    projectOpenFailed: 'Unable to open that project right now.',
    autosaveFailed: 'Autosave failed. Try saving the project again.',
    projectSaveFailed: 'Unable to save this project right now.',
    projectDeleteFailed: 'Unable to delete that project right now.',
    sessionSaveFailed: 'Session recovery could not be updated in this browser.',
    sessionRestoreFailed: 'We could not restore your previous session from this browser.',
    sessionCorrupt: 'A saved editor session was found, but it could not be restored.',
    leaveUnsaved: 'You have unsaved work that will be lost if you leave this page. Are you sure you want to continue?'
  },
  chat: {
    chatLayers: 'Chat Layers',
    newChat: 'New Chat',
    lineCount: '{n} line | {n} lines',
    lineLabel: 'Line {line}',
    showLayer: 'Show this chat layer',
    hideLayer: 'Hide this chat layer',
    lockLayer: 'Lock this chat layer',
    unlockLayer: 'Unlock this chat layer',
    duplicateLayer: 'Duplicate this chat layer',
    deleteLayer: 'Delete this chat layer',
    emptyHint: 'Parse a chatlog to create your first movable chat layer.',
    editSelected: 'Edit Selected Chat',
    newDraft: 'New Chat Draft',
    selected: 'Selected',
    unparsed: 'Unparsed',
    placeholderEdit: 'Edit the selected chat layer, then hit Parse or Ctrl+Enter to update it.',
    placeholderNew: 'Paste a new chatlog here, then hit Parse or Ctrl+Enter to add it as a new layer.',
    censorMap: 'Active censor map',
    censorMapAria: 'Active censor highlights in the selected chat',
    censoredSelections: 'Censored Selections',
    censoredSelectionsHint: 'Review what is hidden and remove any item directly from this list.',
    noCensoring: 'No censoring has been applied to this chat yet. Select text above to add one.',
    jumpToCensor: 'Jump to this censored text',
    removeCensor: 'Remove this censor',
    clear: 'Clear',
    update: 'Update',
    parse: 'Parse',
    defaultLayerName: 'Chatlog {n}',
    censorLabel: 'Line {line} · {type}'
  },
  tutorial: {
    stepOf: 'Step {step} / {total}',
    tried: 'Tried',
    tryIt: 'Try it',
    yourMove: 'Your move',
    goToStep: 'Go to tutorial step {step}',
    skip: 'Skip',
    back: 'Back',
    next: 'Next',
    finish: 'Finish',
    demoProjectName: 'Tutorial Demo',
    demoBadgeName: 'Demo Badge',
    demoChatName: 'Demo Chat Draft',
    steps: {
      demo: {
        title: 'Build A Demo Scene',
        description: 'Start with a safe demo project so you can touch the editor without risking real work.',
        actionLabel: 'Load Demo Project',
        completionHint: 'A base screenshot, chat draft, and image layer will appear in the editor.',
        task: 'Load the demo project, then look at the canvas and layer panels.'
      },
      parse: {
        title: 'Parse A Chat Layer',
        description: 'Chat starts as raw text. Parsing turns it into a styled, movable layer on the screenshot.',
        actionLabel: 'Parse Demo Chat',
        completionHint: 'The demo chat becomes a layer and automatic GTA World colors are applied.',
        task: 'Use Parse or Ctrl+Enter to create the chat layer.'
      },
      move: {
        title: 'Move And Scale',
        description:
          'Turn on chat movement with the highlighted toolbar button, or double-click the chat directly on the canvas. Then drag it, scroll to scale it, or nudge it with the arrow keys.',
        actionLabel: 'Enable Chat Move',
        completionHint:
          'The chat move button uses the message-lock icon. Double-clicking the chat is the fastest way to enable it from the canvas.',
        task: 'Enable chat movement, then move the chat layer slightly so it sits where you want it.'
      },
      censor: {
        title: 'Censor Sensitive Text',
        description:
          'Select text in the chat editor, then use the censor controls to hide it with a bar, blur, or invisible text.',
        actionLabel: 'Censor Demo Phrase',
        completionHint: 'A black bar is applied to one demo phrase, and it appears in the censor review list.',
        task: 'Apply censoring to the highlighted demo phrase.'
      },
      polish: {
        title: 'Add Polish',
        description: 'Effects and image layers help make the screenshot feel finished instead of flat.',
        actionLabel: 'Add Demo Polish',
        completionHint: 'A vignette effect and demo overlay are enabled so you can inspect layer controls.',
        task: 'Review the image layer list and the effect indicator.'
      },
      finish: {
        title: 'Finish The Demo',
        description:
          'You now have a complete demo composition in the editor. Save it as a project or export a PNG when you are ready.',
        actionLabel: 'Mark Demo Ready',
        completionHint: 'The demo remains in the editor as an unsaved project you can keep experimenting with.',
        task: 'Finish the walkthrough, then keep editing or save/export the demo.'
      }
    }
  },
  shortcuts: {
    title: 'Keyboard Shortcuts',
    subtitle: 'Faster editing, right where you already work.',
    footer: 'Arrow nudging and +/- zoom affect whichever drag mode is currently active.',
    groups: {
      project: 'Project',
      canvas: 'Canvas',
      chat: 'Chat Layer',
      guides: 'Guides'
    },
    items: {
      openShortcuts: 'Open keyboard shortcuts',
      saveProject: 'Save project',
      undo: 'Undo',
      redo: 'Redo',
      redoAlt: 'Redo alternative',
      nudgeImage: 'Nudge active image layer',
      largeNudgeImage: 'Large nudge active image layer',
      zoomImage: 'Zoom active image layer',
      updateChat: 'Update or create selected chat',
      nudgeChat: 'Nudge active chat layer',
      largeNudgeChat: 'Large nudge active chat layer',
      zoomChat: 'Zoom active chat layer',
      clearFormatting: 'Clear selected censor or color formatting',
      snapGuides: 'Snap to canvas and layer alignment guides',
      spacingGuides: 'Show equal spacing guides between nearby objects'
    },
    keyNames: {
      arrows: 'Arrow Keys',
      delete: 'Delete',
      drag: 'Drag'
    }
  },
  home: {
    hero: {
      titleStart: 'Screenshot',
      titleAccent: 'Magician',
      lead: 'Transform your screenshots into perfect compositions with our powerful editing suite. Designed specifically for GTA World.',
      tagline: 'Replace Photoshop. Save Time. Get Better Results.',
      getStarted: 'Get Started',
      leaveReview: 'Leave a Review',
      seeReviews: 'See reviews and stats'
    },
    trust: {
      averageReview: 'Average Review',
      new: 'New',
      communityReviews: 'Community Reviews',
      beFirst: 'Be first',
      imagesExported: 'Images Exported'
    },
    featured: {
      title: 'What users are saying',
      averageRating: '{rating}/5 average rating',
      from: 'Featured review from {name}',
      readMore: 'Read More Reviews'
    },
    features: {
      title: 'Why Switch?',
      subtitle: "Everything you need, nothing you don't",
      items: {
        saveHours: {
          title: 'Save Hours',
          description: 'What takes minutes in Photoshop takes 30 seconds here. No more complex layers or tools.'
        },
        chatStyling: {
          title: 'Instant Chat Styling',
          description: 'Automatic GTA World chat color detection and formatting. No more manual color picking.'
        },
        oneClick: {
          title: 'One-Click Actions',
          description:
            'Censoring, positioning, and scaling with simple clicks and drags. No more masking or complex tools.'
        },
        quickExport: {
          title: 'Quick Export',
          description: 'Export perfect screenshots in seconds. No more saving multiple files or format conversions.'
        }
      }
    },
    reviews: {
      title: 'Community Reviews',
      subtitle: 'Quick testimonials from people actually using Screenshot Magician for forum-ready screenshots.',
      summary: '{rating}/5 from {n} review | {rating}/5 from {n} reviews',
      beFirst: 'Be the first to leave a review',
      loading: 'Loading reviews...',
      starsAria: '{n} out of 5 stars',
      empty: 'No testimonials yet. Leave the first review and help new users feel confident trying the editor.',
      unavailableTitle: 'Reviews unavailable',
      unavailableText: 'The testimonial feed needs the backend running to load and accept reviews.',
      recently: 'Recently'
    },
    reviewForm: {
      title: 'Leave a Quick Review',
      subtitle: 'A short note here goes into the approval queue before it appears on the home page.',
      username: 'Username',
      rating: 'Rating',
      quoteLabel: 'What made Screenshot Magician useful for you?',
      hint: 'Keep it short, specific, and useful. Approved reviews are shown on the home page.',
      submit: 'Submit Review',
      incomplete: 'Add your username and a short review so others know what helped.',
      submitted: 'Thanks for the review. It has been submitted for approval.',
      failed: 'We could not save your review right now.'
    },
    stats: {
      title: 'Live Community Tracker',
      subtitle: 'Real usage pulled from the app backend and refreshed automatically.',
      updated: 'Updated {time}',
      offlineTitle: 'Tracker offline',
      offlineText: 'The live tracker needs the backend running to populate these numbers.',
      cards: {
        uniqueUsers: { title: 'All-Time Unique Users', caption: 'Unique browser visitors seen by the app' },
        imagesExported: { title: 'Images Exported', caption: 'Successful PNG exports recorded from the editor' },
        activeNow: { title: 'Active Right Now', caption: 'Visitors active within the last two minutes' },
        uniqueExporters: { title: 'Unique Exporters', caption: 'Visitors who have exported at least one image' },
        totalVisits: { title: 'Total Visits', caption: 'Every tracked app session start' },
        avgExports: { title: 'Avg Exports / User', caption: 'Images exported divided by unique users' }
      }
    },
    comparison: {
      title: 'Time Saved',
      subtitle: 'Complete your edits in seconds, not minutes',
      action: 'Action',
      total: 'Total Time',
      minutesRange: '{min}-{max} min',
      seconds: '{n} sec',
      rows: {
        importPosition: 'Import & Position',
        formatChat: 'Format Chat',
        censor: 'Censor Content',
        export: 'Export'
      }
    },
    support: {
      kicker: 'Optional Support',
      title: 'Screenshot Magician stays free to use.',
      body: 'If the editor saves you time and you want to help with hosting or maintenance, Ko-fi is the only financial contribution link. It is completely optional and never expected.',
      button: 'Support on Ko-fi'
    }
  },
  footer: {
    kofi: 'Optional support on Ko-fi',
    terms: 'Terms',
    privacy: 'Privacy',
    changelog: 'Changelog',
    new: 'New',
    changelogEnglishOnly: 'Release notes are only available in English.',
    changeTypes: {
      new: 'New Features',
      improved: 'Improvements',
      fixed: 'Fixes',
      removed: 'Removed',
      coming: 'Coming Soon',
      known: 'Known Issues',
      other: 'Changes'
    }
  },
  legal: {
    lastUpdated: 'Last updated: {date}',
    translationNotice:
      'This page is a translation provided for convenience. If it differs from the English version, the English version applies.',
    viaGithub: 'Via GitHub:',
    viaTwitter: 'Via Twitter:',
    terms: {
      title: 'Terms of Use',
      licenseIntro: 'The license text below is reproduced in its original English.',
      sections: {
        acceptance: {
          title: 'Acceptance of Terms',
          intro:
            'By accessing and using Screenshot Magician, you accept and agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use our service.'
        },
        description: {
          title: 'Description of Service',
          intro:
            'Screenshot Magician is a web-based tool that allows users to edit and enhance screenshots with features including chat overlay, censoring, image manipulation, project persistence in the browser, and public aggregate usage counters. The service is provided "as is" and "as available" without any warranties.'
        },
        responsibilities: {
          title: 'User Responsibilities',
          intro: 'When using Screenshot Magician, you agree to:',
          items: [
            'Use the service in compliance with all applicable laws and regulations',
            'Not attempt to circumvent, disable, or interfere with security features',
            'Not use the service for any illegal or unauthorized purpose',
            'Take responsibility for all content you process through the service'
          ]
        },
        ip: {
          title: 'Intellectual Property',
          intro: 'Screenshot Magician is open-source software released under the MIT License. This means:',
          items: [
            'You are free to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the software',
            'All copies or substantial portions of the software must include the above copyright notice and permission notice',
            'The software is provided "as is", without warranty of any kind'
          ],
          outro:
            "While Screenshot Magician's source code is open-source, its branding elements and trademarks are owned by SomniForge and are protected by applicable trademark laws."
        },
        license: {
          title: 'MIT License'
        },
        content: {
          title: 'User Content',
          intro:
            'You retain all rights to any content you process through our service. We do not store or collect any images, chat logs, or other content you process on our backend. Image and chat processing occurs locally in your browser, although we may collect limited pseudonymous usage and telemetry data as described in our Privacy Policy.'
        },
        liability: {
          title: 'Limitations of Liability',
          intro:
            'In no event shall Screenshot Magician, SomniForge, or its operators be liable for any damages arising out of the use or inability to use the service. This includes but is not limited to:',
          items: ['Loss of data', 'Business interruption', 'Personal injury', 'Any other damages']
        },
        modifications: {
          title: 'Modifications to Service',
          intro:
            'We reserve the right to modify or discontinue, temporarily or permanently, the service with or without notice. We shall not be liable to you or any third party for any modification, suspension, or discontinuance of the service.'
        },
        changes: {
          title: 'Changes to Terms',
          intro:
            'We reserve the right to update or modify these Terms of Use at any time without prior notice. Your continued use of the service following any changes constitutes acceptance of those changes.'
        },
        contact: {
          title: 'Contact Information',
          intro: 'If you have any questions about these Terms of Use, please contact us:'
        }
      }
    },
    privacy: {
      title: 'Privacy Policy',
      analyticsLinks:
        "Google's ability to use and share information collected by Google Analytics about your visits to this site is restricted by the {terms} and the {policy}. You can prevent Google Analytics from recognizing you on return visits to this site by disabling cookies on your browser or by installing the {optout}.",
      analyticsTerms: 'Google Analytics Terms of Use',
      googlePrivacy: 'Google Privacy Policy',
      optOut: 'Google Analytics Opt-out Browser Add-on',
      sections: {
        introduction: {
          title: 'Introduction',
          intro:
            'At Screenshot Magician, we take your privacy seriously. This Privacy Policy explains how we collect, use, and protect your information when you use our service. Screenshot Magician is open-source software released under the MIT License, and our commitment to privacy is reflected in our source code which is publicly available for review.'
        },
        notCollected: {
          title: "Information We Don't Collect",
          intro: 'Screenshot Magician is designed with privacy in mind. We do not collect or store:',
          items: [
            'Your images or chat logs',
            'The text content of your imported chat logs',
            'Direct personal identifiers such as your real name, email address, or account credentials through the app itself',
            'Uploaded copies of your projects or exported screenshots on our stats backend'
          ],
          outro:
            'Please see the sections below for details on limited browser storage, service telemetry, and third-party analytics.'
        },
        storage: {
          title: 'Local Storage',
          intro: 'We use browser storage, including local storage, session storage, cookies, and IndexedDB, to:',
          items: [
            'Save your character name preference',
            'Remember your last editor state',
            'Store your canvas dimensions',
            'Persist saved projects and editor sessions locally in your browser',
            'Remember tutorial, settings, theme, language, and interface preferences',
            'Store pseudonymous visitor and session identifiers used for the live usage tracker'
          ],
          outro:
            'Most of this data stays only in your browser. Visitor and session identifiers used for the live usage tracker are also sent to our backend so we can count visits, active sessions, and export activity without storing your image or chat content.'
        },
        testimonials: {
          title: 'Public Testimonials',
          intro:
            'If you choose to submit a testimonial or review through the website, the information you enter for that feature may be stored on our backend and displayed publicly on the home page. This may include:',
          items: [
            'The username you provide',
            'Your star rating and written review',
            'A pseudonymous visitor identifier used to rate-limit repeat submissions'
          ],
          outro:
            'Please only submit information you are comfortable making public. Testimonials are intended to be public-facing social proof for the project.'
        },
        imageProcessing: {
          title: 'Image Processing',
          intro:
            'All image processing occurs locally in your browser. Your images and chat logs are never uploaded to any server and remain entirely on your device.'
        },
        telemetry: {
          title: 'Service Telemetry and Live Usage Tracker',
          intro:
            'We operate a lightweight backend service that records limited pseudonymous usage information to power the live community tracker and understand product usage. This telemetry may include:',
          items: [
            'Pseudonymous visitor and session identifiers generated by your browser',
            'Session starts and recent activity timestamps used to estimate active users',
            'Page path information, such as whether activity occurred on the home page or editor route',
            'Counts of successful image exports',
            'Aggregate totals such as unique visitors, visits, exporters, and exports'
          ],
          outro:
            'This telemetry is used for operational insight and public-facing aggregate counters. It is not used to upload or inspect your image files, chat logs, or exported screenshots.'
        },
        analytics: {
          title: 'Analytics',
          intro:
            'To understand how our service is used and to improve user experience, we utilize Google Analytics. Google Analytics collects information such as:',
          items: [
            'How often users visit the site',
            'What pages users visit when they do so',
            'What other sites they used prior to coming to our site',
            'Approximate geographical location',
            'Browser and device information'
          ],
          outro:
            'Google Analytics collects only the IP address assigned to you on the date you visit this site, rather than your name or other identifying information. We do not combine the information collected through the use of Google Analytics with personally identifiable information. Although Google Analytics plants a permanent cookie on your web browser to identify you as a unique user the next time you visit this site, the cookie cannot be used by anyone but Google.'
        },
        thirdParty: {
          title: 'Third-Party Services',
          intro:
            'Other than Google Analytics as described above, our website may contain links to third-party websites or services. We are not responsible for the privacy practices or content of these external sites.'
        },
        children: {
          title: "Children's Privacy",
          intro:
            'Our service is not directed to children under 13. We do not knowingly collect or store any personal information from children under 13.'
        },
        changes: {
          title: 'Changes to This Policy',
          intro:
            'We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.'
        },
        contact: {
          title: 'Contact Us',
          intro: 'If you have any questions about this Privacy Policy, please contact us:'
        }
      }
    }
  },
};

export type Messages = typeof en;
export default en;
