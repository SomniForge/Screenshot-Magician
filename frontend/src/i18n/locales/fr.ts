// French (Français). Machine-assisted translation, pending review by native speakers.
// Keep keys in sync with en.ts — TypeScript reports anything missing or misspelled.
import type { Messages } from './en';

const fr: Messages = {
  common: {
    cancel: "Annuler",
    close: "Fermer",
    save: "Enregistrer",
    create: "Créer",
    delete: "Supprimer",
    apply: "Appliquer",
    open: "Ouvrir",
    share: "Partager",
    light: "Clair",
    dark: "Sombre",
    opacity: "Opacité",
    amount: "Intensité",
    enable: "Activer",
    enabled: "Activé",
    more: "Plus",
    dontShowAgain: "Ne plus afficher",
    appName: "Screenshot Magician"
  },
  language: {
    label: "Langue",
    choose: "Choisir la langue",
    machineNote: "Les traductions sont récentes. Vous avez repéré une erreur ? Dites-le-nous."
  },
  nav: {
    home: "Accueil",
    editor: "Screenshot Magician",
    sourceCode: "Code source"
  },
  layers: {
    project: "Projet",
    unsavedSession: "Session non enregistrée",
    navigator: "Navigateur",
    navigatorHint: "Cliquez n'importe où dans l'aperçu pour recentrer la capture.",
    navigatorPreviewAlt: "Aperçu du navigateur",
    imageLayers: "Calques d'image",
    addImage: "Ajouter une image",
    baseScreenshot: "Capture de base",
    primaryCanvasImage: "Image principale du canevas",
    noScreenshotYet: "Aucune capture chargée",
    layerMeta: "Calque {index} sur {total} · opacité {opacity} %",
    effectsOn: "Effets activés",
    effectsOff: "Effets désactivés",
    masked: "Masqué",
    hidden: "Caché",
    locked: "Verrouillé",
    moveUp: "Monter ce calque dans la pile",
    moveDown: "Descendre ce calque dans la pile",
    effectsEnabledTip: "Les effets sont activés pour ce calque",
    effectsDisabledTip: "Les effets sont désactivés pour ce calque",
    show: "Afficher ce calque",
    hide: "Cacher ce calque",
    unlock: "Déverrouiller ce calque pour le modifier",
    lock: "Verrouiller ce calque pour empêcher les modifications",
    duplicate: "Dupliquer ce calque",
    delete: "Supprimer ce calque",
    emptyHint:
      "Ajoutez une image PNG, JPG, WEBP ou tout autre format pris en charge par le navigateur pour superposer des accessoires, des décalcomanies ou des découpes sur la capture.",
    selectedLayer: "Calque d'image sélectionné",
    selectedLayerHint:
      "Faites glisser, redimensionnez avec la molette ou utilisez les flèches et +/- lorsque le déplacement d'image est activé.",
    resetLayer: "Réinitialiser le calque",
    maskModeHint:
      "Déplacer garde le glisser-déposer et le zoom actifs. Effacer et Restaurer peignent un masque de calque non destructif.",
    toolMove: "Déplacer",
    toolErase: "Effacer",
    toolRestore: "Restaurer",
    brushSize: "Taille du pinceau",
    brushSizeHint: "La molette au-dessus du calque sélectionné ajuste la taille du pinceau.",
    softness: "Douceur",
    softnessHint: "Des bords plus doux se fondent mieux dans le calque inférieur.",
    strength: "Force",
    clearMask: "Effacer le masque",
    defaultLayerName: "Image {n}"
  },
  toolbar: {
    newSession: "Nouvelle session",
    importChatlog: "Importer un chatlog",
    addImageOverlay: "Ajouter une image en superposition",
    openProjects: "Ouvrir les projets",
    undo: "Annuler (Ctrl+Z)",
    redo: "Rétablir (Ctrl+Y)",
    saveProject: "Enregistrer le projet (Ctrl+S)",
    keyboardShortcuts: "Raccourcis clavier (?)",
    settings: "Paramètres",
    showTutorial: "Afficher le tutoriel",
    character: "Personnage",
    characterName: "Nom du personnage",
    canvas: "Canevas",
    width: "Largeur",
    height: "Hauteur",
    lineWidth: "Largeur de ligne",
    imageDrag: "Activer le déplacement/zoom de l'image (flèches, +/-)",
    resetImageView: "Réinitialiser la vue de l'image",
    chatDrag: "Activer le déplacement/zoom du chat (flèches, +/-)",
    blackBars: "Afficher/masquer les bandes noires",
    effects: "Effets",
    censor: "Censure",
    colorSelection: "Couleur de la sélection",
    saveImage: "Enregistrer l'image",
    saveFrame: "Enregistrer l'image actuelle de la vidéo",
    exportFormat: "Format d'image",
    formatPngHint: "Sans perte, fichiers plus lourds",
    formatJpegHint: "Fichiers plus légers, idéal pour le forum",
    exportGif: "Exporter en GIF",
    uploadImgbb: "Envoyer sur ImgBB"
  },
  censor: {
    invisible: "Invisible",
    invisibleHint: "Masque entièrement le texte sélectionné",
    blackBar: "Bande noire",
    blackBarHint: "Couvre la sélection d'une bande noire opaque",
    blur: "Flou",
    blurHint: "Floute le texte sélectionné en conservant sa place",
    remove: "Retirer la censure",
    removeHint: "Supprime la censure du texte sélectionné",
    none: "Aucune",
    whitespaceSelection: "(Sélection d'espaces)"
  },
  canvas: {
    dropHint: "Cliquez ou glissez-déposez votre capture ou votre vidéo ici",
    screenshotAlt: "Capture chargée",
    effectPreviewAlt: "Aperçu de l'effet de scène"
  },
  dialogs: {
    newSession: {
      title: "Commencer une nouvelle session ?",
      body: "Tout le travail en cours sera effacé, y compris les images et les chats chargés. Cette action est irréversible.",
      confirm: "Tout réinitialiser"
    },
    unsaved: {
      title: "Modifications non enregistrées",
      bodyOpenProject: "Votre travail contient des modifications non enregistrées. Voulez-vous les enregistrer avant d'ouvrir « {name} » ?",
      bodyOpenAnother: "Votre travail contient des modifications non enregistrées. Voulez-vous les enregistrer avant d'ouvrir un autre projet ?",
      bodyNewSession: "Votre travail contient des modifications non enregistrées. Voulez-vous les enregistrer avant de commencer une nouvelle session ?",
      dontSave: "Ne pas enregistrer"
    }
  },
  settings: {
    title: "Paramètres",
    subtitle: "Configurez l'apparence de l'éditeur ; d'autres préférences arriveront ici.",
    reopenTutorial: "Relancer le tutoriel",
    workflow: {
      title: "Flux de travail",
      body: "Prenez l'éditeur en main facilement grâce à l'aide guidée et à des raccourcis qui restent discrets.",
      viewShortcuts: "Voir les raccourcis clavier",
      showNavigator: "Afficher l'aperçu du navigateur"
    },
    language: {
      body: "Choisissez la langue de tout le site. Votre choix est mémorisé dans ce navigateur."
    },
    guides: {
      title: "Repères intelligents",
      body: "Gérez le magnétisme façon Photoshop, les repères d'alignement et les repères d'espacement égal lors du déplacement des calques.",
      enable: "Activer les repères intelligents et le magnétisme",
      strength: "Force du magnétisme : {px} px",
      hint: "Désactivez les repères intelligents ici quand vous voulez déplacer librement."
    },
    sharing: {
      title: "Partage",
      body: "Choisissez si l'éditeur vous propose de partager l'application après une exportation ou un envoi réussi.",
      enable: "Proposer le partage après une exportation ou un envoi",
      hint: "Vous pouvez le réactiver ici à tout moment."
    },
    themes: {
      presetsTitle: "Thèmes prédéfinis",
      presetsBody: "Changez l'apparence de tout l'éditeur parmi les styles intégrés.",
      descriptions: {
        default: "Le style habituel de Screenshot Magician, désormais avec une version sombre.",
        steel: "Des tons gris-bleu froids avec une allure de studio nette.",
        ember: "Des tons chauds éditoriaux avec des touches d'orange.",
        aurora: "Des accents néon vifs pour une ambiance de salle de contrôle.",
        dracula: "Un contraste sombre aux tons violets, inspiré de la palette Dracula.",
        solarized: "Des tons classiques équilibrés, inspirés de Solarized clair et sombre.",
        nord: "Des couleurs arctiques douces, au style calme et technique."
      },
      customTitle: "Thèmes personnalisés",
      customBody: "Créez votre propre style, enregistrez-le localement et partagez-le avec d'autres utilisateurs.",
      name: "Nom du thème",
      colors: {
        background: "Arrière-plan",
        surface: "Surface",
        surfaceVariant: "Surface secondaire",
        primary: "Principale",
        secondary: "Secondaire"
      },
      useActive: "Partir du thème actif",
      saveCustom: "Enregistrer le thème",
      savedTitle: "Thèmes personnalisés enregistrés",
      savedOn: "Enregistré le {date}",
      noneSaved: "Aucun thème personnalisé enregistré.",
      shareTitle: "Partager des thèmes",
      shareBody: "Exportez votre thème actuel en JSON ou importez celui de quelqu'un d'autre.",
      exportTitle: "Exporter le thème actuel",
      generateJson: "Générer le JSON du thème",
      importTitle: "Importer un thème partagé",
      importPlaceholder: "Collez ici le JSON du thème partagé",
      import: "Importer le thème"
    },
    hosting: {
      title: "Hébergement d'images",
      body: "Envoyez la capture actuelle sur votre compte ImgBB, puis copiez le lien direct pour la partager sur le forum.",
      getKeyFrom: "Obtenez votre clé API ImgBB sur",
      steps: "Ouvrez cette page, connectez-vous si besoin, copiez votre clé API puis collez-la ici.",
      apiKey: "Clé API ImgBB",
      keyNote:
        "Cette clé reste dans le stockage local du navigateur sur cet appareil. L'envoi vers un compte Imgur nécessiterait une étape OAuth côté serveur, cette première version utilise donc uniquement ImgBB.",
      openApiPage: "Ouvrir la page API d'ImgBB",
      uploadCurrent: "Envoyer la capture actuelle",
      copyLast: "Copier le dernier lien",
      lastLink: "Dernier lien direct envoyé",
      lastLinkPlaceholder: "Envoyez une capture pour remplir ce champ"
    },
    other: {
      title: "Autres paramètres",
      body: "D'autres réglages par défaut et options d'accessibilité arriveront ici au fil des mises à jour."
    }
  },
  project: {
    saveTitle: "Enregistrer le projet",
    createTitle: "Créer un projet",
    name: "Nom du projet",
    storageNote:
      "Les projets sont stockés localement dans ce navigateur, sur cet appareil, avec l'image actuelle et tous les calques de chat.",
    saveAsNew: "Enregistrer comme nouveau",
    listTitle: "Projets",
    importFile: "Importer un .ssmag",
    newSave: "Nouveau projet",
    current: "Projet actuel :",
    importExportNote:
      "Importez des fichiers .ssmag exportés dans ce navigateur, ou exportez un projet enregistré pour le transférer vers un autre appareil.",
    loading: "Chargement des projets...",
    updatedAt: "Modifié le {date}",
    exportFile: "Exporter en fichier .ssmag",
    none: "Aucun projet enregistré. Enregistrez l'état actuel de l'éditeur pour en créer un.",
    deleteTitle: "Supprimer le projet ?",
    deleteBody: "{name} sera définitivement supprimé du stockage local du navigateur.",
    thisProject: "Ce projet",
    deleteNote: "Cette action est irréversible, sauf si vous avez déjà exporté le projet dans un fichier .ssmag.",
    importedName: "Projet importé",
    defaultName: "Projet {n}",
    status: {
      saving: "Enregistrement automatique en local...",
      saved: "Enregistré automatiquement dans ce navigateur",
      error: "Échec de l'enregistrement automatique. Utilisez Enregistrer le projet pour réessayer.",
      unsavedAutosave: "Vous avez des modifications non enregistrées. L'enregistrement automatique mettra ce projet à jour sous peu.",
      unsaved: "Vous avez des modifications non enregistrées.",
      savedLocal: "Enregistré localement dans ce navigateur",
      notSaved: "Utilisez Enregistrer le projet pour conserver ce travail"
    }
  },
  effects: {
    title: "Effets d'image",
    subtitle: "Gardez ce panneau ouvert pendant que vous ajustez le canevas.",
    activeCount: "{n} actif(s)",
    clearAll: "Tout retirer",
    intro:
      "Empilez des calques de texture et de finition sur la capture pour lui donner son ambiance finale. L'image de base est toujours affectée, et chaque image en superposition peut être incluse ou non depuis ses propres réglages de calque.",
    reroll: "Générer un nouveau motif de texture",
    presets: {
      "film-grain": {
        name: "Grain de film",
        description: "Ajoute un grain monochrome fin pour un rendu brut et cinématographique."
      },
      inverse: {
        name: "Inverser",
        description: "Inverse les couleurs de la capture : les tons sombres deviennent clairs et inversement."
      },
      darken: {
        name: "Assombrir",
        description: "Applique un voile sombre et enfumé sans écraser toutes les zones claires."
      },
      "dust-scratches": {
        name: "Poussière et rayures",
        description: "Ajoute des particules et de fines rayures pour un aspect de vieille photo."
      },
      vignette: {
        name: "Vignette",
        description: "Assombrit les bords pour attirer l'attention vers le centre."
      },
      scanlines: {
        name: "Lignes de balayage",
        description: "Ajoute de légères lignes horizontales pour un effet de diffusion TV."
      },
      vhs: {
        name: "VHS",
        description: "Ajoute du bruit de tracking, une dérive des couleurs, des lignes de balayage et des défauts de bande pour un style cassette."
      },
      cctv: {
        name: "Vidéosurveillance",
        description:
          "Transforme l'image en monochrome de vidéosurveillance très contrasté, avec lignes de balayage, bruit et courbure d'objectif réglable.",
        amountLabel: "Courbure de l'objectif"
      }
    }
  },
  colors: {
    title: "Couleur de la sélection",
    body: "Appliquez une couleur manuelle au texte sélectionné dans l'éditeur de chat.",
    defaultSwatches: "Nuancier par défaut",
    customSwatches: "Nuancier personnalisé",
    noCustom: "Aucune couleur personnalisée enregistrée.",
    customColor: "Couleur personnalisée",
    saveSwatch: "Enregistrer la couleur",
    removeOverride: "Retirer la couleur manuelle",
    customSwatch: "Couleur personnalisée",
    defaultSwatch: "Couleur par défaut",
    usage: {
      standardText: "Texte de chat standard",
      infoBody: "Texte des messages info et alerte",
      blackBars: "Bandes noires et accents sombres",
      radio: "Messages radio",
      cellphone: "Texte du téléphone",
      carChat: "Chat en voiture",
      governmentChat: "Chat gouvernemental / g)",
      speech: "Paroles normales et cris",
      roleplayAction: "Lignes d'action RP",
      whispers: "Chuchotements",
      money: "Argent reçu / payé",
      paymentMarkers: "Repères de paiement et de téléphone",
      success: "Messages de réussite",
      lowChat: "Chat à voix basse",
      exclamationMarkers: "Repères [!]",
      infoMarkers: "Repères [INFO] et [ALERT]",
      gymMarkers: "Repères [GYM]",
      advertisements: "Annonces",
      privateMessages: "Messages privés (PM)",
      ooc: "Chat hors personnage (OOC)",
      megaphone: "Mégaphone",
      microphone: "Microphone",
      intercom: "Interphone",
      ckText: "Texte de CK (mort du personnage)",
      ckMarker: "Repère de CK (mort du personnage)"
    }
  },
  share: {
    headlineUpload: "Le lien de votre image est copié. Envie de partager aussi l'application ?",
    headlineExport: "Exportation terminée. Envie de partager aussi l'application ?",
    bodyUpload: "Si cet envoi vous a fait gagner du temps, faites découvrir Screenshot Magician à quelqu'un qui se bat encore avec Photoshop.",
    bodyExport: "Si cette exportation vous a fait gagner du temps, faites découvrir Screenshot Magician à quelqu'un qui se bat encore avec Photoshop.",
    snippetShort: "Screenshot Magician m'a fait gagner un temps fou sur mes captures GTA World : {url}",
    snippetForum: "Réalisé avec Screenshot Magician.\nBien plus rapide que Photoshop pour les captures GTA World.\n{url}",
    snippetCasual:
      "J'utilise Screenshot Magician pour mes captures GTA World et c'est bien plus rapide que Photoshop pour ce genre de travail : {url}",
    chooseMessage: "Choisissez un message à partager",
    styles: {
      short: "Court",
      casual: "Décontracté",
      forum: "Forum"
    },
    messageLabel: "Message à partager",
    linkNote: "Le lien renvoie vers Screenshot Magician pour que vos amis puissent l'essayer tout de suite.",
    copyAppLink: "Copier le lien de l'application",
    copyMessage: "Copier le message"
  },
  review: {
    title: "Screenshot Magician semble vous être utile",
    subtitle: "S'il vous a fait gagner du temps, un petit avis aide les autres joueurs à savoir qu'il vaut le coup.",
    exports: "exportations",
    projectSaves: "projets enregistrés",
    sessions: "sessions",
    noPressure: "Aucune obligation. Si ce n'est pas le bon moment, nous attendrons un bon moment avant de redemander.",
    dontAskAgain: "Ne plus me demander d'avis",
    later: "Plus tard",
    open: "Ouvrir la page des avis"
  },
  video: {
    frames: "{n} image | {n} images",
    window: "Fenêtre {start} s - {end} s ({zoom}x)",
    reanchor: "Réancrer les commandes vidéo",
    moveControlsTop: "Placer les commandes en haut",
    moveControlsBottom: "Placer les commandes en bas",
    exportGif: "Exporter la sélection en GIF",
    exportWebp: "Exporter la sélection en WebP animé",
    expand: "Déplier les commandes vidéo",
    collapse: "Replier les commandes vidéo",
    panEarlier: "Reculer",
    panLater: "Avancer",
    zoomIn: "Zoom avant",
    zoomOut: "Zoom arrière",
    focusSelection: "Centrer sur la sélection",
    showFull: "Afficher toute la vidéo",
    playPreview: "Lire l'aperçu de la sélection",
    pausePreview: "Mettre en pause l'aperçu de la sélection",
    fps: "IPS",
    colors: "Couleurs",
    gifMode: "Mode GIF",
    gifModes: {
      stable: "Stable",
      detailed: "Détaillé",
      crisp: "Net"
    }
  },
  notices: {
    chooseMedia: "Choisissez un fichier image ou vidéo.",
    overlayAddFailed: "Impossible d'ajouter « {name} » comme image en superposition.",
    chatFileFailed: "Impossible de lire « {name} » comme fichier de chat.",
    projectNotFound: "Ce projet est introuvable pour l'exportation.",
    projectExported: "« {name} » a été exporté dans un fichier .ssmag.",
    projectExportFailed: "Impossible d'exporter ce projet pour le moment.",
    unsupportedProject: "Format de fichier de projet non pris en charge.",
    projectImported: "« {name} » a bien été importé.",
    addMediaFirst: "Ajoutez une image ou une vidéo avant d'exporter.",
    videoLoopFailed: "Impossible de lire en boucle la plage vidéo sélectionnée.",
    videoLoadFailed: "Le navigateur n'a pas pu charger cette vidéo. Essayez le MP4/H.264 ou le WebM.",
    videoFrameFailed: "Impossible d'afficher l'aperçu de cette image de la vidéo.",
    videoPlayFailed: "Impossible de lire la plage vidéo sélectionnée.",
    importVideoForGif: "Importez une vidéo avant d'exporter un GIF.",
    importVideoForWebp: "Importez une vidéo avant d'exporter un WebP animé.",
    videoStillLoading: "La vidéo est encore en cours de chargement. Réessayez dans un instant.",
    gifExported: "GIF exporté avec succès.",
    gifExportFailed: "Impossible d'exporter le GIF pour le moment.",
    webpUnsupported: "Ce navigateur ne peut pas encoder de WebP depuis le canevas.",
    webpExported: "WebP animé exporté avec succès.",
    webpExportFailed: "Impossible d'exporter le WebP animé pour le moment.",
    reviewTabBlocked: "Votre navigateur a bloqué l'onglet des avis. Ouvrez la page d'accueil quand vous voudrez laisser un avis.",
    appLinkCopied: "Lien de l'application copié dans le presse-papiers.",
    appLinkCopyFailed: "Impossible de copier le lien de l'application pour le moment.",
    shareMessageCopied: "Message de partage copié dans le presse-papiers.",
    shareMessageCopyFailed: "Impossible de copier le message pour le moment.",
    nativeShareUnavailable: "Le partage natif n'est pas disponible dans ce navigateur.",
    shareSheetFailed: "Impossible d'ouvrir le menu de partage pour le moment.",
    screenshotExported: "Capture exportée avec succès.",
    screenshotExportFailed: "Impossible d'exporter la capture pour le moment.",
    uploadFirst: "Envoyez d'abord une image pour copier son lien direct.",
    directLinkCopied: "Lien direct de l'image copié dans le presse-papiers.",
    directLinkCopyFailed: "Impossible de copier le lien de l'image envoyée.",
    imgbbKeyMissing: "Ajoutez votre clé API ImgBB dans les Paramètres avant d'envoyer.",
    imgbbUploaded: "Image envoyée sur ImgBB et lien direct copié.",
    imgbbUploadFailed: "Impossible d'envoyer la capture sur ImgBB pour le moment.",
    imgbbRejected: "ImgBB a refusé la demande d'envoi.",
    imgbbKeyRejected: "ImgBB a refusé la clé API.",
    imgbbUnavailable: "ImgBB est indisponible pour le moment.",
    imgbbNotAccepted: "L'hébergeur d'images n'a pas accepté l'envoi.",
    clipboardUnavailable: "L'accès au presse-papiers n'est pas disponible dans ce navigateur.",
    demoLoaded: "Un projet de démonstration a été chargé pour le tutoriel.",
    chatMoveOn: "Mode déplacement du chat activé. Faites glisser le chat ou utilisez les flèches pour l'ajuster.",
    demoCensored: "Une bande noire a été appliquée à la phrase de démonstration.",
    demoPolished: "Une vignette a été ajoutée et l'image de démonstration sélectionnée.",
    demoReady: "Le projet de démonstration est prêt. Enregistrez-le ou exportez-le quand vous voulez.",
    projectsLoadFailed: "Impossible de charger vos projets enregistrés pour le moment.",
    projectOpenFailed: "Impossible d'ouvrir ce projet pour le moment.",
    autosaveFailed: "Échec de l'enregistrement automatique. Essayez d'enregistrer le projet à nouveau.",
    projectSaveFailed: "Impossible d'enregistrer ce projet pour le moment.",
    projectDeleteFailed: "Impossible de supprimer ce projet pour le moment.",
    sessionSaveFailed: "La récupération de session n'a pas pu être mise à jour dans ce navigateur.",
    sessionRestoreFailed: "Impossible de restaurer votre session précédente depuis ce navigateur.",
    sessionCorrupt: "Une session d'éditeur enregistrée a été trouvée, mais elle n'a pas pu être restaurée.",
    leaveUnsaved: "Vous avez du travail non enregistré qui sera perdu si vous quittez cette page. Voulez-vous vraiment continuer ?"
  },
  chat: {
    chatLayers: "Calques de chat",
    newChat: "Nouveau chat",
    lineCount: "{n} ligne | {n} lignes",
    lineLabel: "Ligne {line}",
    showLayer: "Afficher ce calque de chat",
    hideLayer: "Cacher ce calque de chat",
    lockLayer: "Verrouiller ce calque de chat",
    unlockLayer: "Déverrouiller ce calque de chat",
    duplicateLayer: "Dupliquer ce calque de chat",
    deleteLayer: "Supprimer ce calque de chat",
    emptyHint: "Analysez un chatlog pour créer votre premier calque de chat déplaçable.",
    editSelected: "Modifier le chat sélectionné",
    newDraft: "Nouveau brouillon de chat",
    selected: "Sélectionné",
    unparsed: "Non analysé",
    placeholderEdit: "Modifiez le calque de chat sélectionné, puis cliquez sur Analyser ou appuyez sur Ctrl+Entrée pour le mettre à jour.",
    placeholderNew: "Collez un nouveau chatlog ici, puis cliquez sur Analyser ou appuyez sur Ctrl+Entrée pour l'ajouter comme nouveau calque.",
    censorMap: "Carte des censures",
    censorMapAria: "Zones censurées actives dans le chat sélectionné",
    censoredSelections: "Sélections censurées",
    censoredSelectionsHint: "Vérifiez ce qui est masqué et retirez n'importe quel élément directement depuis cette liste.",
    noCensoring: "Aucune censure appliquée à ce chat. Sélectionnez du texte ci-dessus pour en ajouter.",
    jumpToCensor: "Aller à ce texte censuré",
    removeCensor: "Retirer cette censure",
    clear: "Vider",
    update: "Mettre à jour",
    parse: "Analyser",
    defaultLayerName: "Chatlog {n}",
    censorLabel: "Ligne {line} · {type}"
  },
  tutorial: {
    stepOf: "Étape {step} / {total}",
    tried: "Essayé",
    tryIt: "À vous",
    yourMove: "À vous de jouer",
    goToStep: "Aller à l'étape {step} du tutoriel",
    skip: "Passer",
    back: "Retour",
    next: "Suivant",
    finish: "Terminer",
    demoProjectName: "Démo du tutoriel",
    demoBadgeName: "Badge de démo",
    demoChatName: "Brouillon de chat de démo",
    steps: {
      demo: {
        title: "Créer une scène de démo",
        description: "Commencez avec un projet de démonstration pour tester l'éditeur sans risquer votre vrai travail.",
        actionLabel: "Charger le projet de démo",
        completionHint: "Une capture de base, un brouillon de chat et un calque d'image vont apparaître dans l'éditeur.",
        task: "Chargez le projet de démonstration, puis observez le canevas et les panneaux de calques."
      },
      parse: {
        title: "Analyser un calque de chat",
        description: "Le chat commence sous forme de texte brut. L'analyse le transforme en calque stylisé et déplaçable sur la capture.",
        actionLabel: "Analyser le chat de démo",
        completionHint: "Le chat de démonstration devient un calque et les couleurs GTA World sont appliquées automatiquement.",
        task: "Utilisez Analyser ou Ctrl+Entrée pour créer le calque de chat."
      },
      move: {
        title: "Déplacer et redimensionner",
        description:
          "Activez le déplacement du chat avec le bouton mis en évidence dans la barre d'outils, ou double-cliquez directement sur le chat dans le canevas. Ensuite, faites-le glisser, utilisez la molette pour le redimensionner ou les flèches pour l'ajuster.",
        actionLabel: "Activer le déplacement du chat",
        completionHint:
          "Le bouton de déplacement du chat a l'icône de message avec un cadenas. Double-cliquer sur le chat est le moyen le plus rapide de l'activer depuis le canevas.",
        task: "Activez le déplacement du chat, puis déplacez légèrement le calque à l'endroit voulu."
      },
      censor: {
        title: "Censurer du texte sensible",
        description:
          "Sélectionnez du texte dans l'éditeur de chat, puis utilisez les options de censure pour le masquer avec une bande, un flou ou du texte invisible.",
        actionLabel: "Censurer la phrase de démo",
        completionHint: "Une bande noire est appliquée à une phrase de démonstration, qui apparaît dans la liste des censures.",
        task: "Appliquez la censure à la phrase de démonstration mise en évidence."
      },
      polish: {
        title: "Ajouter des finitions",
        description: "Les effets et les calques d'image donnent à la capture un rendu fini plutôt que plat.",
        actionLabel: "Ajouter les finitions de démo",
        completionHint: "Un effet de vignette et une image de démonstration sont activés pour que vous puissiez découvrir les réglages des calques.",
        task: "Parcourez la liste des calques d'image et l'indicateur d'effets."
      },
      finish: {
        title: "Terminer la démo",
        description:
          "Vous avez maintenant une composition de démonstration complète dans l'éditeur. Enregistrez-la comme projet ou exportez un PNG quand vous êtes prêt.",
        actionLabel: "Marquer la démo comme prête",
        completionHint: "La démo reste dans l'éditeur sous forme de projet non enregistré, pour que vous puissiez continuer à expérimenter.",
        task: "Terminez le tutoriel, puis continuez à modifier ou enregistrez/exportez la démo."
      }
    }
  },
  shortcuts: {
    title: "Raccourcis clavier",
    subtitle: "Modifiez plus vite, sans quitter votre travail.",
    footer: "Le déplacement avec les flèches et le zoom avec +/- s'appliquent au mode de déplacement actif.",
    groups: {
      project: "Projet",
      canvas: "Canevas",
      chat: "Calque de chat",
      guides: "Repères"
    },
    items: {
      openShortcuts: "Ouvrir les raccourcis clavier",
      saveProject: "Enregistrer le projet",
      undo: "Annuler",
      redo: "Rétablir",
      redoAlt: "Rétablir (variante)",
      nudgeImage: "Déplacer légèrement le calque d'image actif",
      largeNudgeImage: "Déplacer davantage le calque d'image actif",
      zoomImage: "Zoomer le calque d'image actif",
      updateChat: "Mettre à jour ou créer le chat sélectionné",
      nudgeChat: "Déplacer légèrement le calque de chat actif",
      largeNudgeChat: "Déplacer davantage le calque de chat actif",
      zoomChat: "Zoomer le calque de chat actif",
      clearFormatting: "Retirer la censure ou la couleur de la sélection",
      snapGuides: "Aimanter aux repères d'alignement du canevas et des calques",
      spacingGuides: "Afficher les repères d'espacement égal entre les objets proches"
    },
    keyNames: {
      arrows: "Flèches",
      delete: "Suppr",
      drag: "Glisser"
    }
  },
  home: {
    hero: {
      titleStart: "Screenshot",
      titleAccent: "Magician",
      lead: "Transformez vos captures en compositions parfaites avec notre puissant éditeur. Conçu spécialement pour GTA World.",
      tagline: "Remplacez Photoshop. Gagnez du temps. Obtenez de meilleurs résultats.",
      getStarted: "Commencer",
      leaveReview: "Laisser un avis",
      seeReviews: "Voir les avis et les statistiques"
    },
    trust: {
      averageReview: "Note moyenne",
      new: "Nouveau",
      communityReviews: "Avis de la communauté",
      beFirst: "Soyez le premier",
      imagesExported: "Images exportées"
    },
    featured: {
      title: "Ce qu'en disent les utilisateurs",
      averageRating: "Note moyenne de {rating}/5",
      from: "Avis à la une de {name}",
      readMore: "Lire plus d'avis"
    },
    features: {
      title: "Pourquoi changer ?",
      subtitle: "Tout ce qu'il vous faut, rien de superflu",
      items: {
        saveHours: {
          title: "Gagnez des heures",
          description: "Ce qui prend des minutes dans Photoshop prend 30 secondes ici. Fini les calques et les outils compliqués."
        },
        chatStyling: {
          title: "Chat stylisé instantanément",
          description: "Détection et mise en forme automatiques des couleurs du chat GTA World. Fini le choix des couleurs à la main."
        },
        oneClick: {
          title: "Actions en un clic",
          description: "Censurez, placez et redimensionnez en quelques clics et glissements. Fini les masques et les outils compliqués."
        },
        quickExport: {
          title: "Export rapide",
          description: "Exportez des captures parfaites en quelques secondes. Fini les fichiers multiples et les conversions de format."
        }
      }
    },
    reviews: {
      title: "Avis de la communauté",
      subtitle: "De courts témoignages de personnes qui utilisent Screenshot Magician pour leurs captures de forum.",
      summary: "{rating}/5 sur {n} avis | {rating}/5 sur {n} avis",
      beFirst: "Soyez le premier à laisser un avis",
      loading: "Chargement des avis...",
      starsAria: "{n} étoiles sur 5",
      empty: "Aucun avis pour l'instant. Laissez le premier et aidez les nouveaux venus à essayer l'éditeur en toute confiance.",
      unavailableTitle: "Avis indisponibles",
      unavailableText: "Les avis ont besoin que le serveur soit en ligne pour être chargés et envoyés.",
      recently: "Récemment"
    },
    reviewForm: {
      title: "Laisser un avis rapide",
      subtitle: "Votre message passe par une file de validation avant d'apparaître sur la page d'accueil.",
      username: "Nom d'utilisateur",
      rating: "Note",
      quoteLabel: "Qu'est-ce qui vous a été utile dans Screenshot Magician ?",
      hint: "Restez bref, précis et utile. Les avis validés sont affichés sur la page d'accueil.",
      submit: "Envoyer l'avis",
      incomplete: "Ajoutez votre nom d'utilisateur et un court avis pour que les autres sachent ce qui vous a aidé.",
      submitted: "Merci pour votre avis. Il a été envoyé pour validation.",
      failed: "Impossible d'enregistrer votre avis pour le moment."
    },
    stats: {
      title: "Statistiques de la communauté en direct",
      subtitle: "Utilisation réelle provenant du serveur de l'application, actualisée automatiquement.",
      updated: "Mis à jour à {time}",
      offlineTitle: "Statistiques hors ligne",
      offlineText: "Les statistiques en direct ont besoin que le serveur soit en ligne pour afficher ces chiffres.",
      cards: {
        uniqueUsers: { title: "Utilisateurs uniques (total)", caption: "Visiteurs uniques enregistrés par l'application" },
        imagesExported: { title: "Images exportées", caption: "Exportations PNG réussies depuis l'éditeur" },
        activeNow: { title: "Actifs en ce moment", caption: "Visiteurs actifs au cours des deux dernières minutes" },
        uniqueExporters: { title: "Utilisateurs ayant exporté", caption: "Visiteurs ayant exporté au moins une image" },
        totalVisits: { title: "Visites totales", caption: "Chaque démarrage de session enregistré" },
        avgExports: { title: "Exports moyens / utilisateur", caption: "Images exportées divisées par le nombre d'utilisateurs uniques" }
      }
    },
    comparison: {
      title: "Temps gagné",
      subtitle: "Terminez vos retouches en secondes, pas en minutes",
      action: "Action",
      total: "Temps total",
      minutesRange: "{min}-{max} min",
      seconds: "{n} s",
      rows: {
        importPosition: "Importer et placer",
        formatChat: "Mettre en forme le chat",
        censor: "Censurer le contenu",
        export: "Exporter"
      }
    },
    support: {
      kicker: "Soutien facultatif",
      title: "Screenshot Magician reste gratuit.",
      body: "Si l'éditeur vous fait gagner du temps et que vous voulez aider à financer l'hébergement ou la maintenance, Ko-fi est le seul lien de contribution financière. C'est entièrement facultatif et jamais attendu.",
      button: "Soutenir sur Ko-fi"
    }
  },
  footer: {
    kofi: "Soutien facultatif sur Ko-fi",
    terms: "Conditions",
    privacy: "Confidentialité",
    changelog: "Nouveautés",
    new: "Nouveau",
    changelogEnglishOnly: "Les notes de version sont disponibles uniquement en anglais.",
    changeTypes: {
      new: "Nouvelles fonctionnalités",
      improved: "Améliorations",
      fixed: "Corrections",
      removed: "Supprimé",
      coming: "Bientôt disponible",
      known: "Problèmes connus",
      other: "Modifications"
    }
  },
  legal: {
    lastUpdated: "Dernière mise à jour : {date}",
    translationNotice:
      "Cette page est une traduction fournie pour votre commodité. En cas de différence avec la version anglaise, c'est la version anglaise qui fait foi.",
    viaGithub: "Sur GitHub :",
    viaTwitter: "Sur Twitter :",
    terms: {
      title: "Conditions d'utilisation",
      licenseIntro: "Le texte de la licence ci-dessous est reproduit dans sa version originale en anglais.",
      sections: {
        acceptance: {
          title: "Acceptation des conditions",
          intro:
            "En accédant à Screenshot Magician et en l'utilisant, vous acceptez d'être lié par les présentes Conditions d'utilisation. Si vous ne les acceptez pas, veuillez ne pas utiliser notre service."
        },
        description: {
          title: "Description du service",
          intro:
            "Screenshot Magician est un outil web qui permet de modifier et d'améliorer des captures d'écran grâce à des fonctions comme la superposition de chat, la censure, la retouche d'image, l'enregistrement de projets dans le navigateur et des compteurs publics d'utilisation agrégée. Le service est fourni « tel quel » et « selon disponibilité », sans aucune garantie."
        },
        responsibilities: {
          title: "Responsabilités de l'utilisateur",
          intro: "En utilisant Screenshot Magician, vous vous engagez à :",
          items: [
            "Utiliser le service conformément à toutes les lois et réglementations applicables",
            "Ne pas tenter de contourner, désactiver ou perturber les fonctions de sécurité",
            "Ne pas utiliser le service à des fins illégales ou non autorisées",
            "Assumer la responsabilité de tout contenu que vous traitez avec le service"
          ]
        },
        ip: {
          title: "Propriété intellectuelle",
          intro: "Screenshot Magician est un logiciel libre publié sous licence MIT. Cela signifie que :",
          items: [
            "Vous êtes libre d'utiliser, copier, modifier, fusionner, publier, distribuer, sous-licencier et/ou vendre des copies du logiciel",
            "Toutes les copies ou parties substantielles du logiciel doivent inclure l'avis de droit d'auteur et l'avis d'autorisation",
            "Le logiciel est fourni « tel quel », sans garantie d'aucune sorte"
          ],
          outro:
            "Bien que le code source de Screenshot Magician soit libre, ses éléments de marque et ses marques déposées appartiennent à SomniForge et sont protégés par les lois applicables sur les marques."
        },
        license: {
          title: "Licence MIT"
        },
        content: {
          title: "Contenu de l'utilisateur",
          intro:
            "Vous conservez tous les droits sur le contenu que vous traitez avec notre service. Nous ne stockons ni ne collectons sur notre serveur aucune image, aucun chatlog ni aucun autre contenu que vous traitez. Le traitement des images et des chats se fait localement dans votre navigateur, bien que nous puissions collecter des données limitées d'utilisation et de télémétrie pseudonymes, comme décrit dans notre Politique de confidentialité."
        },
        liability: {
          title: "Limitation de responsabilité",
          intro:
            "En aucun cas Screenshot Magician, SomniForge ou leurs exploitants ne pourront être tenus responsables de dommages résultant de l'utilisation ou de l'impossibilité d'utiliser le service. Cela comprend notamment :",
          items: ["La perte de données", "L'interruption d'activité", "Les dommages corporels", "Tout autre dommage"]
        },
        modifications: {
          title: "Modifications du service",
          intro:
            "Nous nous réservons le droit de modifier ou d'interrompre le service, temporairement ou définitivement, avec ou sans préavis. Nous ne pourrons être tenus responsables envers vous ou envers des tiers de toute modification, suspension ou interruption du service."
        },
        changes: {
          title: "Modifications des conditions",
          intro:
            "Nous nous réservons le droit de mettre à jour ou de modifier les présentes Conditions d'utilisation à tout moment et sans préavis. En continuant à utiliser le service après une modification, vous acceptez ces changements."
        },
        contact: {
          title: "Coordonnées",
          intro: "Pour toute question concernant ces Conditions d'utilisation, contactez-nous :"
        }
      }
    },
    privacy: {
      title: "Politique de confidentialité",
      analyticsLinks:
        "La capacité de Google à utiliser et partager les informations collectées par Google Analytics sur vos visites de ce site est encadrée par les {terms} et les {policy}. Vous pouvez empêcher Google Analytics de vous reconnaître lors de vos prochaines visites en désactivant les cookies dans votre navigateur ou en installant le {optout}.",
      analyticsTerms: "Conditions d'utilisation de Google Analytics",
      googlePrivacy: "Règles de confidentialité de Google",
      optOut: "module complémentaire de désactivation de Google Analytics",
      sections: {
        introduction: {
          title: "Introduction",
          intro:
            "Chez Screenshot Magician, nous prenons votre vie privée au sérieux. Cette Politique de confidentialité explique comment nous collectons, utilisons et protégeons vos informations lorsque vous utilisez notre service. Screenshot Magician est un logiciel libre publié sous licence MIT, et notre engagement en matière de confidentialité se reflète dans notre code source, consultable publiquement."
        },
        notCollected: {
          title: "Informations que nous ne collectons pas",
          intro: "Screenshot Magician est conçu dans le respect de la vie privée. Nous ne collectons ni ne stockons :",
          items: [
            "Vos images ou vos chatlogs",
            "Le contenu textuel des chatlogs que vous importez",
            "Des données d'identification directe comme votre vrai nom, votre adresse e-mail ou vos identifiants de compte via l'application elle-même",
            "Des copies de vos projets ou de vos captures exportées sur notre serveur de statistiques"
          ],
          outro:
            "Consultez les sections ci-dessous pour en savoir plus sur le stockage limité dans le navigateur, la télémétrie du service et les outils d'analyse tiers."
        },
        storage: {
          title: "Stockage local",
          intro: "Nous utilisons le stockage du navigateur (stockage local, stockage de session, cookies et IndexedDB) pour :",
          items: [
            "Enregistrer votre nom de personnage préféré",
            "Mémoriser le dernier état de l'éditeur",
            "Enregistrer les dimensions du canevas",
            "Conserver localement dans votre navigateur les projets et les sessions de l'éditeur",
            "Mémoriser vos préférences de tutoriel, de paramètres, de thème, de langue et d'interface",
            "Stocker des identifiants pseudonymes de visiteur et de session utilisés pour les statistiques d'utilisation en direct"
          ],
          outro:
            "La plupart de ces données restent uniquement dans votre navigateur. Les identifiants de visiteur et de session des statistiques en direct sont aussi envoyés à notre serveur afin de compter les visites, les sessions actives et les exportations, sans stocker le contenu de vos images ou de vos chats."
        },
        testimonials: {
          title: "Avis publics",
          intro:
            "Si vous choisissez d'envoyer un avis via le site, les informations que vous saisissez peuvent être stockées sur notre serveur et affichées publiquement sur la page d'accueil. Cela peut inclure :",
          items: [
            "Le nom d'utilisateur que vous indiquez",
            "Votre note en étoiles et votre avis écrit",
            "Un identifiant de visiteur pseudonyme utilisé pour limiter les envois répétés"
          ],
          outro:
            "N'envoyez que des informations que vous acceptez de rendre publiques. Les avis sont destinés à servir de témoignages publics pour le projet."
        },
        imageProcessing: {
          title: "Traitement des images",
          intro:
            "Tout le traitement des images se fait localement dans votre navigateur. Vos images et vos chatlogs ne sont jamais envoyés à un serveur et restent entièrement sur votre appareil."
        },
        telemetry: {
          title: "Télémétrie du service et statistiques d'utilisation en direct",
          intro:
            "Nous exploitons un service léger côté serveur qui enregistre des informations d'utilisation limitées et pseudonymes pour alimenter les statistiques de la communauté en direct et comprendre l'utilisation du produit. Cette télémétrie peut inclure :",
          items: [
            "Des identifiants pseudonymes de visiteur et de session générés par votre navigateur",
            "Les débuts de session et les horodatages d'activité récente utilisés pour estimer les utilisateurs actifs",
            "Des informations sur le chemin de la page, par exemple si l'activité a eu lieu sur la page d'accueil ou dans l'éditeur",
            "Le nombre d'exportations d'images réussies",
            "Des totaux agrégés comme les visiteurs uniques, les visites, les utilisateurs ayant exporté et les exportations"
          ],
          outro:
            "Cette télémétrie sert au suivi opérationnel et aux compteurs agrégés publics. Elle n'est pas utilisée pour envoyer ou examiner vos fichiers image, vos chatlogs ou vos captures exportées."
        },
        analytics: {
          title: "Outils d'analyse",
          intro:
            "Pour comprendre comment notre service est utilisé et améliorer l'expérience utilisateur, nous utilisons Google Analytics. Google Analytics collecte des informations telles que :",
          items: [
            "La fréquence des visites sur le site",
            "Les pages consultées lors de ces visites",
            "Les autres sites consultés avant d'arriver sur le nôtre",
            "La localisation géographique approximative",
            "Des informations sur le navigateur et l'appareil"
          ],
          outro:
            "Google Analytics collecte uniquement l'adresse IP qui vous est attribuée le jour de votre visite, et non votre nom ou d'autres informations permettant de vous identifier. Nous ne combinons pas les informations collectées par Google Analytics avec des données personnelles identifiables. Bien que Google Analytics dépose un cookie permanent dans votre navigateur pour vous reconnaître comme utilisateur unique lors de votre prochaine visite, ce cookie ne peut être utilisé que par Google."
        },
        thirdParty: {
          title: "Services tiers",
          intro:
            "En dehors de Google Analytics décrit ci-dessus, notre site peut contenir des liens vers des sites ou services tiers. Nous ne sommes pas responsables des pratiques de confidentialité ni du contenu de ces sites externes."
        },
        children: {
          title: "Confidentialité des enfants",
          intro:
            "Notre service ne s'adresse pas aux enfants de moins de 13 ans. Nous ne collectons ni ne stockons sciemment d'informations personnelles d'enfants de moins de 13 ans."
        },
        changes: {
          title: "Modifications de cette politique",
          intro:
            "Nous pouvons mettre à jour cette Politique de confidentialité de temps à autre. Nous vous informerons de tout changement en publiant la nouvelle Politique de confidentialité sur cette page et en mettant à jour la date de « Dernière mise à jour »."
        },
        contact: {
          title: "Nous contacter",
          intro: "Pour toute question concernant cette Politique de confidentialité, contactez-nous :"
        }
      }
    }
  }
};

export default fr;
