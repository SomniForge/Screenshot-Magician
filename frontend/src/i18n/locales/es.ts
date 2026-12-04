// Spanish (Español). Machine-assisted translation, pending review by native speakers.
// Keep keys in sync with en.ts — TypeScript reports anything missing or misspelled.
import type { Messages } from './en';

const es: Messages = {
  common: {
    cancel: 'Cancelar',
    close: 'Cerrar',
    save: 'Guardar',
    create: 'Crear',
    delete: 'Eliminar',
    apply: 'Aplicar',
    open: 'Abrir',
    share: 'Compartir',
    light: 'Claro',
    dark: 'Oscuro',
    opacity: 'Opacidad',
    amount: 'Cantidad',
    enable: 'Activar',
    enabled: 'Activado',
    more: 'Más',
    dontShowAgain: 'No volver a mostrar',
    appName: 'Screenshot Magician'
  },
  language: {
    label: 'Idioma',
    choose: 'Elegir idioma',
    machineNote: 'Las traducciones son nuevas. ¿Ves algún error? Avísanos.'
  },
  nav: {
    home: 'Inicio',
    editor: 'Screenshot Magician',
    sourceCode: 'Código fuente'
  },
  layers: {
    project: 'Proyecto',
    unsavedSession: 'Sesión sin guardar',
    navigator: 'Navegador',
    navigatorHint: 'Haz clic en cualquier parte de la vista previa para centrar la captura.',
    navigatorPreviewAlt: 'Vista previa del navegador',
    imageLayers: 'Capas de imagen',
    addImage: 'Añadir imagen',
    baseScreenshot: 'Captura base',
    primaryCanvasImage: 'Imagen principal del lienzo',
    noScreenshotYet: 'Aún no hay ninguna captura cargada',
    layerMeta: 'Capa {index} de {total} · {opacity}% de opacidad',
    effectsOn: 'Efectos activados',
    effectsOff: 'Efectos desactivados',
    masked: 'Con máscara',
    hidden: 'Oculta',
    locked: 'Bloqueada',
    moveUp: 'Subir esta capa en la pila',
    moveDown: 'Bajar esta capa en la pila',
    effectsEnabledTip: 'Los efectos están activados para esta capa',
    effectsDisabledTip: 'Los efectos están desactivados para esta capa',
    show: 'Mostrar esta capa',
    hide: 'Ocultar esta capa',
    unlock: 'Desbloquear esta capa para editarla',
    lock: 'Bloquear esta capa para evitar cambios',
    duplicate: 'Duplicar esta capa',
    delete: 'Eliminar esta capa',
    emptyHint:
      'Añade PNG, JPG, WEBP o cualquier imagen compatible con el navegador para colocar objetos, calcomanías o recortes sobre la captura.',
    selectedLayer: 'Capa de imagen seleccionada',
    selectedLayerHint:
      'Arrastra, cambia el tamaño con la rueda del ratón o usa las flechas y +/- mientras el arrastre de imagen está activado.',
    resetLayer: 'Restablecer capa',
    maskModeHint:
      'Mover mantiene activos el arrastre y el zoom. Borrar y Restaurar pintan una máscara de capa no destructiva.',
    toolMove: 'Mover',
    toolErase: 'Borrar',
    toolRestore: 'Restaurar',
    brushSize: 'Tamaño del pincel',
    brushSizeHint: 'La rueda del ratón sobre la capa seleccionada ajusta el tamaño del pincel.',
    softness: 'Suavidad',
    softnessHint: 'Los bordes más suaves se funden mejor con la capa de abajo.',
    strength: 'Intensidad',
    clearMask: 'Borrar máscara',
    defaultLayerName: 'Imagen {n}'
  },
  toolbar: {
    newSession: 'Nueva sesión',
    importChatlog: 'Importar chatlog',
    addImageOverlay: 'Añadir imagen superpuesta',
    openProjects: 'Abrir proyectos',
    undo: 'Deshacer (Ctrl+Z)',
    redo: 'Rehacer (Ctrl+Y)',
    saveProject: 'Guardar proyecto (Ctrl+S)',
    keyboardShortcuts: 'Atajos de teclado (?)',
    settings: 'Ajustes',
    showTutorial: 'Ver tutorial',
    character: 'Personaje',
    characterName: 'Nombre del personaje',
    canvas: 'Lienzo',
    width: 'Ancho',
    height: 'Alto',
    lineWidth: 'Ancho de línea',
    imageDrag: 'Activar arrastre/zoom de imagen (flechas, +/-)',
    resetImageView: 'Restablecer vista de la imagen',
    chatDrag: 'Activar arrastre/zoom del chat (flechas, +/-)',
    blackBars: 'Alternar barras negras',
    effects: 'Efectos',
    censor: 'Censurar',
    colorSelection: 'Color de la selección',
    saveImage: 'Guardar imagen',
    saveFrame: 'Guardar fotograma actual',
    exportFormat: 'Formato de imagen',
    formatPngHint: 'Sin pérdida, archivos más grandes',
    formatJpegHint: 'Archivos más pequeños, ideal para subir al foro',
    exportGif: 'Exportar GIF',
    uploadImgbb: 'Subir a ImgBB'
  },
  censor: {
    invisible: 'Invisible',
    invisibleHint: 'Oculta por completo el texto seleccionado',
    blackBar: 'Barra negra',
    blackBarHint: 'Cubre la selección con una barra negra sólida',
    blur: 'Desenfoque',
    blurHint: 'Desenfoca el texto seleccionado manteniendo su espacio',
    remove: 'Quitar censura',
    removeHint: 'Elimina la censura del texto seleccionado',
    none: 'Ninguna',
    whitespaceSelection: '(Selección de espacios en blanco)'
  },
  canvas: {
    dropHint: 'Haz clic o arrastra y suelta aquí tu captura o vídeo',
    screenshotAlt: 'Captura cargada',
    effectPreviewAlt: 'Vista previa del efecto de escena'
  },
  dialogs: {
    newSession: {
      title: '¿Empezar una nueva sesión?',
      body: 'Se borrará todo el trabajo actual, incluidas las imágenes y los chats cargados. Esta acción no se puede deshacer.',
      confirm: 'Restablecer todo'
    },
    unsaved: {
      title: 'Cambios sin guardar',
      bodyOpenProject: 'Tu trabajo actual tiene cambios sin guardar. ¿Quieres guardarlos antes de abrir «{name}»?',
      bodyOpenAnother: 'Tu trabajo actual tiene cambios sin guardar. ¿Quieres guardarlos antes de abrir otro proyecto?',
      bodyNewSession: 'Tu trabajo actual tiene cambios sin guardar. ¿Quieres guardarlos antes de empezar una nueva sesión?',
      dontSave: 'No guardar'
    }
  },
  settings: {
    title: 'Ajustes',
    subtitle: 'Configura el aspecto del editor; aquí irán apareciendo más preferencias.',
    reopenTutorial: 'Volver a abrir el tutorial',
    workflow: {
      title: 'Flujo de trabajo',
      body: 'Aprende a usar el editor fácilmente con ayuda guiada y atajos que no estorban.',
      viewShortcuts: 'Ver atajos de teclado',
      showNavigator: 'Mostrar vista previa del navegador'
    },
    language: {
      body: 'Elige el idioma de todo el sitio. Tu elección se recuerda en este navegador.'
    },
    guides: {
      title: 'Guías inteligentes',
      body: 'Controla el ajuste magnético al estilo Photoshop, las guías de alineación y las guías de espaciado al arrastrar capas.',
      enable: 'Activar guías inteligentes y ajuste magnético',
      strength: 'Fuerza del ajuste: {px} px',
      hint: 'Desactiva aquí las guías inteligentes cuando quieras mover libremente.'
    },
    sharing: {
      title: 'Compartir',
      body: 'Decide si el editor te sugiere compartir la app después de exportar o subir una imagen.',
      enable: 'Sugerir compartir después de exportar o subir',
      hint: 'Puedes volver a activarlo aquí cuando quieras.'
    },
    themes: {
      presetsTitle: 'Temas predefinidos',
      presetsBody: 'Cambia todo el editor entre los estilos incluidos.',
      descriptions: {
        default: 'El aspecto clásico de Screenshot Magician, ahora con versión oscura.',
        steel: 'Tonos gris azulado fríos con un aire de estudio limpio.',
        ember: 'Tonos cálidos editoriales con detalles naranjas.',
        aurora: 'Acentos neón intensos para un ambiente de sala de control.',
        dracula: 'Contraste sombrío con predominio del morado, inspirado en la paleta Dracula.',
        solarized: 'Tonos clásicos equilibrados inspirados en Solarized claro y oscuro.',
        nord: 'Colores árticos apagados con un aire tranquilo y técnico.'
      },
      customTitle: 'Temas personalizados',
      customBody: 'Crea tu propio estilo, guárdalo en local y compártelo con otros usuarios.',
      name: 'Nombre del tema',
      colors: {
        background: 'Fondo',
        surface: 'Superficie',
        surfaceVariant: 'Superficie secundaria',
        primary: 'Principal',
        secondary: 'Secundario'
      },
      useActive: 'Usar el tema activo',
      saveCustom: 'Guardar tema personalizado',
      savedTitle: 'Temas personalizados guardados',
      savedOn: 'Guardado el {date}',
      noneSaved: 'Aún no has guardado temas personalizados.',
      shareTitle: 'Compartir temas',
      shareBody: 'Exporta tu tema actual a JSON o importa uno creado por otra persona.',
      exportTitle: 'Exportar tema actual',
      generateJson: 'Generar JSON del tema',
      importTitle: 'Importar tema compartido',
      importPlaceholder: 'Pega aquí el JSON del tema compartido',
      import: 'Importar tema'
    },
    hosting: {
      title: 'Alojamiento de imágenes',
      body: 'Sube la captura actual a tu cuenta de ImgBB y copia el enlace directo para compartirla en el foro.',
      getKeyFrom: 'Consigue tu clave de API de ImgBB en',
      steps: 'Abre esa página, inicia sesión si hace falta, copia tu clave de API y pégala aquí.',
      apiKey: 'Clave de API de ImgBB',
      keyNote:
        'Esta clave se guarda en el almacenamiento local del navegador en este equipo. Subir a una cuenta de Imgur requeriría un paso OAuth en el servidor, así que esta primera versión solo usa ImgBB.',
      openApiPage: 'Abrir la página de la API de ImgBB',
      uploadCurrent: 'Subir la captura actual',
      copyLast: 'Copiar último enlace',
      lastLink: 'Último enlace directo subido',
      lastLinkPlaceholder: 'Sube una captura para rellenar este campo'
    },
    other: {
      title: 'Otros ajustes',
      body: 'Aquí irán más valores predeterminados y opciones de accesibilidad a medida que crezca la herramienta.'
    }
  },
  project: {
    saveTitle: 'Guardar proyecto',
    createTitle: 'Crear proyecto',
    name: 'Nombre del proyecto',
    storageNote:
      'Los proyectos se guardan localmente en este navegador y en este equipo, incluida la imagen actual y todas las capas de chat.',
    saveAsNew: 'Guardar como nuevo',
    listTitle: 'Proyectos',
    importFile: 'Importar .ssmag',
    newSave: 'Guardar como proyecto nuevo',
    current: 'Proyecto actual:',
    importExportNote:
      'Importa archivos .ssmag exportados a este navegador o exporta cualquier proyecto guardado para llevarlo a otro equipo.',
    loading: 'Cargando proyectos...',
    updatedAt: 'Actualizado: {date}',
    exportFile: 'Exportar como archivo .ssmag',
    none: 'Aún no hay proyectos guardados. Guarda el estado actual del editor para crear uno.',
    deleteTitle: '¿Eliminar proyecto?',
    deleteBody: 'Se eliminará {name} del almacenamiento local del navegador de forma permanente.',
    thisProject: 'este proyecto',
    deleteNote: 'Esta acción no se puede deshacer, salvo que hayas exportado antes el proyecto a un archivo .ssmag.',
    importedName: 'Proyecto importado',
    defaultName: 'Proyecto {n}',
    status: {
      saving: 'Guardando automáticamente en local...',
      saved: 'Guardado automáticamente en este navegador',
      error: 'Falló el guardado automático. Usa Guardar proyecto para volver a intentarlo.',
      unsavedAutosave: 'Tienes cambios sin guardar. El guardado automático actualizará este proyecto en breve.',
      unsaved: 'Tienes cambios sin guardar.',
      savedLocal: 'Guardado en local en este navegador',
      notSaved: 'Usa Guardar proyecto para conservar este trabajo'
    }
  },
  effects: {
    title: 'Efectos de imagen',
    subtitle: 'Deja este panel abierto mientras ajustas el lienzo.',
    activeCount: '{n} activos',
    clearAll: 'Quitar todos',
    intro:
      'Apila capas de textura y acabado sobre la captura para darle el ambiente final. La imagen base siempre se ve afectada, y cada imagen superpuesta puede incluirse o no desde sus propios controles de capa.',
    reroll: 'Generar un nuevo patrón de textura',
    presets: {
      'film-grain': {
        name: 'Grano de película',
        description: 'Añade un grano monocromo fino para un acabado crudo y cinematográfico.'
      },
      inverse: {
        name: 'Invertir',
        description: 'Invierte los colores de la captura: los tonos oscuros pasan a claros y viceversa.'
      },
      darken: {
        name: 'Oscurecer',
        description: 'Aplica un velo oscuro y ahumado sin apagar todas las luces.'
      },
      'dust-scratches': {
        name: 'Polvo y rayas',
        description: 'Añade motas y rayas finas para un aspecto de foto antigua.'
      },
      vignette: {
        name: 'Viñeta',
        description: 'Oscurece los bordes para llevar la atención al centro.'
      },
      scanlines: {
        name: 'Líneas de escaneo',
        description: 'Añade líneas horizontales sutiles para un efecto de emisión de TV.'
      },
      vhs: {
        name: 'VHS',
        description: 'Añade ruido de tracking, desplazamiento de color, líneas de escaneo y suciedad de cinta para un look de casete.'
      },
      cctv: {
        name: 'CCTV',
        description:
          'Convierte la imagen en un monocromo de vigilancia de alto contraste con líneas de escaneo, ruido y curvatura de lente ajustable.',
        amountLabel: 'Curvatura de lente'
      }
    }
  },
  colors: {
    title: 'Color de la selección',
    body: 'Aplica un color manual al texto seleccionado en el editor de chat.',
    defaultSwatches: 'Muestras predeterminadas',
    customSwatches: 'Muestras personalizadas',
    noCustom: 'Aún no hay muestras personalizadas.',
    customColor: 'Color personalizado',
    saveSwatch: 'Guardar muestra',
    removeOverride: 'Quitar color manual',
    customSwatch: 'Muestra personalizada',
    defaultSwatch: 'Muestra predeterminada',
    usage: {
      standardText: 'Texto de chat normal',
      infoBody: 'Texto de mensajes de info y alerta',
      blackBars: 'Barras negras y acentos oscuros',
      radio: 'Mensajes de radio',
      cellphone: 'Texto del móvil',
      carChat: 'Chat del coche',
      governmentChat: 'Chat del gobierno / g)',
      speech: 'Habla normal y gritos',
      roleplayAction: 'Líneas de acción de rol',
      whispers: 'Susurros',
      money: 'Dinero recibido / pagado',
      paymentMarkers: 'Marcadores de pago y teléfono',
      success: 'Mensajes de éxito',
      lowChat: 'Chat en voz baja',
      exclamationMarkers: 'Marcadores [!]',
      infoMarkers: 'Marcadores [INFO] y [ALERT]',
      gymMarkers: 'Marcadores [GYM]',
      advertisements: 'Anuncios',
      privateMessages: 'Mensajes privados (PM)',
      ooc: 'Chat fuera de personaje (OOC)',
      megaphone: 'Megáfono',
      microphone: 'Micrófono',
      intercom: 'Intercomunicador',
      ckText: 'Texto de CK (muerte del personaje)',
      ckMarker: 'Marcador de CK (muerte del personaje)'
    }
  },
  share: {
    headlineUpload: 'Se copió el enlace de tu imagen. ¿Quieres compartir también la app?',
    headlineExport: 'Exportación completa. ¿Quieres compartir también la app?',
    bodyUpload: 'Si esta subida te ahorró tiempo, recomienda Screenshot Magician a quien siga peleándose con Photoshop.',
    bodyExport: 'Si esta exportación te ahorró tiempo, recomienda Screenshot Magician a quien siga peleándose con Photoshop.',
    snippetShort: 'Screenshot Magician me ahorró un montón de tiempo con mis capturas de GTA World: {url}',
    snippetForum: 'Hecho con Screenshot Magician.\nMucho más rápido que Photoshop para capturas de GTA World.\n{url}',
    snippetCasual:
      'Estoy usando Screenshot Magician para mis capturas de GTA World y es mucho más rápido que Photoshop para este tipo de trabajo: {url}',
    chooseMessage: 'Elige un mensaje para compartir',
    styles: {
      short: 'Corto',
      casual: 'Informal',
      forum: 'Foro'
    },
    messageLabel: 'Mensaje para compartir',
    linkNote: 'El enlace lleva a Screenshot Magician para que tus amigos puedan probarlo al instante.',
    copyAppLink: 'Copiar enlace de la app',
    copyMessage: 'Copiar mensaje'
  },
  review: {
    title: 'Parece que Screenshot Magician te resulta útil',
    subtitle: 'Si te ha ahorrado tiempo, una reseña rápida ayuda a otros jugadores a saber que vale la pena.',
    exports: 'exportaciones',
    projectSaves: 'proyectos guardados',
    sessions: 'sesiones',
    noPressure: 'Sin presión. Si ahora no es buen momento, esperaremos un buen rato antes de volver a preguntar.',
    dontAskAgain: 'No volver a pedirme una reseña',
    later: 'Quizás más tarde',
    open: 'Abrir página de reseñas'
  },
  video: {
    frames: '{n} fotograma | {n} fotogramas',
    window: 'Ventana {start}s - {end}s ({zoom}x)',
    reanchor: 'Volver a anclar los controles de vídeo',
    moveControlsTop: 'Mover los controles arriba',
    moveControlsBottom: 'Mover los controles abajo',
    exportGif: 'Exportar el rango seleccionado como GIF',
    exportWebp: 'Exportar el rango seleccionado como WebP animado',
    expand: 'Expandir controles de vídeo',
    collapse: 'Contraer controles de vídeo',
    panEarlier: 'Desplazar hacia atrás',
    panLater: 'Desplazar hacia delante',
    zoomIn: 'Acercar',
    zoomOut: 'Alejar',
    focusSelection: 'Centrar en la selección',
    showFull: 'Mostrar el vídeo completo',
    playPreview: 'Reproducir vista previa de la selección',
    pausePreview: 'Pausar vista previa de la selección',
    fps: 'FPS',
    colors: 'Colores',
    gifMode: 'Modo GIF',
    gifModes: {
      stable: 'Estable',
      detailed: 'Detallado',
      crisp: 'Nítido'
    }
  },
  notices: {
    chooseMedia: 'Elige un archivo de imagen o vídeo.',
    overlayAddFailed: 'No se pudo añadir «{name}» como imagen superpuesta.',
    chatFileFailed: 'No se pudo leer «{name}» como archivo de chat.',
    projectNotFound: 'No se encontró ese proyecto para exportarlo.',
    projectExported: 'Se exportó «{name}» a un archivo .ssmag.',
    projectExportFailed: 'No se puede exportar ese proyecto ahora mismo.',
    unsupportedProject: 'Formato de archivo de proyecto no compatible.',
    projectImported: 'Se importó «{name}» correctamente.',
    addMediaFirst: 'Añade una imagen o un vídeo antes de exportar.',
    videoLoopFailed: 'No se pudo repetir el rango de vídeo seleccionado.',
    videoLoadFailed: 'El navegador no pudo cargar este vídeo. Prueba con MP4/H.264 o WebM.',
    videoFrameFailed: 'No se pudo previsualizar ese fotograma.',
    videoPlayFailed: 'No se pudo reproducir el rango de vídeo seleccionado.',
    importVideoForGif: 'Importa un vídeo antes de exportar un GIF.',
    importVideoForWebp: 'Importa un vídeo antes de exportar un WebP animado.',
    videoStillLoading: 'El vídeo aún se está cargando. Inténtalo de nuevo en un momento.',
    gifExported: 'GIF exportado correctamente.',
    gifExportFailed: 'No se puede exportar el GIF ahora mismo.',
    webpUnsupported: 'Este navegador no puede codificar WebP desde el lienzo.',
    webpExported: 'WebP animado exportado correctamente.',
    webpExportFailed: 'No se puede exportar el WebP animado ahora mismo.',
    reviewTabBlocked: 'Tu navegador bloqueó la pestaña de reseñas. Abre la página de inicio cuando quieras dejar una reseña.',
    appLinkCopied: 'Enlace de la app copiado al portapapeles.',
    appLinkCopyFailed: 'No se puede copiar el enlace de la app ahora mismo.',
    shareMessageCopied: 'Mensaje para compartir copiado al portapapeles.',
    shareMessageCopyFailed: 'No se puede copiar el mensaje ahora mismo.',
    nativeShareUnavailable: 'Este navegador no permite compartir de forma nativa.',
    shareSheetFailed: 'No se puede abrir el menú de compartir ahora mismo.',
    screenshotExported: 'Captura exportada correctamente.',
    screenshotExportFailed: 'No se puede exportar la captura ahora mismo.',
    uploadFirst: 'Sube primero una imagen para copiar su enlace directo.',
    directLinkCopied: 'Enlace directo de la imagen copiado al portapapeles.',
    directLinkCopyFailed: 'No se pudo copiar el enlace de la imagen subida.',
    imgbbKeyMissing: 'Añade tu clave de API de ImgBB en Ajustes antes de subir.',
    imgbbUploaded: 'Subida a ImgBB completada y enlace directo copiado.',
    imgbbUploadFailed: 'No se puede subir la captura a ImgBB ahora mismo.',
    imgbbRejected: 'ImgBB rechazó la solicitud de subida.',
    imgbbKeyRejected: 'ImgBB rechazó la clave de API.',
    imgbbUnavailable: 'ImgBB no está disponible ahora mismo.',
    imgbbNotAccepted: 'El servicio de alojamiento no aceptó la subida.',
    clipboardUnavailable: 'El acceso al portapapeles no está disponible en este navegador.',
    projectsLoadFailed: 'No se pueden cargar tus proyectos guardados ahora mismo.',
    projectOpenFailed: 'No se puede abrir ese proyecto ahora mismo.',
    autosaveFailed: 'Falló el guardado automático. Intenta guardar el proyecto de nuevo.',
    projectSaveFailed: 'No se puede guardar este proyecto ahora mismo.',
    projectDeleteFailed: 'No se puede eliminar ese proyecto ahora mismo.',
    sessionSaveFailed: 'No se pudo actualizar la recuperación de la sesión en este navegador.',
    sessionRestoreFailed: 'No pudimos restaurar tu sesión anterior en este navegador.',
    sessionCorrupt: 'Se encontró una sesión guardada del editor, pero no se pudo restaurar.',
    leaveUnsaved: 'Tienes trabajo sin guardar que se perderá si sales de esta página. ¿Seguro que quieres continuar?'
  },
  chat: {
    chatLayers: 'Capas de chat',
    newChat: 'Nuevo chat',
    lineCount: '{n} línea | {n} líneas',
    lineLabel: 'Línea {line}',
    showLayer: 'Mostrar esta capa de chat',
    hideLayer: 'Ocultar esta capa de chat',
    lockLayer: 'Bloquear esta capa de chat',
    unlockLayer: 'Desbloquear esta capa de chat',
    duplicateLayer: 'Duplicar esta capa de chat',
    deleteLayer: 'Eliminar esta capa de chat',
    emptyHint: 'Procesa un chatlog para crear tu primera capa de chat movible.',
    editSelected: 'Editar chat seleccionado',
    newDraft: 'Nuevo borrador de chat',
    selected: 'Seleccionado',
    unparsed: 'Sin procesar',
    placeholderEdit: 'Edita la capa de chat seleccionada y pulsa Procesar o Ctrl+Enter para actualizarla.',
    placeholderNew: 'Pega aquí un nuevo chatlog y pulsa Procesar o Ctrl+Enter para añadirlo como capa nueva.',
    censorMap: 'Mapa de censura activo',
    censorMapAria: 'Zonas censuradas activas en el chat seleccionado',
    censoredSelections: 'Selecciones censuradas',
    censoredSelectionsHint: 'Revisa lo que está oculto y quita cualquier elemento directamente desde esta lista.',
    noCensoring: 'Todavía no hay censura en este chat. Selecciona texto arriba para añadirla.',
    jumpToCensor: 'Ir a este texto censurado',
    removeCensor: 'Quitar esta censura',
    clear: 'Vaciar',
    update: 'Actualizar',
    parse: 'Procesar',
    defaultLayerName: 'Chatlog {n}',
    censorLabel: 'Línea {line} · {type}'
  },
  tutorial: {
    stepOf: 'Paso {step} de {total}',
    done: 'Hecho',
    skipStep: 'Omitir paso',
    back: 'Atrás',
    next: 'Siguiente',
    end: 'Terminar tutorial',
    finish: 'Empezar a editar',
    chooseFile: 'Elegir un archivo',
    steps: {
      screenshot: {
        title: 'Añade tu captura',
        body: 'Vamos a crear tu primera captura. Tu lienzo mide {width} × {height} píxeles. Arrastra una captura de GTA World hasta él o elige un archivo.'
      },
      frame: {
        title: 'Encuadra la imagen',
        body: 'Arrastra la imagen para colocarla y usa la rueda para ampliarla hasta llenar el lienzo.'
      },
      character: {
        title: 'Escribe el nombre de tu personaje',
        body: 'El editor lo usa para poner en blanco tus propias líneas de teléfono, como en el juego.'
      },
      paste: {
        title: 'Pega tu registro de chat',
        body: 'Abre tus registros de chat en el UCP de GTA World, copia las líneas que quieras y pégalas aquí.'
      },
      parse: {
        title: 'Añade el chat a tu captura',
        body: 'Pulsa este botón. Cada línea toma el color que tiene en el juego.'
      },
      move: {
        title: 'Coloca el chat',
        body: 'Arrastra el chat a donde quieras y usa la rueda para cambiar su tamaño.'
      },
      censor: {
        title: 'Oculta texto privado',
        body: 'Selecciona cualquier texto de tu registro de chat y elige {censor} en la barra de herramientas.'
      },
      save: {
        title: 'Guarda tu captura',
        body: 'Pulsa este botón para descargarla. La flecha de al lado cambia entre PNG y JPEG.'
      },
      finish: {
        title: 'Tu primera captura está lista',
        body: 'Ahora prueba a añadir efectos o más imágenes, o guárdala como proyecto para seguir más tarde. Puedes repetir este tutorial desde el botón de ayuda.'
      }
    }
  },
  shortcuts: {
    title: 'Atajos de teclado',
    subtitle: 'Edita más rápido, sin salir de donde ya estás trabajando.',
    footer: 'Mover con las flechas y hacer zoom con +/- afecta al modo de arrastre que esté activo.',
    groups: {
      project: 'Proyecto',
      canvas: 'Lienzo',
      chat: 'Capa de chat',
      guides: 'Guías'
    },
    items: {
      openShortcuts: 'Abrir atajos de teclado',
      saveProject: 'Guardar proyecto',
      undo: 'Deshacer',
      redo: 'Rehacer',
      redoAlt: 'Rehacer (alternativo)',
      nudgeImage: 'Mover poco a poco la capa de imagen activa',
      largeNudgeImage: 'Mover más la capa de imagen activa',
      zoomImage: 'Zoom de la capa de imagen activa',
      updateChat: 'Actualizar o crear el chat seleccionado',
      nudgeChat: 'Mover poco a poco la capa de chat activa',
      largeNudgeChat: 'Mover más la capa de chat activa',
      zoomChat: 'Zoom de la capa de chat activa',
      clearFormatting: 'Quitar la censura o el color de la selección',
      snapGuides: 'Ajustar a las guías de alineación del lienzo y las capas',
      spacingGuides: 'Mostrar guías de espaciado igual entre objetos cercanos'
    },
    keyNames: {
      arrows: 'Flechas',
      delete: 'Supr',
      drag: 'Arrastrar'
    }
  },
  home: {
    hero: {
      lead: 'Pega tu registro de chat en una captura de GTA World y cada línea toma el color que tiene en el juego. Gratis y directamente en tu navegador.',
      openEditor: 'Abrir el editor',
      chatLog: 'Tu registro de chat',
      result: 'Tu captura'
    },
    figures: {
      imagesExported: 'Imágenes exportadas',
      visitors: 'Visitantes'
    },
    features: {
      title: 'Qué puedes hacer',
      items: {
        chatColors: {
          title: 'Colores de chat automáticos',
          description: 'Diálogos, acciones, llamadas, mensajes privados y pagos se reconocen y colorean por ti.'
        },
        censor: {
          title: 'Censura cualquier texto',
          description: 'Selecciona una frase y ocúltala con una barra negra, un desenfoque o texto invisible.'
        },
        layers: {
          title: 'Imágenes y chat en capas',
          description: 'Añade más imágenes y varios bloques de chat, y mueve, escala o bloquea cada uno.'
        },
        export: {
          title: 'Lista para publicar',
          description: 'Guarda en PNG o JPEG, o súbela a tu cuenta de ImgBB y comparte el enlace.'
        }
      }
    },
    reviews: {
      title: 'Reseñas',
      leave: 'Dejar una reseña',
      loading: 'Cargando reseñas...',
      empty: 'Todavía no hay reseñas. Deja la primera y ayuda a los nuevos usuarios a animarse a probar el editor.',
      unavailableTitle: 'Reseñas no disponibles'
    },
    reviewForm: {
      title: 'Deja una reseña rápida',
      subtitle: 'Tu nota pasa a una cola de aprobación antes de aparecer en la página de inicio.',
      username: 'Nombre de usuario',
      quoteLabel: '¿Qué te resultó útil de Screenshot Magician?',
      submit: 'Enviar reseña',
      incomplete: 'Añade tu nombre de usuario y una reseña breve para que otros sepan qué te ayudó.',
      submitted: 'Gracias por tu reseña. Se ha enviado para su aprobación.',
      failed: 'No pudimos guardar tu reseña ahora mismo.'
    },
    support: {
      title: 'Screenshot Magician es y seguirá siendo gratuito.',
      body: 'Si el editor te ahorra tiempo y quieres ayudar con el alojamiento o el mantenimiento, Ko-fi es el único enlace para contribuir económicamente. Es totalmente opcional y nunca se espera.',
      button: 'Apoyar en Ko-fi'
    }
  },
  footer: {
    online: '{n} en línea',
    kofi: 'Apoyo opcional en Ko-fi',
    terms: 'Términos',
    privacy: 'Privacidad',
    changelog: 'Novedades',
    new: 'Nuevo',
    changelogEnglishOnly: 'Las notas de la versión solo están disponibles en inglés.',
    changeTypes: {
      new: 'Nuevas funciones',
      improved: 'Mejoras',
      fixed: 'Correcciones',
      removed: 'Eliminado',
      coming: 'Próximamente',
      known: 'Problemas conocidos',
      other: 'Cambios'
    }
  },
  legal: {
    lastUpdated: 'Última actualización: {date}',
    translationNotice:
      'Esta página es una traducción ofrecida por comodidad. Si difiere de la versión en inglés, prevalece la versión en inglés.',
    viaGithub: 'En GitHub:',
    viaTwitter: 'En Twitter:',
    terms: {
      title: 'Términos de uso',
      licenseIntro: 'El texto de la licencia se reproduce a continuación en su inglés original.',
      sections: {
        acceptance: {
          title: 'Aceptación de los términos',
          intro:
            'Al acceder y usar Screenshot Magician, aceptas quedar vinculado por estos Términos de uso. Si no estás de acuerdo con ellos, no uses nuestro servicio.'
        },
        description: {
          title: 'Descripción del servicio',
          intro:
            'Screenshot Magician es una herramienta web que permite editar y mejorar capturas de pantalla con funciones como superposición de chat, censura, manipulación de imágenes, guardado de proyectos en el navegador y contadores públicos de uso agregado. El servicio se ofrece «tal cual» y «según disponibilidad», sin garantías de ningún tipo.'
        },
        responsibilities: {
          title: 'Responsabilidades del usuario',
          intro: 'Al usar Screenshot Magician, te comprometes a:',
          items: [
            'Usar el servicio cumpliendo todas las leyes y normativas aplicables',
            'No intentar eludir, desactivar ni interferir con las funciones de seguridad',
            'No usar el servicio para ningún fin ilegal o no autorizado',
            'Responsabilizarte de todo el contenido que proceses con el servicio'
          ]
        },
        ip: {
          title: 'Propiedad intelectual',
          intro: 'Screenshot Magician es software de código abierto publicado bajo la Licencia MIT. Esto significa que:',
          items: [
            'Eres libre de usar, copiar, modificar, fusionar, publicar, distribuir, sublicenciar y/o vender copias del software',
            'Todas las copias o partes sustanciales del software deben incluir el aviso de copyright y el aviso de permiso',
            'El software se ofrece «tal cual», sin garantía de ningún tipo'
          ],
          outro:
            'Aunque el código fuente de Screenshot Magician es abierto, sus elementos de marca y marcas registradas pertenecen a SomniForge y están protegidos por las leyes de marcas aplicables.'
        },
        license: {
          title: 'Licencia MIT'
        },
        content: {
          title: 'Contenido del usuario',
          intro:
            'Conservas todos los derechos sobre el contenido que proceses con nuestro servicio. No almacenamos ni recopilamos en nuestro servidor ninguna imagen, chatlog u otro contenido que proceses. El procesamiento de imágenes y chats ocurre localmente en tu navegador, aunque podemos recopilar datos limitados de uso y telemetría seudónimos, como se describe en nuestra Política de privacidad.'
        },
        liability: {
          title: 'Limitación de responsabilidad',
          intro:
            'En ningún caso Screenshot Magician, SomniForge o sus operadores serán responsables de daños derivados del uso o de la imposibilidad de usar el servicio. Esto incluye, entre otros:',
          items: ['Pérdida de datos', 'Interrupción de actividades', 'Lesiones personales', 'Cualquier otro daño']
        },
        modifications: {
          title: 'Modificaciones del servicio',
          intro:
            'Nos reservamos el derecho de modificar o interrumpir el servicio, temporal o permanentemente, con o sin aviso. No seremos responsables ante ti ni ante terceros por ninguna modificación, suspensión o interrupción del servicio.'
        },
        changes: {
          title: 'Cambios en los términos',
          intro:
            'Nos reservamos el derecho de actualizar o modificar estos Términos de uso en cualquier momento sin previo aviso. Si sigues usando el servicio después de cualquier cambio, aceptas dichos cambios.'
        },
        contact: {
          title: 'Información de contacto',
          intro: 'Si tienes alguna pregunta sobre estos Términos de uso, contáctanos:'
        }
      }
    },
    privacy: {
      title: 'Política de privacidad',
      analyticsLinks:
        'La capacidad de Google para usar y compartir la información que Google Analytics recopila sobre tus visitas a este sitio está limitada por los {terms} y la {policy}. Puedes impedir que Google Analytics te reconozca en futuras visitas desactivando las cookies en tu navegador o instalando el {optout}.',
      analyticsTerms: 'Términos de uso de Google Analytics',
      googlePrivacy: 'Política de privacidad de Google',
      optOut: 'complemento de inhabilitación de Google Analytics para navegadores',
      sections: {
        introduction: {
          title: 'Introducción',
          intro:
            'En Screenshot Magician nos tomamos en serio tu privacidad. Esta Política de privacidad explica cómo recopilamos, usamos y protegemos tu información cuando usas nuestro servicio. Screenshot Magician es software de código abierto publicado bajo la Licencia MIT, y nuestro compromiso con la privacidad se refleja en nuestro código fuente, que cualquiera puede revisar.'
        },
        notCollected: {
          title: 'Información que no recopilamos',
          intro: 'Screenshot Magician está diseñado pensando en la privacidad. No recopilamos ni almacenamos:',
          items: [
            'Tus imágenes ni tus chatlogs',
            'El contenido de texto de los chatlogs que importas',
            'Datos de identificación personal directos, como tu nombre real, correo electrónico o credenciales de cuenta, a través de la propia app',
            'Copias de tus proyectos o capturas exportadas en nuestro servidor de estadísticas'
          ],
          outro:
            'Consulta las secciones siguientes para conocer los detalles sobre el almacenamiento limitado en el navegador, la telemetría del servicio y las analíticas de terceros.'
        },
        storage: {
          title: 'Almacenamiento local',
          intro: 'Usamos el almacenamiento del navegador (almacenamiento local, de sesión, cookies e IndexedDB) para:',
          items: [
            'Guardar tu nombre de personaje preferido',
            'Recordar el último estado del editor',
            'Guardar las dimensiones del lienzo',
            'Conservar localmente en tu navegador los proyectos y las sesiones del editor',
            'Recordar tus preferencias de tutorial, ajustes, tema, idioma e interfaz',
            'Guardar identificadores seudónimos de visitante y de sesión usados para las estadísticas de uso en directo'
          ],
          outro:
            'La mayoría de estos datos se quedan solo en tu navegador. Los identificadores de visitante y de sesión de las estadísticas en directo también se envían a nuestro servidor para contar visitas, sesiones activas y exportaciones, sin almacenar el contenido de tus imágenes ni de tus chats.'
        },
        testimonials: {
          title: 'Reseñas públicas',
          intro:
            'Si decides enviar una reseña a través del sitio web, la información que introduzcas puede almacenarse en nuestro servidor y mostrarse públicamente en la página de inicio. Esto puede incluir:',
          items: [
            'El nombre de usuario que indiques',
            'Tu reseña escrita',
            'Un identificador de visitante seudónimo usado para limitar envíos repetidos'
          ],
          outro:
            'Envía solo información que no te importe hacer pública. Las reseñas están pensadas como valoraciones públicas del proyecto.'
        },
        imageProcessing: {
          title: 'Procesamiento de imágenes',
          intro:
            'Todo el procesamiento de imágenes ocurre localmente en tu navegador. Tus imágenes y chatlogs nunca se suben a ningún servidor y permanecen por completo en tu dispositivo.'
        },
        telemetry: {
          title: 'Telemetría del servicio y estadísticas de uso en directo',
          intro:
            'Mantenemos un servicio ligero en el servidor que registra información de uso limitada y seudónima para alimentar las estadísticas de la comunidad en directo y entender cómo se usa el producto. Esta telemetría puede incluir:',
          items: [
            'Identificadores seudónimos de visitante y de sesión generados por tu navegador',
            'Inicios de sesión y marcas de tiempo de actividad reciente usados para estimar los usuarios activos',
            'Información de la ruta de la página, por ejemplo si la actividad ocurrió en la página de inicio o en el editor',
            'Recuentos de exportaciones de imágenes completadas',
            'Totales agregados como visitantes únicos, visitas, usuarios que exportan y exportaciones'
          ],
          outro:
            'Esta telemetría se usa para fines operativos y para los contadores agregados públicos. No se usa para subir ni examinar tus imágenes, chatlogs o capturas exportadas.'
        },
        analytics: {
          title: 'Analíticas',
          intro:
            'Para entender cómo se usa nuestro servicio y mejorar la experiencia de usuario, utilizamos Google Analytics. Google Analytics recopila información como:',
          items: [
            'Con qué frecuencia los usuarios visitan el sitio',
            'Qué páginas visitan cuando lo hacen',
            'Qué otros sitios usaron antes de llegar al nuestro',
            'Ubicación geográfica aproximada',
            'Información del navegador y del dispositivo'
          ],
          outro:
            'Google Analytics solo recopila la dirección IP que tienes asignada el día de tu visita, no tu nombre ni otros datos identificativos. No combinamos la información recopilada mediante Google Analytics con información de identificación personal. Aunque Google Analytics coloca una cookie permanente en tu navegador para reconocerte como usuario único en tu próxima visita, nadie salvo Google puede usar esa cookie.'
        },
        thirdParty: {
          title: 'Servicios de terceros',
          intro:
            'Aparte de Google Analytics, descrito arriba, nuestro sitio web puede contener enlaces a sitios o servicios de terceros. No somos responsables de las prácticas de privacidad ni del contenido de esos sitios externos.'
        },
        children: {
          title: 'Privacidad de los menores',
          intro:
            'Nuestro servicio no está dirigido a menores de 13 años. No recopilamos ni almacenamos a sabiendas información personal de menores de 13 años.'
        },
        changes: {
          title: 'Cambios en esta política',
          intro:
            'Podemos actualizar esta Política de privacidad de vez en cuando. Te informaremos de cualquier cambio publicando la nueva Política de privacidad en esta página y actualizando la fecha de «Última actualización».'
        },
        contact: {
          title: 'Contacto',
          intro: 'Si tienes alguna pregunta sobre esta Política de privacidad, contáctanos:'
        }
      }
    }
  }
};

export default es;
