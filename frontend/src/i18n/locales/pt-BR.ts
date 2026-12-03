// Brazilian Portuguese (Português do Brasil). Machine-assisted translation, pending review by native speakers.
// Keep keys in sync with en.ts — TypeScript reports anything missing or misspelled.
import type { Messages } from './en';

const ptBR: Messages = {
  common: {
    cancel: 'Cancelar',
    close: 'Fechar',
    save: 'Salvar',
    create: 'Criar',
    delete: 'Excluir',
    apply: 'Aplicar',
    open: 'Abrir',
    share: 'Compartilhar',
    light: 'Claro',
    dark: 'Escuro',
    opacity: 'Opacidade',
    amount: 'Intensidade',
    enable: 'Ativar',
    enabled: 'Ativado',
    more: 'Mais',
    dontShowAgain: 'Não mostrar novamente',
    appName: 'Screenshot Magician'
  },
  language: {
    label: 'Idioma',
    choose: 'Escolher idioma',
    machineNote: 'As traduções são novas. Viu algum erro? Avise a gente.'
  },
  nav: {
    home: 'Início',
    editor: 'Screenshot Magician',
    sourceCode: 'Código-fonte'
  },
  layers: {
    project: 'Projeto',
    unsavedSession: 'Sessão não salva',
    navigator: 'Navegador',
    navigatorHint: 'Clique em qualquer ponto da prévia para centralizar a captura.',
    navigatorPreviewAlt: 'Prévia do navegador',
    imageLayers: 'Camadas de imagem',
    addImage: 'Adicionar imagem',
    baseScreenshot: 'Captura base',
    primaryCanvasImage: 'Imagem principal da tela',
    noScreenshotYet: 'Nenhuma captura carregada ainda',
    layerMeta: 'Camada {index} de {total} · {opacity}% de opacidade',
    effectsOn: 'Efeitos ligados',
    effectsOff: 'Efeitos desligados',
    masked: 'Com máscara',
    hidden: 'Oculta',
    locked: 'Bloqueada',
    moveUp: 'Subir esta camada na pilha',
    moveDown: 'Descer esta camada na pilha',
    effectsEnabledTip: 'Os efeitos estão ativados para esta camada',
    effectsDisabledTip: 'Os efeitos estão desativados para esta camada',
    show: 'Mostrar esta camada',
    hide: 'Ocultar esta camada',
    unlock: 'Desbloquear esta camada para edição',
    lock: 'Bloquear esta camada para evitar alterações',
    duplicate: 'Duplicar esta camada',
    delete: 'Excluir esta camada',
    emptyHint:
      'Adicione PNG, JPG, WEBP ou qualquer imagem compatível com o navegador para colocar objetos, adesivos ou recortes sobre a captura.',
    selectedLayer: 'Camada de imagem selecionada',
    selectedLayerHint:
      'Arraste, redimensione com a roda do mouse ou use as setas e +/- enquanto o arraste de imagem estiver ativado.',
    resetLayer: 'Redefinir camada',
    maskModeHint:
      'Mover mantém o arrastar e o zoom ativos. Apagar e Restaurar pintam uma máscara de camada não destrutiva.',
    toolMove: 'Mover',
    toolErase: 'Apagar',
    toolRestore: 'Restaurar',
    brushSize: 'Tamanho do pincel',
    brushSizeHint: 'A roda do mouse sobre a camada selecionada ajusta o tamanho do pincel.',
    softness: 'Suavidade',
    softnessHint: 'Bordas mais suaves se misturam melhor com a camada de baixo.',
    strength: 'Intensidade',
    clearMask: 'Limpar máscara',
    defaultLayerName: 'Imagem {n}'
  },
  toolbar: {
    newSession: 'Nova sessão',
    importChatlog: 'Importar chatlog',
    addImageOverlay: 'Adicionar imagem sobreposta',
    openProjects: 'Abrir projetos',
    undo: 'Desfazer (Ctrl+Z)',
    redo: 'Refazer (Ctrl+Y)',
    saveProject: 'Salvar projeto (Ctrl+S)',
    keyboardShortcuts: 'Atalhos de teclado (?)',
    settings: 'Configurações',
    showTutorial: 'Mostrar tutorial',
    character: 'Personagem',
    characterName: 'Nome do personagem',
    canvas: 'Tela',
    width: 'Largura',
    height: 'Altura',
    lineWidth: 'Largura da linha',
    imageDrag: 'Ativar arrastar/zoom da imagem (setas, +/-)',
    resetImageView: 'Redefinir visualização da imagem',
    chatDrag: 'Ativar arrastar/zoom do chat (setas, +/-)',
    blackBars: 'Alternar barras pretas',
    effects: 'Efeitos',
    censor: 'Censurar',
    colorSelection: 'Cor da seleção',
    saveImage: 'Salvar imagem',
    saveFrame: 'Salvar quadro atual',
    exportFormat: 'Formato da imagem',
    formatPngHint: 'Sem perdas, arquivos maiores',
    formatJpegHint: 'Arquivos menores, ótimo para enviar no fórum',
    exportGif: 'Exportar GIF',
    uploadImgbb: 'Enviar para o ImgBB'
  },
  censor: {
    invisible: 'Invisível',
    invisibleHint: 'Oculta completamente o texto selecionado',
    blackBar: 'Barra preta',
    blackBarHint: 'Cobre a seleção com uma barra preta sólida',
    blur: 'Desfoque',
    blurHint: 'Desfoca o texto selecionado mantendo o espaço',
    remove: 'Remover censura',
    removeHint: 'Remove a censura do texto selecionado',
    none: 'Nenhuma',
    whitespaceSelection: '(Seleção de espaços em branco)'
  },
  canvas: {
    dropHint: 'Clique ou arraste e solte sua captura ou vídeo aqui',
    screenshotAlt: 'Captura carregada',
    effectPreviewAlt: 'Prévia do efeito de cena'
  },
  dialogs: {
    newSession: {
      title: 'Começar uma nova sessão?',
      body: 'Isso vai apagar todo o trabalho atual, incluindo imagens e chats carregados. Essa ação não pode ser desfeita.',
      confirm: 'Redefinir tudo'
    },
    unsaved: {
      title: 'Alterações não salvas',
      bodyOpenProject: 'Seu trabalho atual tem alterações não salvas. Quer salvá-las antes de abrir "{name}"?',
      bodyOpenAnother: 'Seu trabalho atual tem alterações não salvas. Quer salvá-las antes de abrir outro projeto?',
      bodyNewSession: 'Seu trabalho atual tem alterações não salvas. Quer salvá-las antes de começar uma nova sessão?',
      dontSave: 'Não salvar'
    }
  },
  settings: {
    title: 'Configurações',
    subtitle: 'Configure a aparência do editor; mais preferências vão aparecer aqui com o tempo.',
    reopenTutorial: 'Abrir o tutorial novamente',
    workflow: {
      title: 'Fluxo de trabalho',
      body: 'Aprenda a usar o editor com facilidade, com ajuda guiada e atalhos que não atrapalham.',
      viewShortcuts: 'Ver atalhos de teclado',
      showNavigator: 'Mostrar prévia do navegador'
    },
    language: {
      body: 'Escolha o idioma de todo o site. Sua escolha fica salva neste navegador.'
    },
    guides: {
      title: 'Guias inteligentes',
      body: 'Controle o encaixe magnético estilo Photoshop, as guias de alinhamento e as guias de espaçamento ao arrastar camadas.',
      enable: 'Ativar guias inteligentes e encaixe magnético',
      strength: 'Força do encaixe: {px} px',
      hint: 'Desative as guias inteligentes aqui quando quiser mover livremente.'
    },
    sharing: {
      title: 'Compartilhamento',
      body: 'Escolha se o editor sugere compartilhar o app depois de uma exportação ou envio bem-sucedido.',
      enable: 'Sugerir compartilhamento após exportar ou enviar',
      hint: 'Você pode reativar isso aqui a qualquer momento.'
    },
    themes: {
      presetsTitle: 'Temas prontos',
      presetsBody: 'Troque o visual de todo o editor entre os estilos incluídos.',
      descriptions: {
        default: 'O visual clássico do Screenshot Magician, agora com versão escura.',
        steel: 'Tons frios de cinza-azulado com cara de estúdio limpo.',
        ember: 'Tons quentes editoriais com detalhes em laranja.',
        aurora: 'Acentos neon fortes para um clima de sala de controle.',
        dracula: 'Contraste sombrio com predominância de roxo, inspirado na paleta Dracula.',
        solarized: 'Tons clássicos equilibrados, inspirados no Solarized claro e escuro.',
        nord: 'Cores árticas suaves com um estilo calmo e técnico.'
      },
      customTitle: 'Temas personalizados',
      customBody: 'Crie seu próprio estilo, salve localmente e compartilhe com outros usuários.',
      name: 'Nome do tema',
      colors: {
        background: 'Fundo',
        surface: 'Superfície',
        surfaceVariant: 'Superfície secundária',
        primary: 'Principal',
        secondary: 'Secundária'
      },
      useActive: 'Usar o tema ativo',
      saveCustom: 'Salvar tema personalizado',
      savedTitle: 'Temas personalizados salvos',
      savedOn: 'Salvo em {date}',
      noneSaved: 'Nenhum tema personalizado salvo ainda.',
      shareTitle: 'Compartilhar temas',
      shareBody: 'Exporte seu tema atual como JSON ou importe um tema criado por outra pessoa.',
      exportTitle: 'Exportar tema atual',
      generateJson: 'Gerar JSON do tema',
      importTitle: 'Importar tema compartilhado',
      importPlaceholder: 'Cole aqui o JSON do tema compartilhado',
      import: 'Importar tema'
    },
    hosting: {
      title: 'Hospedagem de imagens',
      body: 'Envie a captura atual para sua conta do ImgBB e copie o link direto para compartilhar no fórum.',
      getKeyFrom: 'Pegue sua chave de API do ImgBB em',
      steps: 'Abra essa página, faça login se precisar, copie sua chave de API e cole aqui.',
      apiKey: 'Chave de API do ImgBB',
      keyNote:
        'Esta chave fica no armazenamento local do navegador neste dispositivo. Enviar para uma conta do Imgur exigiria uma etapa de OAuth no servidor, então esta primeira versão usa apenas o ImgBB.',
      openApiPage: 'Abrir página da API do ImgBB',
      uploadCurrent: 'Enviar captura atual',
      copyLast: 'Copiar último link',
      lastLink: 'Último link direto enviado',
      lastLinkPlaceholder: 'Envie uma captura para preencher este campo'
    },
    other: {
      title: 'Outras configurações',
      body: 'Mais padrões e opções de acessibilidade vão aparecer aqui conforme a ferramenta crescer.'
    }
  },
  project: {
    saveTitle: 'Salvar projeto',
    createTitle: 'Criar projeto',
    name: 'Nome do projeto',
    storageNote:
      'Os projetos ficam salvos localmente neste navegador, neste dispositivo, incluindo a imagem atual e todas as camadas de chat.',
    saveAsNew: 'Salvar como novo',
    listTitle: 'Projetos',
    importFile: 'Importar .ssmag',
    newSave: 'Salvar como novo projeto',
    current: 'Projeto atual:',
    importExportNote:
      'Importe arquivos .ssmag exportados para este navegador ou exporte qualquer projeto salvo para levá-lo a outro dispositivo.',
    loading: 'Carregando projetos...',
    updatedAt: 'Atualizado: {date}',
    exportFile: 'Exportar como arquivo .ssmag',
    none: 'Nenhum projeto salvo ainda. Salve o estado atual do editor para criar um.',
    deleteTitle: 'Excluir projeto?',
    deleteBody: '{name} será removido permanentemente do armazenamento local do navegador.',
    thisProject: 'Este projeto',
    deleteNote: 'Essa ação não pode ser desfeita, a menos que você já tenha exportado o projeto para um arquivo .ssmag.',
    importedName: 'Projeto importado',
    defaultName: 'Projeto {n}',
    status: {
      saving: 'Salvando automaticamente no navegador...',
      saved: 'Salvo automaticamente neste navegador',
      error: 'O salvamento automático falhou. Use Salvar projeto para tentar de novo.',
      unsavedAutosave: 'Há alterações não salvas. O salvamento automático vai atualizar este projeto em breve.',
      unsaved: 'Há alterações não salvas.',
      savedLocal: 'Salvo localmente neste navegador',
      notSaved: 'Use Salvar projeto para manter este trabalho'
    }
  },
  effects: {
    title: 'Efeitos de imagem',
    subtitle: 'Deixe este painel aberto enquanto ajusta a tela.',
    activeCount: '{n} ativos',
    clearAll: 'Remover todos',
    intro:
      'Empilhe camadas de textura e acabamento sobre a captura para dar o clima final. A imagem base é sempre afetada, e cada imagem sobreposta pode ser incluída ou não pelos controles da própria camada.',
    reroll: 'Gerar novo padrão de textura',
    presets: {
      'film-grain': {
        name: 'Granulado de filme',
        description: 'Adiciona um granulado monocromático fino para um acabamento cru e cinematográfico.'
      },
      inverse: {
        name: 'Inverter',
        description: 'Inverte as cores da captura: tons escuros ficam claros e vice-versa.'
      },
      darken: {
        name: 'Escurecer',
        description: 'Aplica um véu escuro e enfumaçado sem apagar todos os pontos de luz.'
      },
      'dust-scratches': {
        name: 'Poeira e arranhões',
        description: 'Adiciona partículas e riscos finos para um visual de foto antiga.'
      },
      vignette: {
        name: 'Vinheta',
        description: 'Escurece as bordas para levar a atenção ao centro.'
      },
      scanlines: {
        name: 'Linhas de varredura',
        description: 'Adiciona linhas horizontais sutis para um efeito de transmissão de TV.'
      },
      vhs: {
        name: 'VHS',
        description: 'Adiciona ruído de tracking, deslocamento de cor, linhas de varredura e sujeira de fita para um visual de fita cassete.'
      },
      cctv: {
        name: 'CFTV',
        description:
          'Transforma a imagem em um preto e branco de câmera de segurança, com alto contraste, linhas de varredura, ruído e curvatura de lente ajustável.',
        amountLabel: 'Curvatura da lente'
      }
    }
  },
  colors: {
    title: 'Cor da seleção',
    body: 'Aplique uma cor manual ao texto selecionado no editor de chat.',
    defaultSwatches: 'Cores padrão',
    customSwatches: 'Cores personalizadas',
    noCustom: 'Nenhuma cor personalizada ainda.',
    customColor: 'Cor personalizada',
    saveSwatch: 'Salvar cor',
    removeOverride: 'Remover cor manual',
    customSwatch: 'Cor personalizada',
    defaultSwatch: 'Cor padrão',
    usage: {
      standardText: 'Texto de chat padrão',
      infoBody: 'Texto de mensagens de info e alerta',
      blackBars: 'Barras pretas e detalhes escuros',
      radio: 'Mensagens de rádio',
      cellphone: 'Texto do celular',
      carChat: 'Chat no carro',
      governmentChat: 'Chat do governo / g)',
      speech: 'Fala normal e gritos',
      roleplayAction: 'Linhas de ação de RP',
      whispers: 'Sussurros',
      money: 'Dinheiro recebido / pago',
      paymentMarkers: 'Marcadores de pagamento e telefone',
      success: 'Mensagens de sucesso',
      lowChat: 'Chat em voz baixa',
      exclamationMarkers: 'Marcadores [!]',
      infoMarkers: 'Marcadores [INFO] e [ALERT]',
      gymMarkers: 'Marcadores [GYM]',
      advertisements: 'Anúncios',
      privateMessages: 'Mensagens privadas (PM)',
      ooc: 'Chat fora do personagem (OOC)',
      megaphone: 'Megafone',
      microphone: 'Microfone',
      intercom: 'Interfone',
      ckText: 'Texto de CK (morte do personagem)',
      ckMarker: 'Marcador de CK (morte do personagem)'
    }
  },
  share: {
    headlineUpload: 'O link da sua imagem foi copiado. Quer compartilhar o app também?',
    headlineExport: 'Exportação concluída. Quer compartilhar o app também?',
    bodyUpload: 'Se esse envio economizou seu tempo, indique o Screenshot Magician para quem ainda sofre com o Photoshop.',
    bodyExport: 'Se essa exportação economizou seu tempo, indique o Screenshot Magician para quem ainda sofre com o Photoshop.',
    snippetShort: 'O Screenshot Magician me economizou um tempão nas minhas capturas do GTA World: {url}',
    snippetForum: 'Feito com o Screenshot Magician.\nMuito mais rápido que o Photoshop para capturas do GTA World.\n{url}',
    snippetCasual:
      'Estou usando o Screenshot Magician nas minhas capturas do GTA World e ele é muito mais rápido que o Photoshop para esse tipo de trabalho: {url}',
    chooseMessage: 'Escolha uma mensagem para compartilhar',
    styles: {
      short: 'Curta',
      casual: 'Descontraída',
      forum: 'Fórum'
    },
    messageLabel: 'Mensagem para compartilhar',
    linkNote: 'O link leva ao Screenshot Magician para que seus amigos possam testar na hora.',
    copyAppLink: 'Copiar link do app',
    copyMessage: 'Copiar mensagem'
  },
  review: {
    title: 'Parece que o Screenshot Magician está te ajudando',
    subtitle: 'Se ele economizou seu tempo, uma avaliação rápida ajuda outros jogadores a saber que vale a pena.',
    exports: 'exportações',
    projectSaves: 'projetos salvos',
    sessions: 'sessões',
    noPressure: 'Sem pressão. Se agora não for um bom momento, vamos esperar bastante antes de perguntar de novo.',
    dontAskAgain: 'Não pedir avaliação novamente',
    later: 'Talvez depois',
    open: 'Abrir página de avaliações'
  },
  video: {
    frames: '{n} quadro | {n} quadros',
    window: 'Janela {start}s - {end}s ({zoom}x)',
    reanchor: 'Reancorar controles de vídeo',
    moveControlsTop: 'Mover controles para cima',
    moveControlsBottom: 'Mover controles para baixo',
    exportGif: 'Exportar o trecho selecionado como GIF',
    exportWebp: 'Exportar o trecho selecionado como WebP animado',
    expand: 'Expandir controles de vídeo',
    collapse: 'Recolher controles de vídeo',
    panEarlier: 'Voltar',
    panLater: 'Avançar',
    zoomIn: 'Aumentar zoom',
    zoomOut: 'Diminuir zoom',
    focusSelection: 'Focar na seleção',
    showFull: 'Mostrar o vídeo inteiro',
    playPreview: 'Reproduzir prévia da seleção',
    pausePreview: 'Pausar prévia da seleção',
    fps: 'FPS',
    colors: 'Cores',
    gifMode: 'Modo GIF',
    gifModes: {
      stable: 'Estável',
      detailed: 'Detalhado',
      crisp: 'Nítido'
    }
  },
  notices: {
    chooseMedia: 'Escolha um arquivo de imagem ou vídeo.',
    overlayAddFailed: 'Não foi possível adicionar "{name}" como imagem sobreposta.',
    chatFileFailed: 'Não foi possível ler "{name}" como arquivo de chat.',
    projectNotFound: 'Não foi possível encontrar esse projeto para exportar.',
    projectExported: '"{name}" foi exportado para um arquivo .ssmag.',
    projectExportFailed: 'Não é possível exportar esse projeto agora.',
    unsupportedProject: 'Formato de arquivo de projeto não suportado.',
    projectImported: '"{name}" foi importado com sucesso.',
    addMediaFirst: 'Adicione uma imagem ou vídeo antes de exportar.',
    videoLoopFailed: 'Não foi possível repetir o trecho de vídeo selecionado.',
    videoLoadFailed: 'O navegador não conseguiu carregar este vídeo. Tente MP4/H.264 ou WebM.',
    videoFrameFailed: 'Não foi possível mostrar a prévia desse quadro.',
    videoPlayFailed: 'Não foi possível reproduzir o trecho de vídeo selecionado.',
    importVideoForGif: 'Importe um vídeo antes de exportar um GIF.',
    importVideoForWebp: 'Importe um vídeo antes de exportar um WebP animado.',
    videoStillLoading: 'O vídeo ainda está carregando. Tente de novo em instantes.',
    gifExported: 'GIF exportado com sucesso.',
    gifExportFailed: 'Não é possível exportar o GIF agora.',
    webpUnsupported: 'Este navegador não consegue gerar WebP a partir da tela.',
    webpExported: 'WebP animado exportado com sucesso.',
    webpExportFailed: 'Não é possível exportar o WebP animado agora.',
    reviewTabBlocked: 'Seu navegador bloqueou a aba de avaliações. Abra a página inicial quando quiser deixar uma avaliação.',
    appLinkCopied: 'Link do app copiado para a área de transferência.',
    appLinkCopyFailed: 'Não é possível copiar o link do app agora.',
    shareMessageCopied: 'Mensagem copiada para a área de transferência.',
    shareMessageCopyFailed: 'Não é possível copiar a mensagem agora.',
    nativeShareUnavailable: 'O compartilhamento nativo não está disponível neste navegador.',
    shareSheetFailed: 'Não é possível abrir o menu de compartilhamento agora.',
    screenshotExported: 'Captura exportada com sucesso.',
    screenshotExportFailed: 'Não é possível exportar a captura agora.',
    uploadFirst: 'Envie uma imagem primeiro para copiar o link direto.',
    directLinkCopied: 'Link direto da imagem copiado para a área de transferência.',
    directLinkCopyFailed: 'Não foi possível copiar o link da imagem enviada.',
    imgbbKeyMissing: 'Adicione sua chave de API do ImgBB nas Configurações antes de enviar.',
    imgbbUploaded: 'Enviado para o ImgBB e link direto copiado.',
    imgbbUploadFailed: 'Não é possível enviar a captura para o ImgBB agora.',
    imgbbRejected: 'O ImgBB recusou a solicitação de envio.',
    imgbbKeyRejected: 'O ImgBB recusou a chave de API.',
    imgbbUnavailable: 'O ImgBB está indisponível no momento.',
    imgbbNotAccepted: 'O serviço de hospedagem não aceitou o envio.',
    clipboardUnavailable: 'O acesso à área de transferência não está disponível neste navegador.',
    demoLoaded: 'Um projeto de demonstração foi carregado para o tutorial.',
    chatMoveOn: 'Modo mover chat ativado. Arraste o chat ou use as setas para ajustar a posição.',
    demoCensored: 'Uma barra preta foi aplicada à frase de demonstração.',
    demoPolished: 'Uma vinheta foi adicionada e a imagem sobreposta de demonstração foi selecionada.',
    demoReady: 'O projeto de demonstração está pronto. Salve ou exporte quando quiser.',
    projectsLoadFailed: 'Não é possível carregar seus projetos salvos agora.',
    projectOpenFailed: 'Não é possível abrir esse projeto agora.',
    autosaveFailed: 'O salvamento automático falhou. Tente salvar o projeto novamente.',
    projectSaveFailed: 'Não é possível salvar este projeto agora.',
    projectDeleteFailed: 'Não é possível excluir esse projeto agora.',
    sessionSaveFailed: 'Não foi possível atualizar a recuperação de sessão neste navegador.',
    sessionRestoreFailed: 'Não conseguimos restaurar sua sessão anterior neste navegador.',
    sessionCorrupt: 'Encontramos uma sessão salva do editor, mas não foi possível restaurá-la.',
    leaveUnsaved: 'Você tem trabalho não salvo que será perdido se sair desta página. Tem certeza de que quer continuar?'
  },
  chat: {
    chatLayers: 'Camadas de chat',
    newChat: 'Novo chat',
    lineCount: '{n} linha | {n} linhas',
    lineLabel: 'Linha {line}',
    showLayer: 'Mostrar esta camada de chat',
    hideLayer: 'Ocultar esta camada de chat',
    lockLayer: 'Bloquear esta camada de chat',
    unlockLayer: 'Desbloquear esta camada de chat',
    duplicateLayer: 'Duplicar esta camada de chat',
    deleteLayer: 'Excluir esta camada de chat',
    emptyHint: 'Processe um chatlog para criar sua primeira camada de chat móvel.',
    editSelected: 'Editar chat selecionado',
    newDraft: 'Novo rascunho de chat',
    selected: 'Selecionado',
    unparsed: 'Não processado',
    placeholderEdit: 'Edite a camada de chat selecionada e clique em Processar ou pressione Ctrl+Enter para atualizá-la.',
    placeholderNew: 'Cole um novo chatlog aqui e clique em Processar ou pressione Ctrl+Enter para adicioná-lo como nova camada.',
    censorMap: 'Mapa de censura ativo',
    censorMapAria: 'Áreas censuradas ativas no chat selecionado',
    censoredSelections: 'Seleções censuradas',
    censoredSelectionsHint: 'Revise o que está oculto e remova qualquer item direto desta lista.',
    noCensoring: 'Nenhuma censura aplicada a este chat ainda. Selecione um texto acima para adicionar.',
    jumpToCensor: 'Ir para este texto censurado',
    removeCensor: 'Remover esta censura',
    clear: 'Limpar',
    update: 'Atualizar',
    parse: 'Processar',
    defaultLayerName: 'Chatlog {n}',
    censorLabel: 'Linha {line} · {type}'
  },
  tutorial: {
    stepOf: 'Passo {step} / {total}',
    tried: 'Feito',
    tryIt: 'Experimente',
    yourMove: 'Sua vez',
    goToStep: 'Ir para o passo {step} do tutorial',
    skip: 'Pular',
    back: 'Voltar',
    next: 'Próximo',
    finish: 'Concluir',
    demoProjectName: 'Demo do tutorial',
    demoBadgeName: 'Distintivo de demo',
    demoChatName: 'Rascunho de chat de demo',
    steps: {
      demo: {
        title: 'Crie uma cena de demonstração',
        description: 'Comece com um projeto de demonstração para testar o editor sem arriscar seu trabalho de verdade.',
        actionLabel: 'Carregar projeto de demo',
        completionHint: 'Uma captura base, um rascunho de chat e uma camada de imagem vão aparecer no editor.',
        task: 'Carregue o projeto de demonstração e observe a tela e os painéis de camadas.'
      },
      parse: {
        title: 'Processe uma camada de chat',
        description: 'O chat começa como texto simples. Ao processar, ele vira uma camada estilizada que você pode mover sobre a captura.',
        actionLabel: 'Processar chat de demo',
        completionHint: 'O chat de demonstração vira uma camada e as cores do GTA World são aplicadas automaticamente.',
        task: 'Use Processar ou Ctrl+Enter para criar a camada de chat.'
      },
      move: {
        title: 'Mova e redimensione',
        description:
          'Ative o mover chat pelo botão destacado na barra de ferramentas ou dê um duplo clique no chat direto na tela. Depois arraste, use a roda do mouse para redimensionar ou ajuste com as setas.',
        actionLabel: 'Ativar mover chat',
        completionHint:
          'O botão de mover chat tem o ícone de mensagem com cadeado. Dar um duplo clique no chat é o jeito mais rápido de ativar direto na tela.',
        task: 'Ative o mover chat e desloque a camada um pouco até onde você quiser.'
      },
      censor: {
        title: 'Censure textos sensíveis',
        description:
          'Selecione um texto no editor de chat e use os controles de censura para escondê-lo com uma barra, desfoque ou texto invisível.',
        actionLabel: 'Censurar frase de demo',
        completionHint: 'Uma barra preta é aplicada a uma frase de demonstração, que aparece na lista de censura.',
        task: 'Aplique a censura à frase de demonstração destacada.'
      },
      polish: {
        title: 'Dê o acabamento',
        description: 'Efeitos e camadas de imagem deixam a captura com cara de finalizada em vez de sem graça.',
        actionLabel: 'Adicionar acabamento de demo',
        completionHint: 'Um efeito de vinheta e uma imagem sobreposta de demonstração são ativados para você conhecer os controles de camada.',
        task: 'Confira a lista de camadas de imagem e o indicador de efeitos.'
      },
      finish: {
        title: 'Conclua a demo',
        description:
          'Agora você tem uma composição de demonstração completa no editor. Salve como projeto ou exporte um PNG quando quiser.',
        actionLabel: 'Marcar demo como pronta',
        completionHint: 'A demo fica no editor como projeto não salvo, para você continuar experimentando.',
        task: 'Conclua o tutorial e continue editando, ou salve/exporte a demo.'
      }
    }
  },
  shortcuts: {
    title: 'Atalhos de teclado',
    subtitle: 'Edite mais rápido, sem sair de onde você já está trabalhando.',
    footer: 'Mover com as setas e dar zoom com +/- afetam o modo de arrastar que estiver ativo.',
    groups: {
      project: 'Projeto',
      canvas: 'Tela',
      chat: 'Camada de chat',
      guides: 'Guias'
    },
    items: {
      openShortcuts: 'Abrir atalhos de teclado',
      saveProject: 'Salvar projeto',
      undo: 'Desfazer',
      redo: 'Refazer',
      redoAlt: 'Refazer (alternativo)',
      nudgeImage: 'Mover um pouco a camada de imagem ativa',
      largeNudgeImage: 'Mover mais a camada de imagem ativa',
      zoomImage: 'Zoom na camada de imagem ativa',
      updateChat: 'Atualizar ou criar o chat selecionado',
      nudgeChat: 'Mover um pouco a camada de chat ativa',
      largeNudgeChat: 'Mover mais a camada de chat ativa',
      zoomChat: 'Zoom na camada de chat ativa',
      clearFormatting: 'Remover censura ou cor da seleção',
      snapGuides: 'Encaixar nas guias de alinhamento da tela e das camadas',
      spacingGuides: 'Mostrar guias de espaçamento igual entre objetos próximos'
    },
    keyNames: {
      arrows: 'Setas',
      delete: 'Delete',
      drag: 'Arrastar'
    }
  },
  home: {
    hero: {
      titleStart: 'Screenshot',
      titleAccent: 'Magician',
      lead: 'Transforme suas capturas em composições perfeitas com nosso editor poderoso. Feito especialmente para o GTA World.',
      tagline: 'Substitua o Photoshop. Economize tempo. Tenha resultados melhores.',
      getStarted: 'Começar',
      leaveReview: 'Deixar uma avaliação',
      seeReviews: 'Ver avaliações e estatísticas'
    },
    trust: {
      averageReview: 'Avaliação média',
      new: 'Novo',
      communityReviews: 'Avaliações da comunidade',
      beFirst: 'Seja o primeiro',
      imagesExported: 'Imagens exportadas'
    },
    featured: {
      title: 'O que os usuários dizem',
      averageRating: 'Média de {rating}/5',
      from: 'Avaliação em destaque de {name}',
      readMore: 'Ler mais avaliações'
    },
    features: {
      title: 'Por que mudar?',
      subtitle: 'Tudo o que você precisa, nada que você não precisa',
      items: {
        saveHours: {
          title: 'Economize horas',
          description: 'O que leva minutos no Photoshop leva 30 segundos aqui. Sem camadas, sem ferramentas complicadas.'
        },
        chatStyling: {
          title: 'Chat estilizado na hora',
          description: 'Detecção e formatação automáticas das cores do chat do GTA World. Chega de escolher cores na mão.'
        },
        oneClick: {
          title: 'Ações com um clique',
          description: 'Censure, posicione e redimensione com cliques e arrastes simples. Sem máscaras, sem ferramentas complicadas.'
        },
        quickExport: {
          title: 'Exportação rápida',
          description: 'Exporte capturas perfeitas em segundos. Sem salvar vários arquivos, sem converter formatos.'
        }
      }
    },
    reviews: {
      title: 'Avaliações da comunidade',
      subtitle: 'Depoimentos curtos de quem usa o Screenshot Magician nas capturas para o fórum.',
      summary: '{rating}/5 em {n} avaliação | {rating}/5 em {n} avaliações',
      beFirst: 'Seja o primeiro a deixar uma avaliação',
      loading: 'Carregando avaliações...',
      starsAria: '{n} de 5 estrelas',
      empty: 'Ainda não há avaliações. Deixe a primeira e ajude novos usuários a testar o editor com confiança.',
      unavailableTitle: 'Avaliações indisponíveis',
      unavailableText: 'As avaliações precisam que o servidor esteja no ar para carregar e enviar.',
      recently: 'Recentemente'
    },
    reviewForm: {
      title: 'Deixe uma avaliação rápida',
      subtitle: 'Seu comentário passa por aprovação antes de aparecer na página inicial.',
      username: 'Nome de usuário',
      rating: 'Nota',
      quoteLabel: 'O que te ajudou no Screenshot Magician?',
      hint: 'Seja breve, específico e útil. As avaliações aprovadas aparecem na página inicial.',
      submit: 'Enviar avaliação',
      incomplete: 'Adicione seu nome de usuário e uma avaliação curta para que outras pessoas saibam o que te ajudou.',
      submitted: 'Obrigado pela avaliação. Ela foi enviada para aprovação.',
      failed: 'Não foi possível salvar sua avaliação agora.'
    },
    stats: {
      title: 'Estatísticas da comunidade ao vivo',
      subtitle: 'Uso real vindo do servidor do app, atualizado automaticamente.',
      updated: 'Atualizado às {time}',
      offlineTitle: 'Estatísticas offline',
      offlineText: 'As estatísticas ao vivo precisam que o servidor esteja no ar para mostrar esses números.',
      cards: {
        uniqueUsers: { title: 'Usuários únicos (total)', caption: 'Visitantes únicos já registrados pelo app' },
        imagesExported: { title: 'Imagens exportadas', caption: 'Exportações PNG concluídas no editor' },
        activeNow: { title: 'Ativos agora', caption: 'Visitantes ativos nos últimos dois minutos' },
        uniqueExporters: { title: 'Usuários que exportaram', caption: 'Visitantes que exportaram pelo menos uma imagem' },
        totalVisits: { title: 'Total de visitas', caption: 'Cada início de sessão registrado no app' },
        avgExports: { title: 'Média de exportações / usuário', caption: 'Imagens exportadas divididas pelos usuários únicos' }
      }
    },
    comparison: {
      title: 'Tempo economizado',
      subtitle: 'Termine suas edições em segundos, não em minutos',
      action: 'Ação',
      total: 'Tempo total',
      minutesRange: '{min}-{max} min',
      seconds: '{n} s',
      rows: {
        importPosition: 'Importar e posicionar',
        formatChat: 'Formatar o chat',
        censor: 'Censurar conteúdo',
        export: 'Exportar'
      }
    },
    support: {
      kicker: 'Apoio opcional',
      title: 'O Screenshot Magician é e continuará gratuito.',
      body: 'Se o editor economiza seu tempo e você quer ajudar com a hospedagem ou a manutenção, o Ko-fi é o único link para contribuição financeira. É totalmente opcional e nunca esperado.',
      button: 'Apoiar no Ko-fi'
    }
  },
  footer: {
    kofi: 'Apoio opcional no Ko-fi',
    terms: 'Termos',
    privacy: 'Privacidade',
    changelog: 'Novidades',
    new: 'Novo',
    changelogEnglishOnly: 'As notas de versão estão disponíveis apenas em inglês.',
    changeTypes: {
      new: 'Novos recursos',
      improved: 'Melhorias',
      fixed: 'Correções',
      removed: 'Removido',
      coming: 'Em breve',
      known: 'Problemas conhecidos',
      other: 'Alterações'
    }
  },
  legal: {
    lastUpdated: 'Última atualização: {date}',
    translationNotice:
      'Esta página é uma tradução oferecida por conveniência. Se houver diferença em relação à versão em inglês, a versão em inglês prevalece.',
    viaGithub: 'Pelo GitHub:',
    viaTwitter: 'Pelo Twitter:',
    terms: {
      title: 'Termos de uso',
      licenseIntro: 'O texto da licença abaixo é reproduzido no inglês original.',
      sections: {
        acceptance: {
          title: 'Aceitação dos termos',
          intro:
            'Ao acessar e usar o Screenshot Magician, você concorda com estes Termos de uso. Se não concordar com estes termos, não use nosso serviço.'
        },
        description: {
          title: 'Descrição do serviço',
          intro:
            'O Screenshot Magician é uma ferramenta web que permite editar e melhorar capturas de tela com recursos como sobreposição de chat, censura, manipulação de imagens, salvamento de projetos no navegador e contadores públicos de uso agregado. O serviço é fornecido "no estado em que se encontra" e "conforme disponível", sem garantias de qualquer tipo.'
        },
        responsibilities: {
          title: 'Responsabilidades do usuário',
          intro: 'Ao usar o Screenshot Magician, você concorda em:',
          items: [
            'Usar o serviço de acordo com todas as leis e regulamentos aplicáveis',
            'Não tentar burlar, desativar ou interferir nos recursos de segurança',
            'Não usar o serviço para fins ilegais ou não autorizados',
            'Assumir a responsabilidade por todo o conteúdo que você processar com o serviço'
          ]
        },
        ip: {
          title: 'Propriedade intelectual',
          intro: 'O Screenshot Magician é um software de código aberto distribuído sob a Licença MIT. Isso significa que:',
          items: [
            'Você pode usar, copiar, modificar, mesclar, publicar, distribuir, sublicenciar e/ou vender cópias do software livremente',
            'Todas as cópias ou partes substanciais do software devem incluir o aviso de direitos autorais e o aviso de permissão',
            'O software é fornecido "no estado em que se encontra", sem garantia de qualquer tipo'
          ],
          outro:
            'Embora o código-fonte do Screenshot Magician seja aberto, os elementos de marca e as marcas registradas pertencem à SomniForge e são protegidos pelas leis de marcas aplicáveis.'
        },
        license: {
          title: 'Licença MIT'
        },
        content: {
          title: 'Conteúdo do usuário',
          intro:
            'Você mantém todos os direitos sobre o conteúdo que processa com nosso serviço. Não armazenamos nem coletamos em nosso servidor nenhuma imagem, chatlog ou outro conteúdo que você processe. O processamento de imagens e chats acontece localmente no seu navegador, embora possamos coletar dados limitados de uso e telemetria pseudônimos, conforme descrito em nossa Política de privacidade.'
        },
        liability: {
          title: 'Limitação de responsabilidade',
          intro:
            'Em nenhuma hipótese o Screenshot Magician, a SomniForge ou seus operadores serão responsáveis por danos decorrentes do uso ou da impossibilidade de uso do serviço. Isso inclui, entre outros:',
          items: ['Perda de dados', 'Interrupção de atividades', 'Danos pessoais', 'Quaisquer outros danos']
        },
        modifications: {
          title: 'Alterações no serviço',
          intro:
            'Reservamo-nos o direito de modificar ou descontinuar o serviço, temporária ou permanentemente, com ou sem aviso. Não seremos responsáveis perante você ou terceiros por qualquer modificação, suspensão ou descontinuação do serviço.'
        },
        changes: {
          title: 'Alterações nos termos',
          intro:
            'Reservamo-nos o direito de atualizar ou modificar estes Termos de uso a qualquer momento, sem aviso prévio. Ao continuar usando o serviço após quaisquer alterações, você aceita essas alterações.'
        },
        contact: {
          title: 'Informações de contato',
          intro: 'Se tiver dúvidas sobre estes Termos de uso, entre em contato:'
        }
      }
    },
    privacy: {
      title: 'Política de privacidade',
      analyticsLinks:
        'A capacidade do Google de usar e compartilhar as informações coletadas pelo Google Analytics sobre suas visitas a este site é limitada pelos {terms} e pela {policy}. Você pode impedir que o Google Analytics reconheça você em visitas futuras desativando os cookies no navegador ou instalando o {optout}.',
      analyticsTerms: 'Termos de Uso do Google Analytics',
      googlePrivacy: 'Política de Privacidade do Google',
      optOut: 'complemento de desativação do Google Analytics para navegadores',
      sections: {
        introduction: {
          title: 'Introdução',
          intro:
            'No Screenshot Magician, levamos sua privacidade a sério. Esta Política de privacidade explica como coletamos, usamos e protegemos suas informações quando você usa nosso serviço. O Screenshot Magician é um software de código aberto distribuído sob a Licença MIT, e nosso compromisso com a privacidade se reflete no código-fonte, que qualquer pessoa pode revisar.'
        },
        notCollected: {
          title: 'Informações que não coletamos',
          intro: 'O Screenshot Magician foi pensado com foco em privacidade. Não coletamos nem armazenamos:',
          items: [
            'Suas imagens ou chatlogs',
            'O conteúdo de texto dos chatlogs que você importa',
            'Dados pessoais de identificação direta, como seu nome real, e-mail ou credenciais de conta, pelo próprio app',
            'Cópias dos seus projetos ou capturas exportadas em nosso servidor de estatísticas'
          ],
          outro:
            'Veja as seções abaixo para detalhes sobre o armazenamento limitado no navegador, a telemetria do serviço e as ferramentas de análise de terceiros.'
        },
        storage: {
          title: 'Armazenamento local',
          intro: 'Usamos o armazenamento do navegador (armazenamento local, de sessão, cookies e IndexedDB) para:',
          items: [
            'Salvar seu nome de personagem preferido',
            'Lembrar o último estado do editor',
            'Salvar as dimensões da tela',
            'Manter projetos e sessões do editor localmente no seu navegador',
            'Lembrar suas preferências de tutorial, configurações, tema, idioma e interface',
            'Armazenar identificadores pseudônimos de visitante e de sessão usados nas estatísticas de uso ao vivo'
          ],
          outro:
            'A maior parte desses dados fica apenas no seu navegador. Os identificadores de visitante e de sessão das estatísticas ao vivo também são enviados ao nosso servidor para contar visitas, sessões ativas e exportações, sem armazenar o conteúdo das suas imagens ou chats.'
        },
        testimonials: {
          title: 'Avaliações públicas',
          intro:
            'Se você decidir enviar uma avaliação pelo site, as informações que inserir podem ser armazenadas em nosso servidor e exibidas publicamente na página inicial. Isso pode incluir:',
          items: [
            'O nome de usuário que você informar',
            'Sua nota em estrelas e sua avaliação escrita',
            'Um identificador de visitante pseudônimo usado para limitar envios repetidos'
          ],
          outro:
            'Envie apenas informações que você não se importe de tornar públicas. As avaliações servem como depoimentos públicos sobre o projeto.'
        },
        imageProcessing: {
          title: 'Processamento de imagens',
          intro:
            'Todo o processamento de imagens acontece localmente no seu navegador. Suas imagens e chatlogs nunca são enviados a nenhum servidor e ficam inteiramente no seu dispositivo.'
        },
        telemetry: {
          title: 'Telemetria do serviço e estatísticas de uso ao vivo',
          intro:
            'Mantemos um serviço leve no servidor que registra informações de uso limitadas e pseudônimas para alimentar as estatísticas da comunidade ao vivo e entender como o produto é usado. Essa telemetria pode incluir:',
          items: [
            'Identificadores pseudônimos de visitante e de sessão gerados pelo seu navegador',
            'Inícios de sessão e horários de atividade recente usados para estimar usuários ativos',
            'Informações do caminho da página, por exemplo se a atividade ocorreu na página inicial ou no editor',
            'Contagem de exportações de imagens concluídas',
            'Totais agregados, como visitantes únicos, visitas, usuários que exportaram e exportações'
          ],
          outro:
            'Essa telemetria é usada para monitoramento operacional e para os contadores agregados públicos. Ela não é usada para enviar ou inspecionar seus arquivos de imagem, chatlogs ou capturas exportadas.'
        },
        analytics: {
          title: 'Análises',
          intro:
            'Para entender como nosso serviço é usado e melhorar a experiência do usuário, usamos o Google Analytics. O Google Analytics coleta informações como:',
          items: [
            'Com que frequência os usuários visitam o site',
            'Quais páginas eles acessam nessas visitas',
            'Quais outros sites eles usaram antes de chegar ao nosso',
            'Localização geográfica aproximada',
            'Informações do navegador e do dispositivo'
          ],
          outro:
            'O Google Analytics coleta apenas o endereço IP atribuído a você no dia da visita, e não seu nome ou outras informações de identificação. Não combinamos as informações coletadas pelo Google Analytics com informações pessoais identificáveis. Embora o Google Analytics coloque um cookie permanente no seu navegador para reconhecer você como usuário único na próxima visita, esse cookie só pode ser usado pelo Google.'
        },
        thirdParty: {
          title: 'Serviços de terceiros',
          intro:
            'Além do Google Analytics, descrito acima, nosso site pode conter links para sites ou serviços de terceiros. Não somos responsáveis pelas práticas de privacidade nem pelo conteúdo desses sites externos.'
        },
        children: {
          title: 'Privacidade de crianças',
          intro:
            'Nosso serviço não é destinado a crianças menores de 13 anos. Não coletamos nem armazenamos intencionalmente informações pessoais de crianças menores de 13 anos.'
        },
        changes: {
          title: 'Alterações nesta política',
          intro:
            'Podemos atualizar esta Política de privacidade de tempos em tempos. Avisaremos sobre qualquer alteração publicando a nova Política de privacidade nesta página e atualizando a data de "Última atualização".'
        },
        contact: {
          title: 'Fale conosco',
          intro: 'Se tiver dúvidas sobre esta Política de privacidade, entre em contato:'
        }
      }
    }
  }
};

export default ptBR;
