// German (Deutsch). Machine-assisted translation, pending review by native speakers.
// Keep keys in sync with en.ts — TypeScript reports anything missing or misspelled.
import type { Messages } from './en';

const de: Messages = {
  common: {
    cancel: 'Abbrechen',
    close: 'Schließen',
    save: 'Speichern',
    create: 'Erstellen',
    delete: 'Löschen',
    apply: 'Anwenden',
    open: 'Öffnen',
    share: 'Teilen',
    light: 'Hell',
    dark: 'Dunkel',
    opacity: 'Deckkraft',
    amount: 'Stärke',
    enable: 'Aktivieren',
    enabled: 'Aktiv',
    more: 'Mehr',
    dontShowAgain: 'Nicht mehr anzeigen',
    appName: 'Screenshot Magician'
  },
  language: {
    label: 'Sprache',
    choose: 'Sprache wählen',
    machineNote: 'Die Übersetzungen sind neu. Fehler entdeckt? Sag uns Bescheid.'
  },
  nav: {
    home: 'Startseite',
    editor: 'Screenshot Magician',
    sourceCode: 'Quellcode'
  },
  layers: {
    project: 'Projekt',
    unsavedSession: 'Ungespeicherte Sitzung',
    navigator: 'Navigator',
    navigatorHint: 'Klicke irgendwo in die Vorschau, um den Screenshot neu zu zentrieren.',
    navigatorPreviewAlt: 'Navigator-Vorschau',
    imageLayers: 'Bildebenen',
    addImage: 'Bild hinzufügen',
    baseScreenshot: 'Basis-Screenshot',
    primaryCanvasImage: 'Hauptbild der Leinwand',
    noScreenshotYet: 'Noch kein Screenshot geladen',
    layerMeta: 'Ebene {index} von {total} · {opacity} % Deckkraft',
    effectsOn: 'Effekte an',
    effectsOff: 'Effekte aus',
    masked: 'Maskiert',
    hidden: 'Ausgeblendet',
    locked: 'Gesperrt',
    moveUp: 'Ebene im Stapel nach oben verschieben',
    moveDown: 'Ebene im Stapel nach unten verschieben',
    effectsEnabledTip: 'Effekte sind für diese Ebene aktiviert',
    effectsDisabledTip: 'Effekte sind für diese Ebene deaktiviert',
    show: 'Ebene einblenden',
    hide: 'Ebene ausblenden',
    unlock: 'Ebene zum Bearbeiten entsperren',
    lock: 'Ebene sperren, um Änderungen zu verhindern',
    duplicate: 'Ebene duplizieren',
    delete: 'Ebene löschen',
    emptyHint:
      'Füge PNG, JPG, WEBP oder andere vom Browser unterstützte Bilder hinzu, um Requisiten, Aufkleber oder Ausschnitte über den Screenshot zu legen.',
    selectedLayer: 'Ausgewählte Bildebene',
    selectedLayerHint:
      'Ziehen, mit dem Mausrad skalieren oder bei aktivem Bild-Verschieben die Pfeiltasten und +/- verwenden.',
    resetLayer: 'Ebene zurücksetzen',
    maskModeHint:
      'Verschieben lässt Ziehen und Zoomen aktiv. Radieren und Wiederherstellen malen eine nicht-destruktive Ebenenmaske.',
    toolMove: 'Verschieben',
    toolErase: 'Radieren',
    toolRestore: 'Wiederherstellen',
    brushSize: 'Pinselgröße',
    brushSizeHint: 'Das Mausrad über der ausgewählten Ebene ändert die Pinselgröße.',
    softness: 'Weichheit',
    softnessHint: 'Weichere Kanten verschmelzen besser mit der Ebene darunter.',
    strength: 'Stärke',
    clearMask: 'Maske löschen',
    defaultLayerName: 'Bild {n}'
  },
  toolbar: {
    newSession: 'Neue Sitzung',
    importChatlog: 'Chatlog importieren',
    addImageOverlay: 'Bildüberlagerung hinzufügen',
    openProjects: 'Projekte öffnen',
    undo: 'Rückgängig (Strg+Z)',
    redo: 'Wiederholen (Strg+Y)',
    saveProject: 'Projekt speichern (Strg+S)',
    keyboardShortcuts: 'Tastenkürzel (?)',
    settings: 'Einstellungen',
    showTutorial: 'Tutorial anzeigen',
    character: 'Figur',
    characterName: 'Name der Figur',
    canvas: 'Leinwand',
    width: 'Breite',
    height: 'Höhe',
    lineWidth: 'Zeilenbreite',
    imageDrag: 'Bild verschieben/zoomen aktivieren (Pfeiltasten, +/-)',
    resetImageView: 'Bildansicht zurücksetzen',
    chatDrag: 'Chat verschieben/zoomen aktivieren (Pfeiltasten, +/-)',
    blackBars: 'Schwarze Balken ein/aus',
    effects: 'Effekte',
    censor: 'Zensur',
    colorSelection: 'Auswahl einfärben',
    saveImage: 'Bild speichern',
    saveFrame: 'Aktuelles Videobild speichern',
    exportFormat: 'Bildformat',
    formatPngHint: 'Verlustfrei, größere Dateien',
    formatJpegHint: 'Kleinere Dateien, ideal für Forum-Uploads',
    exportGif: 'GIF exportieren',
    uploadImgbb: 'Auf ImgBB hochladen'
  },
  censor: {
    invisible: 'Unsichtbar',
    invisibleHint: 'Blendet den ausgewählten Text vollständig aus',
    blackBar: 'Schwarzer Balken',
    blackBarHint: 'Überdeckt die Auswahl mit einem schwarzen Balken',
    blur: 'Unschärfe',
    blurHint: 'Macht den ausgewählten Text unscharf, ohne den Platz zu entfernen',
    remove: 'Zensur entfernen',
    removeHint: 'Entfernt die Zensur vom ausgewählten Text',
    none: 'Keine',
    whitespaceSelection: '(Leerzeichen-Auswahl)'
  },
  canvas: {
    dropHint: 'Klicke oder ziehe deinen Screenshot oder dein Video hierher',
    screenshotAlt: 'Geladener Screenshot',
    effectPreviewAlt: 'Vorschau des Szeneneffekts'
  },
  dialogs: {
    newSession: {
      title: 'Neue Sitzung starten?',
      body: 'Dadurch wird die gesamte aktuelle Arbeit gelöscht, einschließlich geladener Bilder und Chats. Das kann nicht rückgängig gemacht werden.',
      confirm: 'Alles zurücksetzen'
    },
    unsaved: {
      title: 'Ungespeicherte Änderungen',
      bodyOpenProject: 'Deine aktuelle Arbeit enthält ungespeicherte Änderungen. Möchtest du sie speichern, bevor du „{name}“ öffnest?',
      bodyOpenAnother: 'Deine aktuelle Arbeit enthält ungespeicherte Änderungen. Möchtest du sie speichern, bevor du ein anderes Projekt öffnest?',
      bodyNewSession: 'Deine aktuelle Arbeit enthält ungespeicherte Änderungen. Möchtest du sie speichern, bevor du eine neue Sitzung startest?',
      dontSave: 'Nicht speichern'
    }
  },
  settings: {
    title: 'Einstellungen',
    subtitle: 'Passe das Aussehen des Editors an; weitere Optionen folgen hier.',
    reopenTutorial: 'Tutorial erneut öffnen',
    workflow: {
      title: 'Arbeitsablauf',
      body: 'Lerne den Editor ganz einfach mit geführter Hilfe und Tastenkürzeln, die nicht im Weg sind.',
      viewShortcuts: 'Tastenkürzel anzeigen',
      showNavigator: 'Navigator-Vorschau anzeigen'
    },
    language: {
      body: 'Wähle die Sprache für die gesamte Website. Deine Wahl wird in diesem Browser gespeichert.'
    },
    guides: {
      title: 'Intelligente Hilfslinien',
      body: 'Steuere das Einrasten im Photoshop-Stil, Ausrichtungshilfen und Abstandshilfen beim Verschieben von Ebenen.',
      enable: 'Intelligente Hilfslinien und Einrasten aktivieren',
      strength: 'Einrast-Stärke: {px} px',
      hint: 'Deaktiviere die Hilfslinien hier, wenn du frei verschieben möchtest.'
    },
    sharing: {
      title: 'Teilen',
      body: 'Lege fest, ob der Editor nach einem Export oder Upload vorschlägt, die App zu teilen.',
      enable: 'Nach Export oder Upload das Teilen vorschlagen',
      hint: 'Du kannst das hier jederzeit wieder aktivieren.'
    },
    themes: {
      presetsTitle: 'Vorgefertigte Designs',
      presetsBody: 'Wechsle den gesamten Editor zwischen den mitgelieferten Stilen.',
      descriptions: {
        default: 'Der gewohnte Screenshot-Magician-Look, jetzt mit dunkler Variante.',
        steel: 'Kühle Blaugrautöne mit klarer Studio-Anmutung.',
        ember: 'Warme, redaktionelle Töne mit orangefarbenen Akzenten.',
        aurora: 'Kräftige Neonakzente für eine Kontrollraum-Atmosphäre.',
        dracula: 'Düsterer, violett geprägter Kontrast nach Vorbild der Dracula-Palette.',
        solarized: 'Ausgewogene klassische Töne nach Vorbild von Solarized hell und dunkel.',
        nord: 'Gedämpfte arktische Farben mit ruhigem, technischem Charakter.'
      },
      customTitle: 'Eigene Designs',
      customBody: 'Erstelle deinen eigenen Stil, speichere ihn lokal und teile ihn mit anderen.',
      name: 'Name des Designs',
      colors: {
        background: 'Hintergrund',
        surface: 'Fläche',
        surfaceVariant: 'Fläche (Variante)',
        primary: 'Primär',
        secondary: 'Sekundär'
      },
      useActive: 'Aktives Design übernehmen',
      saveCustom: 'Eigenes Design speichern',
      savedTitle: 'Gespeicherte eigene Designs',
      savedOn: 'Gespeichert am {date}',
      noneSaved: 'Noch keine eigenen Designs gespeichert.',
      shareTitle: 'Designs teilen',
      shareBody: 'Exportiere dein aktuelles Design als JSON oder importiere ein Design von jemand anderem.',
      exportTitle: 'Aktuelles Design exportieren',
      generateJson: 'Design-JSON erzeugen',
      importTitle: 'Geteiltes Design importieren',
      importPlaceholder: 'Geteiltes Design-JSON hier einfügen',
      import: 'Design importieren'
    },
    hosting: {
      title: 'Bild-Hosting',
      body: 'Lade den aktuellen Screenshot in dein ImgBB-Konto hoch und kopiere dann den Direktlink, um ihn im Forum zu teilen.',
      getKeyFrom: 'Deinen ImgBB-API-Schlüssel bekommst du hier:',
      steps: 'Öffne die Seite, melde dich bei Bedarf an, kopiere deinen API-Schlüssel und füge ihn hier ein.',
      apiKey: 'ImgBB-API-Schlüssel',
      keyNote:
        'Dieser Schlüssel bleibt im lokalen Speicher des Browsers auf diesem Gerät. Uploads in ein Imgur-Konto würden einen serverseitigen OAuth-Schritt erfordern, daher nutzt diese erste Version nur ImgBB.',
      openApiPage: 'ImgBB-API-Seite öffnen',
      uploadCurrent: 'Aktuellen Screenshot hochladen',
      copyLast: 'Letzten Link kopieren',
      lastLink: 'Zuletzt hochgeladener Direktlink',
      lastLinkPlaceholder: 'Lade einen Screenshot hoch, um dieses Feld zu füllen'
    },
    other: {
      title: 'Weitere Einstellungen',
      body: 'Weitere Standardwerte und Barrierefreiheitsoptionen folgen hier, während das Tool wächst.'
    }
  },
  project: {
    saveTitle: 'Projekt speichern',
    createTitle: 'Projekt erstellen',
    name: 'Projektname',
    storageNote:
      'Projekte werden lokal in diesem Browser auf diesem Gerät gespeichert, einschließlich des aktuellen Bildes und aller Chat-Ebenen.',
    saveAsNew: 'Als neues speichern',
    listTitle: 'Projekte',
    importFile: '.ssmag importieren',
    newSave: 'Als neues Projekt speichern',
    current: 'Aktuelles Projekt:',
    importExportNote:
      'Importiere exportierte .ssmag-Dateien in diesen Browser oder exportiere ein gespeichertes Projekt, um es auf ein anderes Gerät zu übertragen.',
    loading: 'Projekte werden geladen...',
    updatedAt: 'Aktualisiert: {date}',
    exportFile: 'Als .ssmag-Datei exportieren',
    none: 'Noch keine gespeicherten Projekte. Speichere den aktuellen Stand des Editors, um eines anzulegen.',
    deleteTitle: 'Projekt löschen?',
    deleteBody: '{name} wird dauerhaft aus dem lokalen Speicher des Browsers entfernt.',
    thisProject: 'Dieses Projekt',
    deleteNote: 'Das kann nicht rückgängig gemacht werden, es sei denn, du hast das Projekt bereits als .ssmag-Datei exportiert.',
    importedName: 'Importiertes Projekt',
    defaultName: 'Projekt {n}',
    status: {
      saving: 'Wird lokal automatisch gespeichert...',
      saved: 'Automatisch in diesem Browser gespeichert',
      error: 'Automatisches Speichern fehlgeschlagen. Nutze „Projekt speichern“, um es erneut zu versuchen.',
      unsavedAutosave: 'Ungespeicherte Änderungen. Das automatische Speichern aktualisiert dieses Projekt in Kürze.',
      unsaved: 'Ungespeicherte Änderungen.',
      savedLocal: 'Lokal in diesem Browser gespeichert',
      notSaved: 'Nutze „Projekt speichern“, um diese Arbeit zu behalten'
    }
  },
  effects: {
    title: 'Bildeffekte',
    subtitle: 'Lass dieses Fenster offen, während du die Leinwand anpasst.',
    activeCount: '{n} aktiv',
    clearAll: 'Alle entfernen',
    intro:
      'Lege Textur- und Finish-Ebenen über den Screenshot, um die gewünschte Stimmung zu erzeugen. Das Basisbild ist immer betroffen; jede Bildüberlagerung kann über ihre eigenen Ebenen-Einstellungen ein- oder ausgeschlossen werden.',
    reroll: 'Neues Texturmuster erzeugen',
    presets: {
      'film-grain': {
        name: 'Filmkorn',
        description: 'Fügt feines monochromes Korn für einen rauen, filmischen Look hinzu.'
      },
      inverse: {
        name: 'Invertieren',
        description: 'Kehrt die Farben des Screenshots um: Dunkle Töne werden hell und umgekehrt.'
      },
      darken: {
        name: 'Abdunkeln',
        description: 'Legt einen dunklen, rauchigen Schleier über das Bild, ohne alle Lichter zu verschlucken.'
      },
      'dust-scratches': {
        name: 'Staub & Kratzer',
        description: 'Fügt Staubkörner und feine Kratzer für einen Look wie bei einem alten Foto hinzu.'
      },
      vignette: {
        name: 'Vignette',
        description: 'Dunkelt die Ränder ab, um den Blick zur Mitte zu lenken.'
      },
      scanlines: {
        name: 'Scanlines',
        description: 'Fügt dezente horizontale Linien für einen TV-Übertragungs-Look hinzu.'
      },
      vhs: {
        name: 'VHS',
        description: 'Fügt Tracking-Rauschen, Farbverschiebung, Scanlines und Bandschmutz für einen Kassetten-Look hinzu.'
      },
      cctv: {
        name: 'Überwachungskamera',
        description:
          'Verwandelt das Bild in kontrastreiches Überwachungs-Schwarzweiß mit Scanlines, Rauschen und einstellbarer Linsenwölbung.',
        amountLabel: 'Linsenwölbung'
      }
    }
  },
  colors: {
    title: 'Auswahl einfärben',
    body: 'Gib dem ausgewählten Text im Chat-Editor eine manuelle Farbe.',
    defaultSwatches: 'Standardfarben',
    customSwatches: 'Eigene Farben',
    noCustom: 'Noch keine eigenen Farben.',
    customColor: 'Eigene Farbe',
    saveSwatch: 'Farbe speichern',
    removeOverride: 'Manuelle Farbe entfernen',
    customSwatch: 'Eigene Farbe',
    defaultSwatch: 'Standardfarbe',
    usage: {
      standardText: 'Normaler Chattext',
      infoBody: 'Text von Info- und Warnmeldungen',
      blackBars: 'Schwarze Balken und dunkle Akzente',
      radio: 'Funknachrichten',
      cellphone: 'Handytext',
      carChat: 'Chat im Auto',
      governmentChat: 'Regierungschat / g)',
      speech: 'Normales Sprechen und Rufen',
      roleplayAction: 'Rollenspiel-Aktionen',
      whispers: 'Flüstern',
      money: 'Geld erhalten / bezahlt',
      paymentMarkers: 'Zahlungs- und Telefon-Markierungen',
      success: 'Erfolgsmeldungen',
      lowChat: 'Leiser Chat',
      exclamationMarkers: '[!]-Markierungen',
      infoMarkers: '[INFO]- und [ALERT]-Markierungen',
      gymMarkers: '[GYM]-Markierungen',
      advertisements: 'Werbung',
      privateMessages: 'Privatnachrichten (PM)',
      ooc: 'Out-of-Character-Chat (OOC)',
      megaphone: 'Megafon',
      microphone: 'Mikrofon',
      intercom: 'Gegensprechanlage',
      ckText: 'CK-Text (Charaktertod)',
      ckMarker: 'CK-Markierung (Charaktertod)'
    }
  },
  share: {
    headlineUpload: 'Dein Bildlink wurde kopiert. Möchtest du auch die App teilen?',
    headlineExport: 'Export abgeschlossen. Möchtest du auch die App teilen?',
    bodyUpload: 'Wenn dir dieser Upload Zeit gespart hat, empfiehl Screenshot Magician allen, die sich noch mit Photoshop abmühen.',
    bodyExport: 'Wenn dir dieser Export Zeit gespart hat, empfiehl Screenshot Magician allen, die sich noch mit Photoshop abmühen.',
    snippetShort: 'Screenshot Magician hat mir bei meinen GTA-World-Screenshots jede Menge Zeit gespart: {url}',
    snippetForum: 'Erstellt mit Screenshot Magician.\nViel schneller als Photoshop für GTA-World-Screenshots.\n{url}',
    snippetCasual:
      'Ich nutze Screenshot Magician für meine GTA-World-Screenshots, und für so etwas ist es viel schneller als Photoshop: {url}',
    chooseMessage: 'Wähle eine Nachricht zum Teilen',
    styles: {
      short: 'Kurz',
      casual: 'Locker',
      forum: 'Forum'
    },
    messageLabel: 'Nachricht zum Teilen',
    linkNote: 'Der Link führt zu Screenshot Magician, damit deine Freunde es sofort ausprobieren können.',
    copyAppLink: 'App-Link kopieren',
    copyMessage: 'Nachricht kopieren'
  },
  review: {
    title: 'Screenshot Magician scheint dir zu helfen',
    subtitle: 'Wenn es dir Zeit gespart hat, hilft eine kurze Bewertung anderen Spielern zu sehen, dass es sich lohnt.',
    exports: 'Exporte',
    projectSaves: 'gespeicherte Projekte',
    sessions: 'Sitzungen',
    noPressure: 'Kein Druck. Wenn es gerade nicht passt, warten wir eine ganze Weile, bevor wir wieder fragen.',
    dontAskAgain: 'Nicht mehr nach einer Bewertung fragen',
    later: 'Vielleicht später',
    open: 'Bewertungsseite öffnen'
  },
  video: {
    frames: '{n} Bild | {n} Bilder',
    window: 'Fenster {start} s - {end} s ({zoom}x)',
    reanchor: 'Videosteuerung neu andocken',
    moveControlsTop: 'Steuerung nach oben verschieben',
    moveControlsBottom: 'Steuerung nach unten verschieben',
    exportGif: 'Ausgewählten Bereich als GIF exportieren',
    exportWebp: 'Ausgewählten Bereich als animiertes WebP exportieren',
    expand: 'Videosteuerung ausklappen',
    collapse: 'Videosteuerung einklappen',
    panEarlier: 'Nach vorne scrollen',
    panLater: 'Nach hinten scrollen',
    zoomIn: 'Vergrößern',
    zoomOut: 'Verkleinern',
    focusSelection: 'Auf Auswahl fokussieren',
    showFull: 'Ganzes Video anzeigen',
    playPreview: 'Vorschau der Auswahl abspielen',
    pausePreview: 'Vorschau der Auswahl pausieren',
    fps: 'FPS',
    colors: 'Farben',
    gifMode: 'GIF-Modus',
    gifModes: {
      stable: 'Stabil',
      detailed: 'Detailliert',
      crisp: 'Scharf'
    }
  },
  notices: {
    chooseMedia: 'Wähle eine Bild- oder Videodatei.',
    overlayAddFailed: '„{name}“ konnte nicht als Bildüberlagerung hinzugefügt werden.',
    chatFileFailed: '„{name}“ konnte nicht als Chatdatei gelesen werden.',
    projectNotFound: 'Das Projekt für den Export wurde nicht gefunden.',
    projectExported: '„{name}“ wurde als .ssmag-Datei exportiert.',
    projectExportFailed: 'Das Projekt kann gerade nicht exportiert werden.',
    unsupportedProject: 'Nicht unterstütztes Projektdateiformat.',
    projectImported: '„{name}“ wurde erfolgreich importiert.',
    addMediaFirst: 'Füge vor dem Export ein Bild oder Video hinzu.',
    videoLoopFailed: 'Der ausgewählte Videobereich konnte nicht wiederholt werden.',
    videoLoadFailed: 'Der Browser konnte dieses Video nicht laden. Versuche MP4/H.264 oder WebM.',
    videoFrameFailed: 'Die Vorschau dieses Videobildes ist fehlgeschlagen.',
    videoPlayFailed: 'Der ausgewählte Videobereich konnte nicht abgespielt werden.',
    importVideoForGif: 'Importiere ein Video, bevor du ein GIF exportierst.',
    importVideoForWebp: 'Importiere ein Video, bevor du ein animiertes WebP exportierst.',
    videoStillLoading: 'Das Video wird noch geladen. Versuche es gleich noch einmal.',
    gifExported: 'GIF erfolgreich exportiert.',
    gifExportFailed: 'Das GIF kann gerade nicht exportiert werden.',
    webpUnsupported: 'Dieser Browser kann kein WebP aus der Leinwand erzeugen.',
    webpExported: 'Animiertes WebP erfolgreich exportiert.',
    webpExportFailed: 'Das animierte WebP kann gerade nicht exportiert werden.',
    reviewTabBlocked: 'Dein Browser hat den Bewertungs-Tab blockiert. Öffne die Startseite, wenn du eine Bewertung abgeben möchtest.',
    appLinkCopied: 'App-Link in die Zwischenablage kopiert.',
    appLinkCopyFailed: 'Der App-Link kann gerade nicht kopiert werden.',
    shareMessageCopied: 'Nachricht in die Zwischenablage kopiert.',
    shareMessageCopyFailed: 'Die Nachricht kann gerade nicht kopiert werden.',
    nativeShareUnavailable: 'Natives Teilen ist in diesem Browser nicht verfügbar.',
    shareSheetFailed: 'Das Teilen-Menü kann gerade nicht geöffnet werden.',
    screenshotExported: 'Screenshot erfolgreich exportiert.',
    screenshotExportFailed: 'Der Screenshot kann gerade nicht exportiert werden.',
    uploadFirst: 'Lade zuerst ein Bild hoch, um seinen Direktlink zu kopieren.',
    directLinkCopied: 'Direktlink zum Bild in die Zwischenablage kopiert.',
    directLinkCopyFailed: 'Der Link zum hochgeladenen Bild konnte nicht kopiert werden.',
    imgbbKeyMissing: 'Trage vor dem Hochladen deinen ImgBB-API-Schlüssel in den Einstellungen ein.',
    imgbbUploaded: 'Auf ImgBB hochgeladen und Direktlink kopiert.',
    imgbbUploadFailed: 'Der Screenshot kann gerade nicht auf ImgBB hochgeladen werden.',
    imgbbRejected: 'ImgBB hat die Upload-Anfrage abgelehnt.',
    imgbbKeyRejected: 'ImgBB hat den API-Schlüssel abgelehnt.',
    imgbbUnavailable: 'ImgBB ist gerade nicht erreichbar.',
    imgbbNotAccepted: 'Der Bild-Host hat den Upload nicht angenommen.',
    clipboardUnavailable: 'Der Zugriff auf die Zwischenablage ist in diesem Browser nicht verfügbar.',
    demoLoaded: 'Ein Demo-Projekt für das Tutorial wurde geladen.',
    chatMoveOn: 'Chat-Verschieben ist aktiv. Ziehe den Chat oder verschiebe ihn mit den Pfeiltasten.',
    demoCensored: 'Ein schwarzer Balken wurde auf den Demo-Satz angewendet.',
    demoPolished: 'Eine Vignette wurde hinzugefügt und die Demo-Bildüberlagerung ausgewählt.',
    demoReady: 'Das Demo-Projekt ist fertig. Speichere oder exportiere es, wann immer du willst.',
    projectsLoadFailed: 'Deine gespeicherten Projekte können gerade nicht geladen werden.',
    projectOpenFailed: 'Das Projekt kann gerade nicht geöffnet werden.',
    autosaveFailed: 'Automatisches Speichern fehlgeschlagen. Versuche, das Projekt erneut zu speichern.',
    projectSaveFailed: 'Das Projekt kann gerade nicht gespeichert werden.',
    projectDeleteFailed: 'Das Projekt kann gerade nicht gelöscht werden.',
    sessionSaveFailed: 'Die Sitzungswiederherstellung konnte in diesem Browser nicht aktualisiert werden.',
    sessionRestoreFailed: 'Deine vorherige Sitzung konnte in diesem Browser nicht wiederhergestellt werden.',
    sessionCorrupt: 'Eine gespeicherte Editor-Sitzung wurde gefunden, konnte aber nicht wiederhergestellt werden.',
    leaveUnsaved: 'Du hast ungespeicherte Arbeit, die verloren geht, wenn du diese Seite verlässt. Möchtest du wirklich fortfahren?'
  },
  chat: {
    chatLayers: 'Chat-Ebenen',
    newChat: 'Neuer Chat',
    lineCount: '{n} Zeile | {n} Zeilen',
    lineLabel: 'Zeile {line}',
    showLayer: 'Chat-Ebene einblenden',
    hideLayer: 'Chat-Ebene ausblenden',
    lockLayer: 'Chat-Ebene sperren',
    unlockLayer: 'Chat-Ebene entsperren',
    duplicateLayer: 'Chat-Ebene duplizieren',
    deleteLayer: 'Chat-Ebene löschen',
    emptyHint: 'Verarbeite ein Chatlog, um deine erste verschiebbare Chat-Ebene zu erstellen.',
    editSelected: 'Ausgewählten Chat bearbeiten',
    newDraft: 'Neuer Chat-Entwurf',
    selected: 'Ausgewählt',
    unparsed: 'Unverarbeitet',
    placeholderEdit: 'Bearbeite die ausgewählte Chat-Ebene und klicke auf Verarbeiten oder drücke Strg+Enter, um sie zu aktualisieren.',
    placeholderNew: 'Füge hier ein neues Chatlog ein und klicke auf Verarbeiten oder drücke Strg+Enter, um es als neue Ebene hinzuzufügen.',
    censorMap: 'Aktive Zensur-Übersicht',
    censorMapAria: 'Aktive zensierte Bereiche im ausgewählten Chat',
    censoredSelections: 'Zensierte Stellen',
    censoredSelectionsHint: 'Prüfe, was verborgen ist, und entferne Einträge direkt aus dieser Liste.',
    noCensoring: 'Dieser Chat ist noch nicht zensiert. Markiere oben Text, um eine Zensur hinzuzufügen.',
    jumpToCensor: 'Zu diesem zensierten Text springen',
    removeCensor: 'Diese Zensur entfernen',
    clear: 'Leeren',
    update: 'Aktualisieren',
    parse: 'Verarbeiten',
    defaultLayerName: 'Chatlog {n}',
    censorLabel: 'Zeile {line} · {type}'
  },
  tutorial: {
    stepOf: 'Schritt {step} / {total}',
    tried: 'Erledigt',
    tryIt: 'Ausprobieren',
    yourMove: 'Du bist dran',
    goToStep: 'Zu Tutorial-Schritt {step} wechseln',
    skip: 'Überspringen',
    back: 'Zurück',
    next: 'Weiter',
    finish: 'Fertig',
    demoProjectName: 'Tutorial-Demo',
    demoBadgeName: 'Demo-Abzeichen',
    demoChatName: 'Demo-Chatentwurf',
    steps: {
      demo: {
        title: 'Demo-Szene erstellen',
        description: 'Starte mit einem Demo-Projekt, damit du den Editor ausprobieren kannst, ohne deine echte Arbeit zu riskieren.',
        actionLabel: 'Demo-Projekt laden',
        completionHint: 'Ein Basis-Screenshot, ein Chat-Entwurf und eine Bildebene erscheinen im Editor.',
        task: 'Lade das Demo-Projekt und sieh dir dann die Leinwand und die Ebenen-Bereiche an.'
      },
      parse: {
        title: 'Chat-Ebene verarbeiten',
        description: 'Der Chat beginnt als reiner Text. Beim Verarbeiten wird er zu einer gestalteten Ebene, die du auf dem Screenshot verschieben kannst.',
        actionLabel: 'Demo-Chat verarbeiten',
        completionHint: 'Der Demo-Chat wird zu einer Ebene, und die GTA-World-Farben werden automatisch angewendet.',
        task: 'Nutze Verarbeiten oder Strg+Enter, um die Chat-Ebene zu erstellen.'
      },
      move: {
        title: 'Verschieben und skalieren',
        description:
          'Aktiviere das Chat-Verschieben über die hervorgehobene Schaltfläche in der Werkzeugleiste oder doppelklicke direkt auf den Chat in der Leinwand. Ziehe ihn dann, skaliere ihn mit dem Mausrad oder verschiebe ihn mit den Pfeiltasten.',
        actionLabel: 'Chat-Verschieben aktivieren',
        completionHint:
          'Die Schaltfläche zum Verschieben des Chats hat das Nachrichtensymbol mit Schloss. Ein Doppelklick auf den Chat ist der schnellste Weg, es direkt in der Leinwand zu aktivieren.',
        task: 'Aktiviere das Chat-Verschieben und schiebe die Ebene ein Stück an die gewünschte Stelle.'
      },
      censor: {
        title: 'Sensible Texte zensieren',
        description:
          'Markiere Text im Chat-Editor und verberge ihn dann mit den Zensur-Optionen als Balken, Unschärfe oder unsichtbaren Text.',
        actionLabel: 'Demo-Satz zensieren',
        completionHint: 'Ein schwarzer Balken wird auf einen Demo-Satz angewendet und erscheint in der Zensurliste.',
        task: 'Wende die Zensur auf den hervorgehobenen Demo-Satz an.'
      },
      polish: {
        title: 'Den letzten Schliff geben',
        description: 'Effekte und Bildebenen lassen den Screenshot fertig statt flach wirken.',
        actionLabel: 'Demo-Feinschliff hinzufügen',
        completionHint: 'Ein Vignetten-Effekt und eine Demo-Bildüberlagerung werden aktiviert, damit du die Ebenen-Einstellungen kennenlernst.',
        task: 'Sieh dir die Liste der Bildebenen und die Effektanzeige an.'
      },
      finish: {
        title: 'Demo abschließen',
        description:
          'Du hast jetzt eine komplette Demo-Komposition im Editor. Speichere sie als Projekt oder exportiere ein PNG, wenn du so weit bist.',
        actionLabel: 'Demo als fertig markieren',
        completionHint: 'Die Demo bleibt als ungespeichertes Projekt im Editor, damit du weiter experimentieren kannst.',
        task: 'Beende das Tutorial und bearbeite weiter, oder speichere bzw. exportiere die Demo.'
      }
    }
  },
  shortcuts: {
    title: 'Tastenkürzel',
    subtitle: 'Schneller bearbeiten, ohne deinen Arbeitsbereich zu verlassen.',
    footer: 'Pfeiltasten und Zoom mit +/- wirken auf den gerade aktiven Verschiebe-Modus.',
    groups: {
      project: 'Projekt',
      canvas: 'Leinwand',
      chat: 'Chat-Ebene',
      guides: 'Hilfslinien'
    },
    items: {
      openShortcuts: 'Tastenkürzel öffnen',
      saveProject: 'Projekt speichern',
      undo: 'Rückgängig',
      redo: 'Wiederholen',
      redoAlt: 'Wiederholen (alternativ)',
      nudgeImage: 'Aktive Bildebene ein Stück verschieben',
      largeNudgeImage: 'Aktive Bildebene weiter verschieben',
      zoomImage: 'Aktive Bildebene zoomen',
      updateChat: 'Ausgewählten Chat aktualisieren oder erstellen',
      nudgeChat: 'Aktive Chat-Ebene ein Stück verschieben',
      largeNudgeChat: 'Aktive Chat-Ebene weiter verschieben',
      zoomChat: 'Aktive Chat-Ebene zoomen',
      clearFormatting: 'Zensur oder Farbe von der Auswahl entfernen',
      snapGuides: 'An Ausrichtungshilfen von Leinwand und Ebenen einrasten',
      spacingGuides: 'Gleiche Abstände zwischen nahen Objekten anzeigen'
    },
    keyNames: {
      arrows: 'Pfeiltasten',
      delete: 'Entf',
      drag: 'Ziehen'
    }
  },
  home: {
    hero: {
      titleStart: 'Screenshot',
      titleAccent: 'Magician',
      lead: 'Verwandle deine Screenshots mit unserem leistungsstarken Editor in perfekte Kompositionen. Speziell für GTA World entwickelt.',
      tagline: 'Photoshop ersetzen. Zeit sparen. Bessere Ergebnisse erzielen.',
      getStarted: 'Loslegen',
      leaveReview: 'Bewertung abgeben',
      seeReviews: 'Bewertungen & Statistiken'
    },
    trust: {
      averageReview: 'Durchschnittliche Bewertung',
      new: 'Neu',
      communityReviews: 'Community-Bewertungen',
      beFirst: 'Sei der Erste',
      imagesExported: 'Exportierte Bilder'
    },
    featured: {
      title: 'Das sagen Nutzer',
      averageRating: 'Durchschnittlich {rating}/5',
      from: 'Ausgewählte Bewertung von {name}',
      readMore: 'Weitere Bewertungen lesen'
    },
    features: {
      title: 'Warum wechseln?',
      subtitle: 'Alles, was du brauchst, nichts, was du nicht brauchst',
      items: {
        saveHours: {
          title: 'Stunden sparen',
          description: 'Was in Photoshop Minuten dauert, dauert hier 30 Sekunden. Keine Ebenen, keine komplizierten Werkzeuge.'
        },
        chatStyling: {
          title: 'Sofort gestylter Chat',
          description: 'Automatische Erkennung und Formatierung der GTA-World-Chatfarben. Kein manuelles Farbwählen mehr.'
        },
        oneClick: {
          title: 'Aktionen mit einem Klick',
          description: 'Zensieren, platzieren und skalieren mit einfachen Klicks und Ziehen. Keine Masken, keine komplizierten Werkzeuge.'
        },
        quickExport: {
          title: 'Schneller Export',
          description: 'Exportiere perfekte Screenshots in Sekunden. Kein Speichern mehrerer Dateien, keine Formatumwandlung.'
        }
      }
    },
    reviews: {
      title: 'Community-Bewertungen',
      subtitle: 'Kurze Stimmen von Leuten, die Screenshot Magician für ihre Forum-Screenshots nutzen.',
      summary: '{rating}/5 aus {n} Bewertung | {rating}/5 aus {n} Bewertungen',
      beFirst: 'Gib als Erster eine Bewertung ab',
      loading: 'Bewertungen werden geladen...',
      starsAria: '{n} von 5 Sternen',
      empty: 'Noch keine Bewertungen. Schreib die erste und hilf neuen Nutzern, den Editor mit gutem Gefühl auszuprobieren.',
      unavailableTitle: 'Bewertungen nicht verfügbar',
      unavailableText: 'Zum Laden und Absenden von Bewertungen muss der Server laufen.',
      recently: 'Kürzlich'
    },
    reviewForm: {
      title: 'Kurze Bewertung abgeben',
      subtitle: 'Dein Beitrag wird geprüft, bevor er auf der Startseite erscheint.',
      username: 'Benutzername',
      rating: 'Bewertung',
      quoteLabel: 'Was hat dir an Screenshot Magician geholfen?',
      hint: 'Kurz, konkret und hilfreich. Freigegebene Bewertungen erscheinen auf der Startseite.',
      submit: 'Bewertung absenden',
      incomplete: 'Gib deinen Benutzernamen und eine kurze Bewertung ein, damit andere wissen, was dir geholfen hat.',
      submitted: 'Danke für deine Bewertung. Sie wurde zur Prüfung eingereicht.',
      failed: 'Deine Bewertung konnte gerade nicht gespeichert werden.'
    },
    stats: {
      title: 'Live-Statistiken der Community',
      subtitle: 'Echte Nutzungsdaten vom App-Server, automatisch aktualisiert.',
      updated: 'Aktualisiert um {time}',
      offlineTitle: 'Statistiken offline',
      offlineText: 'Für diese Zahlen muss der Server laufen.',
      cards: {
        uniqueUsers: { title: 'Eindeutige Nutzer (gesamt)', caption: 'Eindeutige Besucher, die die App erfasst hat' },
        imagesExported: { title: 'Exportierte Bilder', caption: 'Abgeschlossene PNG-Exporte aus dem Editor' },
        activeNow: { title: 'Gerade aktiv', caption: 'Aktive Besucher in den letzten zwei Minuten' },
        uniqueExporters: { title: 'Nutzer mit Export', caption: 'Besucher, die mindestens ein Bild exportiert haben' },
        totalVisits: { title: 'Besuche gesamt', caption: 'Jeder erfasste Sitzungsstart in der App' },
        avgExports: { title: 'Ø Exporte pro Nutzer', caption: 'Exportierte Bilder geteilt durch eindeutige Nutzer' }
      }
    },
    comparison: {
      title: 'Gesparte Zeit',
      subtitle: 'Bearbeitungen in Sekunden statt Minuten',
      action: 'Aktion',
      total: 'Gesamtzeit',
      minutesRange: '{min}-{max} Min.',
      seconds: '{n} Sek.',
      rows: {
        importPosition: 'Importieren & platzieren',
        formatChat: 'Chat formatieren',
        censor: 'Inhalte zensieren',
        export: 'Exportieren'
      }
    },
    support: {
      kicker: 'Freiwillige Unterstützung',
      title: 'Screenshot Magician ist und bleibt kostenlos.',
      body: 'Wenn dir der Editor Zeit spart und du beim Hosting oder bei der Wartung helfen möchtest, ist Ko-fi der einzige Link für finanzielle Beiträge. Das ist komplett freiwillig und wird nie erwartet.',
      button: 'Auf Ko-fi unterstützen'
    }
  },
  footer: {
    kofi: 'Freiwillige Unterstützung auf Ko-fi',
    terms: 'Nutzungsbedingungen',
    privacy: 'Datenschutz',
    changelog: 'Änderungsprotokoll',
    new: 'Neu',
    changelogEnglishOnly: 'Versionshinweise sind nur auf Englisch verfügbar.',
    changeTypes: {
      new: 'Neue Funktionen',
      improved: 'Verbesserungen',
      fixed: 'Fehlerbehebungen',
      removed: 'Entfernt',
      coming: 'Demnächst',
      known: 'Bekannte Probleme',
      other: 'Änderungen'
    }
  },
  legal: {
    lastUpdated: 'Zuletzt aktualisiert: {date}',
    translationNotice:
      'Diese Seite ist eine Übersetzung zur besseren Verständlichkeit. Bei Abweichungen gilt die englische Fassung.',
    viaGithub: 'Über GitHub:',
    viaTwitter: 'Über Twitter:',
    terms: {
      title: 'Nutzungsbedingungen',
      licenseIntro: 'Der Lizenztext unten ist im englischen Original wiedergegeben.',
      sections: {
        acceptance: {
          title: 'Annahme der Bedingungen',
          intro:
            'Durch den Zugriff auf und die Nutzung von Screenshot Magician erklärst du dich mit diesen Nutzungsbedingungen einverstanden. Wenn du nicht einverstanden bist, nutze unseren Dienst bitte nicht.'
        },
        description: {
          title: 'Beschreibung des Dienstes',
          intro:
            'Screenshot Magician ist ein webbasiertes Tool zum Bearbeiten und Verbessern von Screenshots mit Funktionen wie Chat-Überlagerung, Zensur, Bildbearbeitung, Projektspeicherung im Browser und öffentlichen, aggregierten Nutzungszählern. Der Dienst wird „wie besehen“ und „wie verfügbar“ ohne jegliche Gewährleistung bereitgestellt.'
        },
        responsibilities: {
          title: 'Pflichten der Nutzer',
          intro: 'Mit der Nutzung von Screenshot Magician verpflichtest du dich:',
          items: [
            'den Dienst im Einklang mit allen geltenden Gesetzen und Vorschriften zu nutzen',
            'nicht zu versuchen, Sicherheitsfunktionen zu umgehen, zu deaktivieren oder zu stören',
            'den Dienst nicht für illegale oder unbefugte Zwecke zu nutzen',
            'die Verantwortung für alle Inhalte zu übernehmen, die du mit dem Dienst verarbeitest'
          ]
        },
        ip: {
          title: 'Geistiges Eigentum',
          intro: 'Screenshot Magician ist Open-Source-Software unter der MIT-Lizenz. Das bedeutet:',
          items: [
            'Du darfst Kopien der Software frei verwenden, kopieren, ändern, zusammenführen, veröffentlichen, verbreiten, unterlizenzieren und/oder verkaufen',
            'Alle Kopien oder wesentlichen Teile der Software müssen den Urheberrechtshinweis und den Erlaubnishinweis enthalten',
            'Die Software wird „wie besehen“ ohne jegliche Gewährleistung bereitgestellt'
          ],
          outro:
            'Auch wenn der Quellcode von Screenshot Magician offen ist, gehören die Markenelemente und Warenzeichen SomniForge und sind durch das geltende Markenrecht geschützt.'
        },
        license: {
          title: 'MIT-Lizenz'
        },
        content: {
          title: 'Inhalte der Nutzer',
          intro:
            'Du behältst alle Rechte an den Inhalten, die du mit unserem Dienst verarbeitest. Wir speichern oder erfassen auf unserem Server keine Bilder, Chatlogs oder sonstigen Inhalte, die du verarbeitest. Die Bild- und Chatverarbeitung findet lokal in deinem Browser statt; wir können jedoch begrenzte pseudonyme Nutzungs- und Telemetriedaten erfassen, wie in unserer Datenschutzerklärung beschrieben.'
        },
        liability: {
          title: 'Haftungsbeschränkung',
          intro:
            'Screenshot Magician, SomniForge oder deren Betreiber haften in keinem Fall für Schäden, die aus der Nutzung oder der Unmöglichkeit der Nutzung des Dienstes entstehen. Dazu gehören unter anderem:',
          items: ['Datenverlust', 'Betriebsunterbrechung', 'Personenschäden', 'Sonstige Schäden']
        },
        modifications: {
          title: 'Änderungen am Dienst',
          intro:
            'Wir behalten uns das Recht vor, den Dienst jederzeit vorübergehend oder dauerhaft zu ändern oder einzustellen, mit oder ohne Vorankündigung. Wir haften weder dir noch Dritten gegenüber für Änderungen, Unterbrechungen oder die Einstellung des Dienstes.'
        },
        changes: {
          title: 'Änderungen der Bedingungen',
          intro:
            'Wir behalten uns das Recht vor, diese Nutzungsbedingungen jederzeit ohne Vorankündigung zu aktualisieren oder zu ändern. Wenn du den Dienst nach Änderungen weiter nutzt, akzeptierst du diese Änderungen.'
        },
        contact: {
          title: 'Kontakt',
          intro: 'Wenn du Fragen zu diesen Nutzungsbedingungen hast, kontaktiere uns:'
        }
      }
    },
    privacy: {
      title: 'Datenschutzerklärung',
      analyticsLinks:
        'Die Möglichkeit von Google, die von Google Analytics über deine Besuche auf dieser Website erfassten Informationen zu nutzen und weiterzugeben, wird durch die {terms} und die {policy} eingeschränkt. Du kannst verhindern, dass Google Analytics dich bei späteren Besuchen wiedererkennt, indem du Cookies in deinem Browser deaktivierst oder das {optout} installierst.',
      analyticsTerms: 'Nutzungsbedingungen von Google Analytics',
      googlePrivacy: 'Datenschutzerklärung von Google',
      optOut: 'Browser-Add-on zur Deaktivierung von Google Analytics',
      sections: {
        introduction: {
          title: 'Einleitung',
          intro:
            'Bei Screenshot Magician nehmen wir deine Privatsphäre ernst. Diese Datenschutzerklärung erklärt, wie wir deine Informationen erfassen, verwenden und schützen, wenn du unseren Dienst nutzt. Screenshot Magician ist Open-Source-Software unter der MIT-Lizenz, und unser Bekenntnis zum Datenschutz spiegelt sich in unserem öffentlich einsehbaren Quellcode wider.'
        },
        notCollected: {
          title: 'Informationen, die wir nicht erfassen',
          intro: 'Screenshot Magician ist mit Blick auf den Datenschutz entwickelt. Wir erfassen oder speichern nicht:',
          items: [
            'Deine Bilder oder Chatlogs',
            'Den Textinhalt der Chatlogs, die du importierst',
            'Direkt identifizierende personenbezogene Daten wie deinen echten Namen, deine E-Mail-Adresse oder Zugangsdaten über die App selbst',
            'Kopien deiner Projekte oder exportierten Screenshots auf unserem Statistikserver'
          ],
          outro:
            'In den folgenden Abschnitten findest du Details zur begrenzten Speicherung im Browser, zur Telemetrie des Dienstes und zu Analysediensten von Drittanbietern.'
        },
        storage: {
          title: 'Lokale Speicherung',
          intro: 'Wir nutzen den Speicher des Browsers (Local Storage, Session Storage, Cookies und IndexedDB), um:',
          items: [
            'deinen bevorzugten Figurennamen zu speichern',
            'den letzten Stand des Editors zu merken',
            'die Abmessungen der Leinwand zu speichern',
            'Projekte und Editor-Sitzungen lokal in deinem Browser zu behalten',
            'deine Einstellungen zu Tutorial, Optionen, Design, Sprache und Oberfläche zu merken',
            'pseudonyme Besucher- und Sitzungskennungen für die Live-Nutzungsstatistiken zu speichern'
          ],
          outro:
            'Die meisten dieser Daten bleiben ausschließlich in deinem Browser. Die Besucher- und Sitzungskennungen für die Live-Statistiken werden zusätzlich an unseren Server gesendet, um Besuche, aktive Sitzungen und Exporte zu zählen, ohne den Inhalt deiner Bilder oder Chats zu speichern.'
        },
        testimonials: {
          title: 'Öffentliche Bewertungen',
          intro:
            'Wenn du über die Website eine Bewertung abgibst, können die eingegebenen Informationen auf unserem Server gespeichert und öffentlich auf der Startseite angezeigt werden. Dazu kann gehören:',
          items: [
            'Der von dir angegebene Benutzername',
            'Deine Sternebewertung und dein Bewertungstext',
            'Eine pseudonyme Besucherkennung, um wiederholte Einsendungen zu begrenzen'
          ],
          outro:
            'Sende nur Informationen, die öffentlich sein dürfen. Bewertungen sind als öffentliches Feedback zum Projekt gedacht.'
        },
        imageProcessing: {
          title: 'Bildverarbeitung',
          intro:
            'Die gesamte Bildverarbeitung findet lokal in deinem Browser statt. Deine Bilder und Chatlogs werden nie auf einen Server hochgeladen und bleiben vollständig auf deinem Gerät.'
        },
        telemetry: {
          title: 'Telemetrie des Dienstes und Live-Nutzungsstatistiken',
          intro:
            'Wir betreiben einen schlanken serverseitigen Dienst, der begrenzte, pseudonyme Nutzungsinformationen erfasst, um die Live-Statistiken der Community bereitzustellen und die Nutzung des Produkts zu verstehen. Diese Telemetrie kann Folgendes umfassen:',
          items: [
            'Pseudonyme Besucher- und Sitzungskennungen, die dein Browser erzeugt',
            'Sitzungsstarts und Zeitstempel der letzten Aktivität zur Schätzung aktiver Nutzer',
            'Informationen zum Seitenpfad, z. B. ob die Aktivität auf der Startseite oder im Editor stattfand',
            'Die Anzahl abgeschlossener Bildexporte',
            'Aggregierte Summen wie eindeutige Besucher, Besuche, Nutzer mit Export und Exporte'
          ],
          outro:
            'Diese Telemetrie dient der Betriebsüberwachung und den öffentlichen aggregierten Zählern. Sie wird nicht genutzt, um deine Bilddateien, Chatlogs oder exportierten Screenshots hochzuladen oder einzusehen.'
        },
        analytics: {
          title: 'Analyse',
          intro:
            'Um zu verstehen, wie unser Dienst genutzt wird, und um das Nutzererlebnis zu verbessern, verwenden wir Google Analytics. Google Analytics erfasst Informationen wie:',
          items: [
            'Wie oft Nutzer die Website besuchen',
            'Welche Seiten sie dabei aufrufen',
            'Welche anderen Websites sie vor unserer Website besucht haben',
            'Den ungefähren geografischen Standort',
            'Browser- und Geräteinformationen'
          ],
          outro:
            'Google Analytics erfasst nur die IP-Adresse, die dir am Tag deines Besuchs zugewiesen ist, nicht deinen Namen oder andere identifizierende Informationen. Wir verknüpfen die über Google Analytics erfassten Informationen nicht mit personenbezogenen Daten. Google Analytics setzt zwar ein dauerhaftes Cookie in deinem Browser, um dich beim nächsten Besuch als eindeutigen Nutzer zu erkennen, doch dieses Cookie kann nur von Google verwendet werden.'
        },
        thirdParty: {
          title: 'Dienste von Drittanbietern',
          intro:
            'Abgesehen vom oben beschriebenen Google Analytics kann unsere Website Links zu Websites oder Diensten Dritter enthalten. Für die Datenschutzpraktiken und Inhalte dieser externen Websites sind wir nicht verantwortlich.'
        },
        children: {
          title: 'Datenschutz von Kindern',
          intro:
            'Unser Dienst richtet sich nicht an Kinder unter 13 Jahren. Wir erfassen oder speichern wissentlich keine personenbezogenen Daten von Kindern unter 13 Jahren.'
        },
        changes: {
          title: 'Änderungen dieser Erklärung',
          intro:
            'Wir können diese Datenschutzerklärung von Zeit zu Zeit aktualisieren. Über Änderungen informieren wir, indem wir die neue Datenschutzerklärung auf dieser Seite veröffentlichen und das Datum „Zuletzt aktualisiert“ anpassen.'
        },
        contact: {
          title: 'Kontakt',
          intro: 'Wenn du Fragen zu dieser Datenschutzerklärung hast, kontaktiere uns:'
        }
      }
    }
  }
};

export default de;
