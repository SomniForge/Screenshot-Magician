// Turkish (Türkçe). Machine-assisted translation, pending review by native speakers.
// Keep keys in sync with en.ts — TypeScript reports anything missing or misspelled.
// Turkish nouns stay singular after numbers, so both sides of plural keys use the same form.
import type { Messages } from './en';

const tr: Messages = {
  common: {
    cancel: "İptal",
    close: "Kapat",
    save: "Kaydet",
    create: "Oluştur",
    delete: "Sil",
    apply: "Uygula",
    open: "Aç",
    share: "Paylaş",
    light: "Açık",
    dark: "Koyu",
    opacity: "Opaklık",
    amount: "Miktar",
    enable: "Etkinleştir",
    enabled: "Etkin",
    more: "Daha fazla",
    dontShowAgain: "Bir daha gösterme",
    appName: "Screenshot Magician"
  },
  language: {
    label: "Dil",
    choose: "Dil seçin",
    machineNote: "Çeviriler yeni. Bir hata mı gördünüz? Bize bildirin."
  },
  nav: {
    home: "Ana sayfa",
    editor: "Screenshot Magician",
    sourceCode: "Kaynak kodu"
  },
  layers: {
    project: "Proje",
    unsavedSession: "Kaydedilmemiş oturum",
    navigator: "Gezgin",
    navigatorHint: "Ekran görüntüsünü ortalamak için önizlemede herhangi bir yere tıklayın.",
    navigatorPreviewAlt: "Gezgin önizlemesi",
    imageLayers: "Görsel katmanları",
    addImage: "Görsel ekle",
    baseScreenshot: "Temel ekran görüntüsü",
    primaryCanvasImage: "Tuvalin ana görseli",
    noScreenshotYet: "Henüz ekran görüntüsü yüklenmedi",
    layerMeta: "Katman {index} / {total} · %{opacity} opaklık",
    effectsOn: "Efektler açık",
    effectsOff: "Efektler kapalı",
    masked: "Maskeli",
    hidden: "Gizli",
    locked: "Kilitli",
    moveUp: "Bu katmanı yukarı taşı",
    moveDown: "Bu katmanı aşağı taşı",
    effectsEnabledTip: "Bu katman için efektler etkin",
    effectsDisabledTip: "Bu katman için efektler devre dışı",
    show: "Bu katmanı göster",
    hide: "Bu katmanı gizle",
    unlock: "Düzenlemek için bu katmanın kilidini aç",
    lock: "Değişiklikleri önlemek için bu katmanı kilitle",
    duplicate: "Bu katmanı çoğalt",
    delete: "Bu katmanı sil",
    emptyHint:
      "Ekran görüntüsünün üzerine aksesuar, çıkartma veya kesit yerleştirmek için PNG, JPG, WEBP ya da tarayıcının desteklediği başka bir görsel ekleyin.",
    selectedLayer: "Seçili görsel katmanı",
    selectedLayerHint:
      "Görsel sürükleme açıkken sürükleyin, fare tekerleğiyle boyutlandırın veya ok tuşları ve +/- kullanın.",
    resetLayer: "Katmanı sıfırla",
    maskModeHint:
      "Taşı modu sürükleme ve yakınlaştırmayı açık tutar. Sil ve Geri yükle, orijinali bozmayan bir katman maskesi boyar.",
    toolMove: "Taşı",
    toolErase: "Sil",
    toolRestore: "Geri yükle",
    brushSize: "Fırça boyutu",
    brushSizeHint: "Seçili katmanın üzerinde fare tekerleği fırça boyutunu değiştirir.",
    softness: "Yumuşaklık",
    softnessHint: "Daha yumuşak kenarlar alttaki katmanla daha iyi kaynaşır.",
    strength: "Güç",
    clearMask: "Maskeyi temizle",
    defaultLayerName: "Görsel {n}"
  },
  toolbar: {
    newSession: "Yeni oturum",
    importChatlog: "Chatlog içe aktar",
    addImageOverlay: "Görsel katmanı ekle",
    openProjects: "Projeleri aç",
    undo: "Geri al (Ctrl+Z)",
    redo: "Yinele (Ctrl+Y)",
    saveProject: "Projeyi kaydet (Ctrl+S)",
    keyboardShortcuts: "Klavye kısayolları (?)",
    settings: "Ayarlar",
    showTutorial: "Eğitimi göster",
    character: "Karakter",
    characterName: "Karakter adı",
    canvas: "Tuval",
    width: "Genişlik",
    height: "Yükseklik",
    lineWidth: "Satır genişliği",
    imageDrag: "Görsel sürükleme/yakınlaştırmayı aç (ok tuşları, +/-)",
    resetImageView: "Görsel görünümünü sıfırla",
    chatDrag: "Sohbet sürükleme/yakınlaştırmayı aç (ok tuşları, +/-)",
    blackBars: "Siyah şeritleri aç/kapat",
    effects: "Efektler",
    censor: "Sansür",
    colorSelection: "Seçimi renklendir",
    saveImage: "Görseli kaydet",
    saveFrame: "Geçerli kareyi kaydet",
    exportFormat: "Görsel biçimi",
    formatPngHint: "Kayıpsız, daha büyük dosyalar",
    formatJpegHint: "Daha küçük dosyalar, foruma yüklemek için ideal",
    exportGif: "GIF dışa aktar",
    uploadImgbb: "ImgBB'ye yükle"
  },
  censor: {
    invisible: "Görünmez",
    invisibleHint: "Seçili metni tamamen gizler",
    blackBar: "Siyah şerit",
    blackBarHint: "Seçimi düz siyah bir şeritle örter",
    blur: "Bulanıklık",
    blurHint: "Seçili metni yerini koruyarak bulanıklaştırır",
    remove: "Sansürü kaldır",
    removeHint: "Seçili metindeki sansürü kaldırır",
    none: "Yok",
    whitespaceSelection: "(Boşluk seçimi)"
  },
  canvas: {
    dropHint: "Ekran görüntünüzü veya videonuzu buraya sürükleyip bırakın ya da tıklayın",
    screenshotAlt: "Yüklenen ekran görüntüsü",
    effectPreviewAlt: "Sahne efekti önizlemesi"
  },
  dialogs: {
    newSession: {
      title: "Yeni oturum başlatılsın mı?",
      body: "Yüklenen görseller ve sohbetler dahil mevcut tüm çalışmanız silinecek. Bu işlem geri alınamaz.",
      confirm: "Her şeyi sıfırla"
    },
    unsaved: {
      title: "Kaydedilmemiş değişiklikler",
      bodyOpenProject: "Mevcut çalışmanızda kaydedilmemiş değişiklikler var. \"{name}\" projesini açmadan önce kaydetmek ister misiniz?",
      bodyOpenAnother: "Mevcut çalışmanızda kaydedilmemiş değişiklikler var. Başka bir proje açmadan önce kaydetmek ister misiniz?",
      bodyNewSession: "Mevcut çalışmanızda kaydedilmemiş değişiklikler var. Yeni bir oturum başlatmadan önce kaydetmek ister misiniz?",
      dontSave: "Kaydetme"
    }
  },
  settings: {
    title: "Ayarlar",
    subtitle: "Düzenleyicinin görünümünü ayarlayın; diğer tercihler zamanla burada yer alacak.",
    reopenTutorial: "Eğitimi yeniden aç",
    workflow: {
      title: "Çalışma akışı",
      body: "Rehberli yardım ve araya girmeyen kısayollarla düzenleyiciyi kolayca öğrenin.",
      viewShortcuts: "Klavye kısayollarını gör",
      showNavigator: "Gezgin önizlemesini göster"
    },
    language: {
      body: "Sitenin tamamı için dil seçin. Seçiminiz bu tarayıcıda hatırlanır."
    },
    guides: {
      title: "Akıllı kılavuzlar",
      body: "Katmanları sürüklerken Photoshop tarzı mıknatıslı yaslamayı, hizalama kılavuzlarını ve eşit aralık kılavuzlarını yönetin.",
      enable: "Akıllı kılavuzları ve yaslamayı etkinleştir",
      strength: "Yaslama gücü: {px} px",
      hint: "Serbestçe taşımak istediğinizde akıllı kılavuzları buradan kapatın."
    },
    sharing: {
      title: "Paylaşım",
      body: "Başarılı bir dışa aktarma veya yüklemeden sonra düzenleyicinin uygulamayı paylaşmayı önerip önermeyeceğini seçin.",
      enable: "Dışa aktarma veya yüklemeden sonra paylaşmayı öner",
      hint: "Bunu istediğiniz zaman buradan yeniden açabilirsiniz."
    },
    themes: {
      presetsTitle: "Hazır temalar",
      presetsBody: "Tüm düzenleyicinin görünümünü yerleşik stiller arasında değiştirin.",
      descriptions: {
        default: "Alışık olduğunuz Screenshot Magician görünümü, artık koyu sürümüyle.",
        steel: "Temiz bir stüdyo havasında soğuk mavi-gri tonlar.",
        ember: "Turuncu vurgulu sıcak, editoryal tonlar.",
        aurora: "Kontrol odası havası için canlı neon vurgular.",
        dracula: "Dracula paletinden esinlenen, mor ağırlıklı karanlık bir kontrast.",
        solarized: "Solarized açık ve koyudan esinlenen dengeli klasik tonlar.",
        nord: "Sakin ve teknik havada yumuşak kutup renkleri."
      },
      customTitle: "Özel temalar",
      customBody: "Kendi stilinizi oluşturun, yerel olarak kaydedin ve diğer kullanıcılarla paylaşın.",
      name: "Tema adı",
      colors: {
        background: "Arka plan",
        surface: "Yüzey",
        surfaceVariant: "İkincil yüzey",
        primary: "Birincil",
        secondary: "İkincil"
      },
      useActive: "Etkin temayı kullan",
      saveCustom: "Özel temayı kaydet",
      savedTitle: "Kayıtlı özel temalar",
      savedOn: "Kaydedilme: {date}",
      noneSaved: "Henüz kayıtlı özel tema yok.",
      shareTitle: "Tema paylaşımı",
      shareBody: "Mevcut temanızı JSON olarak dışa aktarın veya başkasının oluşturduğu bir temayı içe aktarın.",
      exportTitle: "Mevcut temayı dışa aktar",
      generateJson: "Tema JSON'u oluştur",
      importTitle: "Paylaşılan temayı içe aktar",
      importPlaceholder: "Paylaşılan tema JSON'unu buraya yapıştırın",
      import: "Temayı içe aktar"
    },
    hosting: {
      title: "Görsel barındırma",
      body: "Mevcut ekran görüntüsünü ImgBB hesabınıza yükleyin ve forumda paylaşmak için doğrudan bağlantıyı kopyalayın.",
      getKeyFrom: "ImgBB API anahtarınızı şuradan alın:",
      steps: "O sayfayı açın, gerekirse giriş yapın, API anahtarınızı kopyalayıp buraya yapıştırın.",
      apiKey: "ImgBB API anahtarı",
      keyNote:
        "Bu anahtar, bu cihazdaki tarayıcının yerel depolamasında kalır. Bir Imgur hesabına yükleme yapmak sunucu tarafında bir OAuth adımı gerektireceğinden, bu ilk sürüm yalnızca ImgBB kullanır.",
      openApiPage: "ImgBB API sayfasını aç",
      uploadCurrent: "Mevcut ekran görüntüsünü yükle",
      copyLast: "Son bağlantıyı kopyala",
      lastLink: "Son yüklenen doğrudan bağlantı",
      lastLinkPlaceholder: "Bu alanı doldurmak için bir ekran görüntüsü yükleyin"
    },
    other: {
      title: "Diğer ayarlar",
      body: "Araç geliştikçe daha fazla varsayılan ayar ve erişilebilirlik seçeneği burada yer alacak."
    }
  },
  project: {
    saveTitle: "Projeyi kaydet",
    createTitle: "Proje oluştur",
    name: "Proje adı",
    storageNote:
      "Projeler, mevcut görsel ve tüm sohbet katmanları dahil olmak üzere bu cihazda, bu tarayıcıda yerel olarak saklanır.",
    saveAsNew: "Yeni olarak kaydet",
    listTitle: "Projeler",
    importFile: ".ssmag içe aktar",
    newSave: "Yeni proje olarak kaydet",
    current: "Mevcut proje:",
    importExportNote:
      "Dışa aktarılmış .ssmag dosyalarını bu tarayıcıya aktarın veya kayıtlı bir projeyi başka bir cihaza taşımak için dışa aktarın.",
    loading: "Projeler yükleniyor...",
    updatedAt: "Güncellendi: {date}",
    exportFile: ".ssmag dosyası olarak dışa aktar",
    none: "Henüz kayıtlı proje yok. Oluşturmak için düzenleyicinin mevcut durumunu kaydedin.",
    deleteTitle: "Proje silinsin mi?",
    deleteBody: "{name} tarayıcının yerel depolamasından kalıcı olarak silinecek.",
    thisProject: "Bu proje",
    deleteNote: "Projeyi daha önce bir .ssmag dosyasına aktarmadıysanız bu işlem geri alınamaz.",
    importedName: "İçe aktarılan proje",
    defaultName: "Proje {n}",
    status: {
      saving: "Yerel olarak otomatik kaydediliyor...",
      saved: "Bu tarayıcıya otomatik kaydedildi",
      error: "Otomatik kaydetme başarısız oldu. Yeniden denemek için Projeyi kaydet'i kullanın.",
      unsavedAutosave: "Kaydedilmemiş değişiklikler var. Otomatik kaydetme bu projeyi birazdan güncelleyecek.",
      unsaved: "Kaydedilmemiş değişiklikler var.",
      savedLocal: "Bu tarayıcıya yerel olarak kaydedildi",
      notSaved: "Bu çalışmayı saklamak için Projeyi kaydet'i kullanın"
    }
  },
  effects: {
    title: "Görsel efektleri",
    subtitle: "Tuvali ayarlarken bu paneli açık tutun.",
    activeCount: "{n} etkin",
    clearAll: "Tümünü kaldır",
    intro:
      "Son havayı vermek için ekran görüntüsünün üzerine doku ve bitiş katmanları ekleyin. Temel görsel her zaman etkilenir; her görsel katmanı kendi katman ayarlarından dahil edilebilir veya hariç tutulabilir.",
    reroll: "Yeni doku deseni oluştur",
    presets: {
      "film-grain": {
        name: "Film greni",
        description: "Ham, sinematik bir görünüm için ince tek renkli gren ekler."
      },
      inverse: {
        name: "Ters çevir",
        description: "Ekran görüntüsünün renklerini tersine çevirir: koyu tonlar açık, açık tonlar koyu olur."
      },
      darken: {
        name: "Karart",
        description: "Tüm ışıkları bastırmadan dumanlı, koyu bir perde ekler."
      },
      "dust-scratches": {
        name: "Toz ve çizikler",
        description: "Eski fotoğraf görünümü için toz zerreleri ve ince çizikler ekler."
      },
      vignette: {
        name: "Vinyet",
        description: "Dikkati merkeze çekmek için kenarları karartır."
      },
      scanlines: {
        name: "Tarama çizgileri",
        description: "TV yayını havası için hafif yatay çizgiler ekler."
      },
      vhs: {
        name: "VHS",
        description: "Kaset görünümü için izleme paraziti, renk kayması, tarama çizgileri ve bant kiri ekler."
      },
      cctv: {
        name: "Güvenlik kamerası",
        description:
          "Görseli tarama çizgileri, parazit ve ayarlanabilir lens bükülmesiyle yüksek kontrastlı siyah beyaz güvenlik kamerası görüntüsüne dönüştürür.",
        amountLabel: "Lens bükülmesi"
      }
    }
  },
  colors: {
    title: "Seçimi renklendir",
    body: "Sohbet düzenleyicide seçili metne elle bir renk uygulayın.",
    defaultSwatches: "Varsayılan renkler",
    customSwatches: "Özel renkler",
    noCustom: "Henüz özel renk yok.",
    customColor: "Özel renk",
    saveSwatch: "Rengi kaydet",
    removeOverride: "Elle verilen rengi kaldır",
    customSwatch: "Özel renk",
    defaultSwatch: "Varsayılan renk",
    usage: {
      standardText: "Standart sohbet metni",
      infoBody: "Bilgi ve uyarı mesajı metni",
      blackBars: "Siyah şeritler ve koyu vurgular",
      radio: "Telsiz mesajları",
      cellphone: "Telefon metni",
      carChat: "Araç içi sohbet",
      governmentChat: "Devlet sohbeti / g)",
      speech: "Normal konuşma ve bağırma",
      roleplayAction: "Rol yapma eylem satırları",
      whispers: "Fısıltılar",
      money: "Alınan / ödenen para",
      paymentMarkers: "Ödeme ve telefon işaretleri",
      success: "Başarı mesajları",
      lowChat: "Alçak sesli sohbet",
      exclamationMarkers: "[!] işaretleri",
      infoMarkers: "[INFO] ve [ALERT] işaretleri",
      gymMarkers: "[GYM] işaretleri",
      advertisements: "Reklamlar",
      privateMessages: "Özel mesajlar (PM)",
      ooc: "Karakter dışı sohbet (OOC)",
      megaphone: "Megafon",
      microphone: "Mikrofon",
      intercom: "Diafon",
      ckText: "CK metni (karakter ölümü)",
      ckMarker: "CK işareti (karakter ölümü)"
    }
  },
  share: {
    headlineUpload: "Görsel bağlantınız kopyalandı. Uygulamayı da paylaşmak ister misiniz?",
    headlineExport: "Dışa aktarma tamamlandı. Uygulamayı da paylaşmak ister misiniz?",
    bodyUpload: "Bu yükleme size zaman kazandırdıysa, Screenshot Magician'ı hâlâ Photoshop'la uğraşan birine önerin.",
    bodyExport: "Bu dışa aktarma size zaman kazandırdıysa, Screenshot Magician'ı hâlâ Photoshop'la uğraşan birine önerin.",
    snippetShort: "Screenshot Magician, GTA World ekran görüntülerimde bana çok zaman kazandırdı: {url}",
    snippetForum: "Screenshot Magician ile hazırlandı.\nGTA World ekran görüntüleri için Photoshop'tan çok daha hızlı.\n{url}",
    snippetCasual:
      "GTA World ekran görüntülerim için Screenshot Magician kullanıyorum ve bu tür işler için Photoshop'tan çok daha hızlı: {url}",
    chooseMessage: "Paylaşılacak bir mesaj seçin",
    styles: {
      short: "Kısa",
      casual: "Samimi",
      forum: "Forum"
    },
    messageLabel: "Paylaşım mesajı",
    linkNote: "Bağlantı, arkadaşlarınızın hemen deneyebilmesi için Screenshot Magician'a yönlendirir.",
    copyAppLink: "Uygulama bağlantısını kopyala",
    copyMessage: "Mesajı kopyala"
  },
  review: {
    title: "Screenshot Magician işinize yarıyor gibi görünüyor",
    subtitle: "Size zaman kazandırdıysa, kısa bir değerlendirme diğer oyunculara denemeye değer olduğunu gösterir.",
    exports: "dışa aktarma",
    projectSaves: "proje kaydı",
    sessions: "oturum",
    noPressure: "Hiçbir zorunluluk yok. Şu an uygun değilse, tekrar sormadan önce uzun bir süre bekleyeceğiz.",
    dontAskAgain: "Bir daha değerlendirme isteme",
    later: "Belki sonra",
    open: "Değerlendirme sayfasını aç"
  },
  video: {
    frames: "{n} kare | {n} kare",
    window: "Aralık {start} sn - {end} sn ({zoom}x)",
    reanchor: "Video kontrollerini yeniden sabitle",
    moveControlsTop: "Kontrolleri üste taşı",
    moveControlsBottom: "Kontrolleri alta taşı",
    exportGif: "Seçili aralığı GIF olarak dışa aktar",
    exportWebp: "Seçili aralığı animasyonlu WebP olarak dışa aktar",
    expand: "Video kontrollerini genişlet",
    collapse: "Video kontrollerini daralt",
    panEarlier: "Geriye kaydır",
    panLater: "İleriye kaydır",
    zoomIn: "Yakınlaştır",
    zoomOut: "Uzaklaştır",
    focusSelection: "Seçime odaklan",
    showFull: "Videonun tamamını göster",
    playPreview: "Seçim önizlemesini oynat",
    pausePreview: "Seçim önizlemesini duraklat",
    fps: "FPS",
    colors: "Renkler",
    gifMode: "GIF modu",
    gifModes: {
      stable: "Kararlı",
      detailed: "Ayrıntılı",
      crisp: "Keskin"
    }
  },
  notices: {
    chooseMedia: "Bir görsel veya video dosyası seçin.",
    overlayAddFailed: "\"{name}\" görsel katmanı olarak eklenemedi.",
    chatFileFailed: "\"{name}\" sohbet dosyası olarak okunamadı.",
    projectNotFound: "Dışa aktarılacak proje bulunamadı.",
    projectExported: "\"{name}\" bir .ssmag dosyası olarak dışa aktarıldı.",
    projectExportFailed: "Bu proje şu anda dışa aktarılamıyor.",
    unsupportedProject: "Desteklenmeyen proje dosyası biçimi.",
    projectImported: "\"{name}\" başarıyla içe aktarıldı.",
    addMediaFirst: "Dışa aktarmadan önce bir görsel veya video ekleyin.",
    videoLoopFailed: "Seçili video aralığı döngüye alınamadı.",
    videoLoadFailed: "Tarayıcı bu videoyu yükleyemedi. MP4/H.264 veya WebM deneyin.",
    videoFrameFailed: "Bu karenin önizlemesi gösterilemedi.",
    videoPlayFailed: "Seçili video aralığı oynatılamadı.",
    importVideoForGif: "GIF dışa aktarmadan önce bir video içe aktarın.",
    importVideoForWebp: "Animasyonlu WebP dışa aktarmadan önce bir video içe aktarın.",
    videoStillLoading: "Video hâlâ yükleniyor. Birazdan tekrar deneyin.",
    gifExported: "GIF başarıyla dışa aktarıldı.",
    gifExportFailed: "GIF şu anda dışa aktarılamıyor.",
    webpUnsupported: "Bu tarayıcı tuvalden WebP oluşturamıyor.",
    webpExported: "Animasyonlu WebP başarıyla dışa aktarıldı.",
    webpExportFailed: "Animasyonlu WebP şu anda dışa aktarılamıyor.",
    reviewTabBlocked: "Tarayıcınız değerlendirme sekmesini engelledi. Değerlendirme bırakmak istediğinizde ana sayfayı açın.",
    appLinkCopied: "Uygulama bağlantısı panoya kopyalandı.",
    appLinkCopyFailed: "Uygulama bağlantısı şu anda kopyalanamıyor.",
    shareMessageCopied: "Paylaşım mesajı panoya kopyalandı.",
    shareMessageCopyFailed: "Paylaşım mesajı şu anda kopyalanamıyor.",
    nativeShareUnavailable: "Bu tarayıcıda yerel paylaşım kullanılamıyor.",
    shareSheetFailed: "Paylaşım menüsü şu anda açılamıyor.",
    screenshotExported: "Ekran görüntüsü başarıyla dışa aktarıldı.",
    screenshotExportFailed: "Ekran görüntüsü şu anda dışa aktarılamıyor.",
    uploadFirst: "Doğrudan bağlantısını kopyalamak için önce bir görsel yükleyin.",
    directLinkCopied: "Görselin doğrudan bağlantısı panoya kopyalandı.",
    directLinkCopyFailed: "Yüklenen görselin bağlantısı kopyalanamadı.",
    imgbbKeyMissing: "Yüklemeden önce Ayarlar'a ImgBB API anahtarınızı ekleyin.",
    imgbbUploaded: "ImgBB'ye yüklendi ve doğrudan bağlantı kopyalandı.",
    imgbbUploadFailed: "Ekran görüntüsü şu anda ImgBB'ye yüklenemiyor.",
    imgbbRejected: "ImgBB yükleme isteğini reddetti.",
    imgbbKeyRejected: "ImgBB API anahtarını reddetti.",
    imgbbUnavailable: "ImgBB şu anda kullanılamıyor.",
    imgbbNotAccepted: "Görsel barındırma servisi yüklemeyi kabul etmedi.",
    clipboardUnavailable: "Bu tarayıcıda panoya erişim kullanılamıyor.",
    demoLoaded: "Eğitim için bir demo projesi yüklendi.",
    chatMoveOn: "Sohbet taşıma modu açık. Sohbeti sürükleyin veya ok tuşlarıyla kaydırın.",
    demoCensored: "Demo cümlesine siyah şerit uygulandı.",
    demoPolished: "Vinyet eklendi ve demo görsel katmanı seçildi.",
    demoReady: "Demo projesi hazır. İstediğiniz zaman kaydedin veya dışa aktarın.",
    projectsLoadFailed: "Kayıtlı projeleriniz şu anda yüklenemiyor.",
    projectOpenFailed: "Bu proje şu anda açılamıyor.",
    autosaveFailed: "Otomatik kaydetme başarısız oldu. Projeyi yeniden kaydetmeyi deneyin.",
    projectSaveFailed: "Bu proje şu anda kaydedilemiyor.",
    projectDeleteFailed: "Bu proje şu anda silinemiyor.",
    sessionSaveFailed: "Bu tarayıcıda oturum kurtarma güncellenemedi.",
    sessionRestoreFailed: "Önceki oturumunuz bu tarayıcıda geri yüklenemedi.",
    sessionCorrupt: "Kayıtlı bir düzenleyici oturumu bulundu ancak geri yüklenemedi.",
    leaveUnsaved: "Bu sayfadan ayrılırsanız kaydedilmemiş çalışmanız kaybolacak. Devam etmek istediğinize emin misiniz?"
  },
  chat: {
    chatLayers: "Sohbet katmanları",
    newChat: "Yeni sohbet",
    lineCount: "{n} satır | {n} satır",
    lineLabel: "Satır {line}",
    showLayer: "Bu sohbet katmanını göster",
    hideLayer: "Bu sohbet katmanını gizle",
    lockLayer: "Bu sohbet katmanını kilitle",
    unlockLayer: "Bu sohbet katmanının kilidini aç",
    duplicateLayer: "Bu sohbet katmanını çoğalt",
    deleteLayer: "Bu sohbet katmanını sil",
    emptyHint: "İlk taşınabilir sohbet katmanınızı oluşturmak için bir chatlog işleyin.",
    editSelected: "Seçili sohbeti düzenle",
    newDraft: "Yeni sohbet taslağı",
    selected: "Seçili",
    unparsed: "İşlenmedi",
    placeholderEdit: "Seçili sohbet katmanını düzenleyin, güncellemek için İşle'ye tıklayın veya Ctrl+Enter'a basın.",
    placeholderNew: "Yeni bir chatlog'u buraya yapıştırın, yeni katman olarak eklemek için İşle'ye tıklayın veya Ctrl+Enter'a basın.",
    censorMap: "Etkin sansür haritası",
    censorMapAria: "Seçili sohbetteki etkin sansürlü alanlar",
    censoredSelections: "Sansürlenen seçimler",
    censoredSelectionsHint: "Neyin gizlendiğini kontrol edin ve dilediğiniz öğeyi doğrudan bu listeden kaldırın.",
    noCensoring: "Bu sohbete henüz sansür uygulanmadı. Eklemek için yukarıdan metin seçin.",
    jumpToCensor: "Bu sansürlü metne git",
    removeCensor: "Bu sansürü kaldır",
    clear: "Temizle",
    update: "Güncelle",
    parse: "İşle",
    defaultLayerName: "Chatlog {n}",
    censorLabel: "Satır {line} · {type}"
  },
  tutorial: {
    stepOf: "Adım {step} / {total}",
    tried: "Denendi",
    tryIt: "Deneyin",
    yourMove: "Sıra sizde",
    goToStep: "Eğitimin {step}. adımına git",
    skip: "Atla",
    back: "Geri",
    next: "İleri",
    finish: "Bitir",
    demoProjectName: "Eğitim demosu",
    demoBadgeName: "Demo rozeti",
    demoChatName: "Demo sohbet taslağı",
    steps: {
      demo: {
        title: "Bir demo sahnesi oluşturun",
        description: "Gerçek çalışmanızı riske atmadan düzenleyiciyi denemek için bir demo projesiyle başlayın.",
        actionLabel: "Demo projesini yükle",
        completionHint: "Düzenleyicide bir temel ekran görüntüsü, bir sohbet taslağı ve bir görsel katmanı belirecek.",
        task: "Demo projesini yükleyin, ardından tuvale ve katman panellerine göz atın."
      },
      parse: {
        title: "Bir sohbet katmanı işleyin",
        description: "Sohbet düz metin olarak başlar. İşlendiğinde, ekran görüntüsünün üzerinde taşıyabileceğiniz biçimlendirilmiş bir katmana dönüşür.",
        actionLabel: "Demo sohbetini işle",
        completionHint: "Demo sohbeti bir katmana dönüşür ve GTA World renkleri otomatik olarak uygulanır.",
        task: "Sohbet katmanını oluşturmak için İşle'yi veya Ctrl+Enter'ı kullanın."
      },
      move: {
        title: "Taşıyın ve boyutlandırın",
        description:
          "Araç çubuğundaki vurgulanan düğmeyle sohbet taşımayı açın veya tuvaldeki sohbete doğrudan çift tıklayın. Ardından sürükleyin, fare tekerleğiyle boyutlandırın ya da ok tuşlarıyla kaydırın.",
        actionLabel: "Sohbet taşımayı aç",
        completionHint:
          "Sohbet taşıma düğmesinde kilitli mesaj simgesi bulunur. Sohbete çift tıklamak, tuvalden açmanın en hızlı yoludur.",
        task: "Sohbet taşımayı açın ve katmanı istediğiniz yere biraz kaydırın."
      },
      censor: {
        title: "Hassas metinleri sansürleyin",
        description:
          "Sohbet düzenleyicide metin seçin, ardından sansür seçenekleriyle şerit, bulanıklık veya görünmez metin kullanarak gizleyin.",
        actionLabel: "Demo cümlesini sansürle",
        completionHint: "Bir demo cümlesine siyah şerit uygulanır ve sansür listesinde görünür.",
        task: "Vurgulanan demo cümlesine sansür uygulayın."
      },
      polish: {
        title: "Son dokunuşları yapın",
        description: "Efektler ve görsel katmanları, ekran görüntüsünü düz değil bitmiş gösterir.",
        actionLabel: "Demo son dokunuşlarını ekle",
        completionHint: "Katman kontrollerini görebilmeniz için bir vinyet efekti ve demo görsel katmanı etkinleştirilir.",
        task: "Görsel katmanları listesini ve efekt göstergesini inceleyin."
      },
      finish: {
        title: "Demoyu bitirin",
        description:
          "Artık düzenleyicide eksiksiz bir demo kompozisyonunuz var. Hazır olduğunuzda proje olarak kaydedin veya PNG olarak dışa aktarın.",
        actionLabel: "Demoyu hazır olarak işaretle",
        completionHint: "Denemeye devam edebilmeniz için demo, kaydedilmemiş bir proje olarak düzenleyicide kalır.",
        task: "Eğitimi bitirin ve düzenlemeye devam edin ya da demoyu kaydedin/dışa aktarın."
      }
    }
  },
  shortcuts: {
    title: "Klavye kısayolları",
    subtitle: "Çalıştığınız yerden ayrılmadan daha hızlı düzenleyin.",
    footer: "Ok tuşlarıyla kaydırma ve +/- ile yakınlaştırma, hangi sürükleme modu açıksa ona uygulanır.",
    groups: {
      project: "Proje",
      canvas: "Tuval",
      chat: "Sohbet katmanı",
      guides: "Kılavuzlar"
    },
    items: {
      openShortcuts: "Klavye kısayollarını aç",
      saveProject: "Projeyi kaydet",
      undo: "Geri al",
      redo: "Yinele",
      redoAlt: "Yinele (alternatif)",
      nudgeImage: "Etkin görsel katmanını biraz kaydır",
      largeNudgeImage: "Etkin görsel katmanını daha çok kaydır",
      zoomImage: "Etkin görsel katmanını yakınlaştır",
      updateChat: "Seçili sohbeti güncelle veya oluştur",
      nudgeChat: "Etkin sohbet katmanını biraz kaydır",
      largeNudgeChat: "Etkin sohbet katmanını daha çok kaydır",
      zoomChat: "Etkin sohbet katmanını yakınlaştır",
      clearFormatting: "Seçimdeki sansürü veya rengi kaldır",
      snapGuides: "Tuval ve katman hizalama kılavuzlarına yasla",
      spacingGuides: "Yakın nesneler arasında eşit aralık kılavuzlarını göster"
    },
    keyNames: {
      arrows: "Ok tuşları",
      delete: "Delete",
      drag: "Sürükle"
    }
  },
  home: {
    hero: {
      titleStart: "Screenshot",
      titleAccent: "Magician",
      lead: "Güçlü düzenleyicimizle ekran görüntülerinizi kusursuz kompozisyonlara dönüştürün. GTA World için özel olarak tasarlandı.",
      tagline: "Photoshop'u bırakın. Zaman kazanın. Daha iyi sonuçlar alın.",
      getStarted: "Başlayın",
      leaveReview: "Değerlendirme bırakın",
      seeReviews: "Değerlendirmeleri ve istatistikleri gör"
    },
    trust: {
      averageReview: "Ortalama puan",
      new: "Yeni",
      communityReviews: "Topluluk değerlendirmeleri",
      beFirst: "İlk siz olun",
      imagesExported: "Dışa aktarılan görseller"
    },
    featured: {
      title: "Kullanıcılar ne diyor",
      averageRating: "Ortalama {rating}/5",
      from: "Öne çıkan değerlendirme: {name}",
      readMore: "Daha fazla değerlendirme oku"
    },
    features: {
      title: "Neden geçmelisiniz?",
      subtitle: "İhtiyacınız olan her şey, olmayan hiçbir şey",
      items: {
        saveHours: {
          title: "Saatler kazanın",
          description: "Photoshop'ta dakikalar süren iş burada 30 saniye sürer. Katman yok, karmaşık araç yok."
        },
        chatStyling: {
          title: "Anında sohbet stili",
          description: "GTA World sohbet renkleri otomatik algılanır ve biçimlendirilir. Elle renk seçmeye son."
        },
        oneClick: {
          title: "Tek tıkla işlemler",
          description: "Basit tıklama ve sürüklemelerle sansürleyin, yerleştirin ve boyutlandırın. Maske yok, karmaşık araç yok."
        },
        quickExport: {
          title: "Hızlı dışa aktarma",
          description: "Kusursuz ekran görüntülerini saniyeler içinde dışa aktarın. Birden fazla dosya kaydetmek, biçim dönüştürmek yok."
        }
      }
    },
    reviews: {
      title: "Topluluk değerlendirmeleri",
      subtitle: "Forum ekran görüntüleri için Screenshot Magician kullananlardan kısa yorumlar.",
      summary: "{n} değerlendirmeden {rating}/5 | {n} değerlendirmeden {rating}/5",
      beFirst: "İlk değerlendirmeyi siz bırakın",
      loading: "Değerlendirmeler yükleniyor...",
      starsAria: "5 üzerinden {n} yıldız",
      empty: "Henüz değerlendirme yok. İlkini siz bırakın ve yeni kullanıcıların düzenleyiciyi gönül rahatlığıyla denemesine yardımcı olun.",
      unavailableTitle: "Değerlendirmeler kullanılamıyor",
      unavailableText: "Değerlendirmelerin yüklenmesi ve gönderilmesi için sunucunun çalışıyor olması gerekir.",
      recently: "Yakın zamanda"
    },
    reviewForm: {
      title: "Kısa bir değerlendirme bırakın",
      subtitle: "Yorumunuz ana sayfada görünmeden önce onay sırasına girer.",
      username: "Kullanıcı adı",
      rating: "Puan",
      quoteLabel: "Screenshot Magician'ın size en çok ne faydası oldu?",
      hint: "Kısa, net ve faydalı olsun. Onaylanan değerlendirmeler ana sayfada gösterilir.",
      submit: "Değerlendirmeyi gönder",
      incomplete: "Başkalarının neyin işinize yaradığını bilmesi için kullanıcı adınızı ve kısa bir değerlendirme ekleyin.",
      submitted: "Değerlendirmeniz için teşekkürler. Onay için gönderildi.",
      failed: "Değerlendirmeniz şu anda kaydedilemedi."
    },
    stats: {
      title: "Canlı topluluk istatistikleri",
      subtitle: "Uygulama sunucusundan gelen gerçek kullanım verileri, otomatik güncellenir.",
      updated: "Güncellendi: {time}",
      offlineTitle: "İstatistikler çevrimdışı",
      offlineText: "Canlı istatistiklerin bu sayıları gösterebilmesi için sunucunun çalışıyor olması gerekir.",
      cards: {
        uniqueUsers: { title: "Tekil kullanıcılar (toplam)", caption: "Uygulamanın şimdiye kadar kaydettiği tekil ziyaretçiler" },
        imagesExported: { title: "Dışa aktarılan görseller", caption: "Düzenleyiciden tamamlanan PNG dışa aktarmaları" },
        activeNow: { title: "Şu an etkin", caption: "Son iki dakikada etkin olan ziyaretçiler" },
        uniqueExporters: { title: "Dışa aktaran kullanıcılar", caption: "En az bir görsel dışa aktarmış ziyaretçiler" },
        totalVisits: { title: "Toplam ziyaret", caption: "Uygulamada kaydedilen her oturum başlangıcı" },
        avgExports: { title: "Kullanıcı başına ort. dışa aktarma", caption: "Dışa aktarılan görsellerin tekil kullanıcılara oranı" }
      }
    },
    comparison: {
      title: "Kazanılan zaman",
      subtitle: "Düzenlemelerinizi dakikalarda değil saniyelerde bitirin",
      action: "İşlem",
      total: "Toplam süre",
      minutesRange: "{min}-{max} dk",
      seconds: "{n} sn",
      rows: {
        importPosition: "İçe aktarma ve yerleştirme",
        formatChat: "Sohbeti biçimlendirme",
        censor: "İçeriği sansürleme",
        export: "Dışa aktarma"
      }
    },
    support: {
      kicker: "İsteğe bağlı destek",
      title: "Screenshot Magician ücretsizdir ve öyle kalacak.",
      body: "Düzenleyici size zaman kazandırıyorsa ve barındırma ya da bakım masraflarına destek olmak isterseniz, maddi katkı için tek bağlantı Ko-fi'dir. Tamamen isteğe bağlıdır ve asla beklenmez.",
      button: "Ko-fi'de destek olun"
    }
  },
  footer: {
    kofi: "Ko-fi'de isteğe bağlı destek",
    terms: "Koşullar",
    privacy: "Gizlilik",
    changelog: "Değişiklik günlüğü",
    new: "Yeni",
    changelogEnglishOnly: "Sürüm notları yalnızca İngilizce olarak mevcuttur.",
    changeTypes: {
      new: "Yeni özellikler",
      improved: "İyileştirmeler",
      fixed: "Düzeltmeler",
      removed: "Kaldırılanlar",
      coming: "Yakında",
      known: "Bilinen sorunlar",
      other: "Değişiklikler"
    }
  },
  legal: {
    lastUpdated: "Son güncelleme: {date}",
    translationNotice:
      "Bu sayfa kolaylık sağlamak amacıyla sunulan bir çeviridir. İngilizce sürümle arasında fark olması durumunda İngilizce sürüm geçerlidir.",
    viaGithub: "GitHub üzerinden:",
    viaTwitter: "Twitter üzerinden:",
    terms: {
      title: "Kullanım koşulları",
      licenseIntro: "Aşağıdaki lisans metni orijinal İngilizce haliyle verilmiştir.",
      sections: {
        acceptance: {
          title: "Koşulların kabulü",
          intro:
            "Screenshot Magician'a erişerek ve kullanarak bu Kullanım Koşullarına bağlı kalmayı kabul etmiş olursunuz. Bu koşulları kabul etmiyorsanız lütfen hizmetimizi kullanmayın."
        },
        description: {
          title: "Hizmetin tanımı",
          intro:
            "Screenshot Magician; sohbet bindirme, sansürleme, görsel düzenleme, tarayıcıda proje kaydetme ve herkese açık toplu kullanım sayaçları gibi özelliklerle ekran görüntülerini düzenlemenizi ve geliştirmenizi sağlayan web tabanlı bir araçtır. Hizmet, hiçbir garanti verilmeksizin \"olduğu gibi\" ve \"mevcut olduğu sürece\" sunulur."
        },
        responsibilities: {
          title: "Kullanıcı sorumlulukları",
          intro: "Screenshot Magician'ı kullanarak şunları kabul edersiniz:",
          items: [
            "Hizmeti yürürlükteki tüm yasa ve düzenlemelere uygun şekilde kullanmak",
            "Güvenlik özelliklerini atlatmaya, devre dışı bırakmaya veya bunlara müdahale etmeye çalışmamak",
            "Hizmeti yasa dışı veya yetkisiz amaçlarla kullanmamak",
            "Hizmetle işlediğiniz tüm içeriklerin sorumluluğunu üstlenmek"
          ]
        },
        ip: {
          title: "Fikri mülkiyet",
          intro: "Screenshot Magician, MIT Lisansı ile yayımlanan açık kaynaklı bir yazılımdır. Bu şu anlama gelir:",
          items: [
            "Yazılımın kopyalarını özgürce kullanabilir, kopyalayabilir, değiştirebilir, birleştirebilir, yayımlayabilir, dağıtabilir, alt lisanslayabilir ve/veya satabilirsiniz",
            "Yazılımın tüm kopyaları veya önemli bölümleri telif hakkı bildirimini ve izin bildirimini içermelidir",
            "Yazılım, hiçbir garanti verilmeksizin \"olduğu gibi\" sunulur"
          ],
          outro:
            "Screenshot Magician'ın kaynak kodu açık olsa da marka unsurları ve ticari markaları SomniForge'a aittir ve ilgili marka yasalarıyla korunmaktadır."
        },
        license: {
          title: "MIT Lisansı"
        },
        content: {
          title: "Kullanıcı içeriği",
          intro:
            "Hizmetimizle işlediğiniz içeriklerin tüm hakları size aittir. İşlediğiniz hiçbir görseli, chatlog'u veya diğer içeriği sunucumuzda saklamaz ya da toplamayız. Görsel ve sohbet işleme tarayıcınızda yerel olarak gerçekleşir; ancak Gizlilik Politikamızda açıklandığı gibi sınırlı, takma adlı kullanım ve telemetri verileri toplayabiliriz."
        },
        liability: {
          title: "Sorumluluğun sınırlandırılması",
          intro:
            "Screenshot Magician, SomniForge veya işletmecileri, hizmetin kullanımından ya da kullanılamamasından doğan zararlardan hiçbir durumda sorumlu tutulamaz. Bunlar, sınırlı olmamak üzere şunları içerir:",
          items: ["Veri kaybı", "İş kesintisi", "Kişisel yaralanma", "Diğer her türlü zarar"]
        },
        modifications: {
          title: "Hizmette değişiklikler",
          intro:
            "Hizmeti, önceden haber vererek veya vermeden, geçici ya da kalıcı olarak değiştirme veya sonlandırma hakkımızı saklı tutarız. Hizmette yapılan herhangi bir değişiklik, askıya alma veya sonlandırma nedeniyle size ya da üçüncü kişilere karşı sorumlu olmayacağız."
        },
        changes: {
          title: "Koşullarda değişiklikler",
          intro:
            "Bu Kullanım Koşullarını önceden haber vermeksizin istediğimiz zaman güncelleme veya değiştirme hakkımızı saklı tutarız. Değişikliklerden sonra hizmeti kullanmaya devam etmeniz, bu değişiklikleri kabul ettiğiniz anlamına gelir."
        },
        contact: {
          title: "İletişim bilgileri",
          intro: "Bu Kullanım Koşulları hakkında sorularınız varsa bizimle iletişime geçin:"
        }
      }
    },
    privacy: {
      title: "Gizlilik politikası",
      analyticsLinks:
        "Google'ın, Google Analytics tarafından bu siteye yaptığınız ziyaretler hakkında toplanan bilgileri kullanma ve paylaşma yetkisi {terms} ve {policy} ile sınırlıdır. Tarayıcınızda çerezleri devre dışı bırakarak veya {optout} yükleyerek Google Analytics'in sizi sonraki ziyaretlerinizde tanımasını engelleyebilirsiniz.",
      analyticsTerms: "Google Analytics Kullanım Şartları",
      googlePrivacy: "Google Gizlilik Politikası",
      optOut: "Google Analytics Devre Dışı Bırakma Tarayıcı Eklentisini",
      sections: {
        introduction: {
          title: "Giriş",
          intro:
            "Screenshot Magician olarak gizliliğinizi ciddiye alıyoruz. Bu Gizlilik Politikası, hizmetimizi kullandığınızda bilgilerinizi nasıl topladığımızı, kullandığımızı ve koruduğumuzu açıklar. Screenshot Magician, MIT Lisansı ile yayımlanan açık kaynaklı bir yazılımdır ve gizliliğe olan bağlılığımız herkesin inceleyebileceği kaynak kodumuza yansımıştır."
        },
        notCollected: {
          title: "Toplamadığımız bilgiler",
          intro: "Screenshot Magician gizlilik gözetilerek tasarlanmıştır. Şunları toplamaz veya saklamayız:",
          items: [
            "Görselleriniz veya chatlog'larınız",
            "İçe aktardığınız chatlog'ların metin içeriği",
            "Uygulamanın kendisi aracılığıyla gerçek adınız, e-posta adresiniz veya hesap bilgileriniz gibi doğrudan kimlik belirleyici kişisel veriler",
            "Projelerinizin veya dışa aktardığınız ekran görüntülerinin istatistik sunucumuzdaki kopyaları"
          ],
          outro:
            "Tarayıcıdaki sınırlı depolama, hizmet telemetrisi ve üçüncü taraf analiz araçlarıyla ilgili ayrıntılar için aşağıdaki bölümlere bakın."
        },
        storage: {
          title: "Yerel depolama",
          intro: "Tarayıcı depolamasını (yerel depolama, oturum depolaması, çerezler ve IndexedDB) şu amaçlarla kullanırız:",
          items: [
            "Tercih ettiğiniz karakter adını kaydetmek",
            "Düzenleyicinin son durumunu hatırlamak",
            "Tuval boyutlarını kaydetmek",
            "Projeleri ve düzenleyici oturumlarını tarayıcınızda yerel olarak saklamak",
            "Eğitim, ayar, tema, dil ve arayüz tercihlerinizi hatırlamak",
            "Canlı kullanım istatistikleri için kullanılan takma adlı ziyaretçi ve oturum kimliklerini saklamak"
          ],
          outro:
            "Bu verilerin çoğu yalnızca tarayıcınızda kalır. Canlı istatistiklere ait ziyaretçi ve oturum kimlikleri; ziyaretleri, etkin oturumları ve dışa aktarmaları saymak için sunucumuza da gönderilir, ancak görsellerinizin veya sohbetlerinizin içeriği saklanmaz."
        },
        testimonials: {
          title: "Herkese açık değerlendirmeler",
          intro:
            "Web sitesi üzerinden değerlendirme göndermeyi seçerseniz, girdiğiniz bilgiler sunucumuzda saklanabilir ve ana sayfada herkese açık olarak gösterilebilir. Bunlar şunları içerebilir:",
          items: [
            "Belirttiğiniz kullanıcı adı",
            "Yıldız puanınız ve yazılı değerlendirmeniz",
            "Tekrarlanan gönderimleri sınırlamak için kullanılan takma adlı bir ziyaretçi kimliği"
          ],
          outro:
            "Yalnızca herkese açık olmasında sakınca görmediğiniz bilgileri gönderin. Değerlendirmeler, proje hakkında herkese açık geri bildirim olarak tasarlanmıştır."
        },
        imageProcessing: {
          title: "Görsel işleme",
          intro:
            "Tüm görsel işlemleri tarayıcınızda yerel olarak gerçekleşir. Görselleriniz ve chatlog'larınız hiçbir sunucuya yüklenmez ve tamamen cihazınızda kalır."
        },
        telemetry: {
          title: "Hizmet telemetrisi ve canlı kullanım istatistikleri",
          intro:
            "Canlı topluluk istatistiklerini sağlamak ve ürünün nasıl kullanıldığını anlamak için sınırlı, takma adlı kullanım bilgilerini kaydeden hafif bir sunucu hizmeti işletiyoruz. Bu telemetri şunları içerebilir:",
          items: [
            "Tarayıcınızın oluşturduğu takma adlı ziyaretçi ve oturum kimlikleri",
            "Etkin kullanıcıları tahmin etmek için kullanılan oturum başlangıçları ve son etkinlik zaman damgaları",
            "Etkinliğin ana sayfada mı yoksa düzenleyicide mi gerçekleştiği gibi sayfa yolu bilgileri",
            "Tamamlanan görsel dışa aktarma sayıları",
            "Tekil ziyaretçiler, ziyaretler, dışa aktaran kullanıcılar ve dışa aktarmalar gibi toplu sayılar"
          ],
          outro:
            "Bu telemetri, operasyonel izleme ve herkese açık toplu sayaçlar için kullanılır. Görsel dosyalarınızı, chatlog'larınızı veya dışa aktardığınız ekran görüntülerini yüklemek ya da incelemek için kullanılmaz."
        },
        analytics: {
          title: "Analiz",
          intro:
            "Hizmetimizin nasıl kullanıldığını anlamak ve kullanıcı deneyimini iyileştirmek için Google Analytics kullanıyoruz. Google Analytics şu gibi bilgileri toplar:",
          items: [
            "Kullanıcıların siteyi ne sıklıkla ziyaret ettiği",
            "Ziyaretlerinde hangi sayfalara gittikleri",
            "Sitemize gelmeden önce hangi siteleri kullandıkları",
            "Yaklaşık coğrafi konum",
            "Tarayıcı ve cihaz bilgileri"
          ],
          outro:
            "Google Analytics yalnızca ziyaret ettiğiniz gün size atanan IP adresini toplar; adınızı veya diğer kimlik bilgilerinizi toplamaz. Google Analytics ile toplanan bilgileri kişisel olarak tanımlanabilir bilgilerle birleştirmeyiz. Google Analytics, bir sonraki ziyaretinizde sizi tekil kullanıcı olarak tanımak için tarayıcınıza kalıcı bir çerez yerleştirse de bu çerezi Google dışında kimse kullanamaz."
        },
        thirdParty: {
          title: "Üçüncü taraf hizmetleri",
          intro:
            "Yukarıda açıklanan Google Analytics dışında, web sitemiz üçüncü taraf sitelere veya hizmetlere bağlantılar içerebilir. Bu harici sitelerin gizlilik uygulamalarından veya içeriğinden sorumlu değiliz."
        },
        children: {
          title: "Çocukların gizliliği",
          intro:
            "Hizmetimiz 13 yaşından küçük çocuklara yönelik değildir. 13 yaşından küçük çocuklara ait kişisel bilgileri bilerek toplamaz veya saklamayız."
        },
        changes: {
          title: "Bu politikadaki değişiklikler",
          intro:
            "Bu Gizlilik Politikasını zaman zaman güncelleyebiliriz. Değişiklikleri, yeni Gizlilik Politikasını bu sayfada yayımlayarak ve \"Son güncelleme\" tarihini güncelleyerek duyururuz."
        },
        contact: {
          title: "Bize ulaşın",
          intro: "Bu Gizlilik Politikası hakkında sorularınız varsa bizimle iletişime geçin:"
        }
      }
    }
  }
};

export default tr;
