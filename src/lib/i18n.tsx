import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export type LangCode =
  | 'tr'
  | 'en'
  | 'de'
  | 'fr'
  | 'es'
  | 'pt'
  | 'ru'
  | 'zh'
  | 'ja'
  | 'ar'

export interface LangOption {
  code: LangCode
  label: string
  native: string
  dir?: 'rtl' | 'ltr'
}

export const LANGUAGES: readonly LangOption[] = [
  { code: 'tr', label: 'TR', native: 'Türkçe' },
  { code: 'en', label: 'EN', native: 'English' },
  { code: 'de', label: 'DE', native: 'Deutsch' },
  { code: 'fr', label: 'FR', native: 'Français' },
  { code: 'es', label: 'ES', native: 'Español' },
  { code: 'pt', label: 'PT', native: 'Português' },
  { code: 'ru', label: 'RU', native: 'Русский' },
  { code: 'zh', label: 'ZH', native: '中文' },
  { code: 'ja', label: 'JA', native: '日本語' },
  { code: 'ar', label: 'AR', native: 'العربية', dir: 'rtl' },
] as const

export interface Translation {
  title: string
  nav: {
    olnoz: string
    akis: string
    ses: string
    atolye: string
    install: string
    sectionsAria: string
    mobileAria: string
    backTop: string
    openMenu: string
    closeMenu: string
    langAria: string
  }
  hero: {
    headline: string
    sub: string
    copyAria: string
    copiedMsg: string
    exploreCta: string
    github: string
  }
  cells: {
    promptLabel: string
    placeholder: string
    micOn: string
    micOff: string
    micNote: string
    micError: string
    quantLabel: string
    quantUnit: string
    quantBits: string
    quantSource: string
  }
  showcase: {
    aria: string
    pause: string
    play: string
    expand: string
    leftMeta: string
    rightMeta: string
  }
  lightbox: {
    close: string
  }
  features: {
    headline: string
    sub: string
    card1Meta: string
    card1Aria: string
    card1Pause: string
    card1Play: string
    card1Expand: string
    items: [
      { title: string; desc: string },
      { title: string; desc: string },
      { title: string; desc: string },
    ]
    shellSpecs: [
      { key: string; val: string },
      { key: string; val: string },
      { key: string; val: string },
    ]
    memoryScope: string
    memoryDetails: [string, string, string]
  }
  voice: {
    headline: string
    subPrefix: string
    subBody: string
    sceneRight: string
    statusLabel: string
    prompts: { listening: string; paused: string; stopped: string }
    states: { listening: string; paused: string; stopped: string }
    shortcuts: [string, string, string, string, string]
    shortcutsAria: string
    presets: { calm: string; speech: string; peak: string }
    ampLabel: string
    ampAria: string
    togglePause: string
    toggleResume: string
    toggleStart: string
    stopBtn: string
    startBtn: string
  }
  cli: {
    headline: string
    sub: string
    cardTitle: string
    licenseBadge: string
    rows: [
      { label: string; copyMsg: string; aria: string },
      { label: string; copyMsg: string; aria: string },
      { label: string; copyMsg: string; aria: string },
    ]
    commandsWord: string
    browseCommands: string
  }
  palette: {
    title: string
    close: string
    closeAria: string
    searchPlaceholder: string
    searchAria: string
    categoriesAria: string
    categories: {
      all: string
      model: string
      session: string
      voice: string
      workflow: string
      system: string
    }
    emptyPrefix: string
    emptySuffix: string
    copyTooltip: string
    copyAriaSuffix: string
    copiedSuffix: string
  }
  atolye: {
    headline: string
    sub: string
    principles: [
      { label: string; value: string },
      { label: string; value: string },
      { label: string; value: string },
    ]
    cta: string
    note: string
    craft: [
      { title: string; tag: string; desc: string },
      { title: string; tag: string; desc: string },
      { title: string; tag: string; desc: string },
    ]
  }
  footer: {
    desc: string
    colPage: string
    colOlnoz: string
    colCollective: string
    colNav: string
    linkInstall: string
    linkFlow: string
    linkVoice: string
    linkWorkshop: string
    backTopBtn: string
    rightNote: string
  }
}

const TRANSLATIONS: Record<LangCode, Translation> = {
  tr: {
    title: 'SirView — Olnoz, terminalin sessiz kod ajanı',
    nav: {
      olnoz: 'Olnoz',
      akis: 'Akış',
      ses: 'Ses',
      atolye: 'Atölye',
      install: 'Kurulum',
      sectionsAria: 'Bölümler',
      mobileAria: 'Mobil menü',
      backTop: 'SirView — başa dön',
      openMenu: 'Menüyü aç',
      closeMenu: 'Menüyü kapat',
      langAria: 'Dil seç',
    },
    hero: {
      headline: 'Kodu terminalde, sessizce orkestre et.',
      sub: "Olnoz, SirView'ın terminal-native CLI kodlama ajanı. Görsel akış orkestratörü, yerel bellek ve sesli kontrol — tek bir kabukta, gürültüsüz.",
      copyAria: 'Kurulum komutunu panoya kopyala',
      copiedMsg: 'Kurulum komutu kopyalandı',
      exploreCta: 'Akışı incele',
      github: 'GitHub',
    },
    cells: {
      promptLabel: 'Olnoz istemi',
      placeholder: 'Bir şey yaz, hücreler çizsin',
      micOn: 'Kendi sesinle dene',
      micOff: 'Mikrofonu kapat',
      micNote: 'Ses bu sekmeden çıkmaz ve kaydedilmez.',
      micError: 'Mikrofon açılamadı. Tarayıcı ayarlarından izin verip yeniden dene.',
      quantLabel: 'Kuantizasyon düzeyi',
      quantUnit: 'Bir hücre 32 MiB.',
      quantBits: 'bit/ağırlık',
      quantSource: 'Llama 3.1 8B dosya boyutları, llama.cpp tablosundan.',
    },
    showcase: {
      aria: 'Olnoz gerçek oturum kaydı: giriş ekranı, canlı NVIDIA sohbet, /talk sesli mod, /desktop ile uygulama açma, onay kapısı ve kapatma',
      pause: 'Kaydı duraklat',
      play: 'Kaydı oynat',
      expand: 'Tam ekranda incele',
      leftMeta: 'Gerçek Olnoz · sohbet → /talk → /desktop',
      rightMeta: '26.5 sn · 1920×1080 · İngilizce',
    },
    lightbox: {
      close: 'Önizlemeyi kapat',
    },
    features: {
      headline: 'Az gürültü, çok yetenek.',
      sub: 'Üç katman, tek ikili: akışı kur, kabukta çalıştır, bellek makinede kalsın.',
      card1Meta: 'gerçek PTY · 3 paralel ajan grubu · 30.1 sn · 1920×1080',
      card1Aria: 'Olnoz Flow çoklu ajan grubu kaydı: üç paralel ajan grubu fareyle kurulur, kablolanır ve NVIDIA modeline bağlanır',
      card1Pause: 'Kaydı duraklat',
      card1Play: 'Kaydı oynat',
      card1Expand: 'Orkestratör kaydını tam ekranda aç',
      items: [
        {
          title: 'Flow Orkestratörü',
          desc: "Start'tan paralel ajan gruplarına görsel düğüm grafiği. Build, Audit ve Release gruplarını fareyle kur, NVIDIA modellerine tek tuşla bağla.",
        },
        {
          title: 'Sessiz Kabuk',
          desc: 'Rust ile yazılmış tek ikili: araç çağrıları, onay kapıları, checkpoint ve slash komutlar. Modeli sen seç, gerisini kabuk halleder.',
        },
        {
          title: 'Yerel Bellek',
          desc: 'Oturumlar, checkpoints ve derlenmiş rutinler makinede kalır. Kalıcı hafıza SQLite üzerinde çalışır; hiçbir tur buluta gitmek zorunda değil.',
        },
      ],
      shellSpecs: [
        { key: 'ikili', val: 'Rust · tek çalıştırılabilir dosya' },
        { key: 'onay', val: 'Araç çağrısı öncesi etkileşimli kapı' },
        { key: 'dönüş', val: '/rewind ile atomik checkpoint' },
      ],
      memoryScope: 'yerel',
      memoryDetails: [
        'Oturum ve mesaj bağlamı',
        'Dosya anlık görüntüleri',
        'Derlenmiş akış grafikleri',
      ],
    },
    voice: {
      headline: 'Ekranı bırak, sesle devam et.',
      subPrefix: 'olnoz talk',
      subBody: 'mikrofonu dinler, Whisper yerelde metne döker, yanıt sesli okunur. Kontrol çubuğu, sesli modun gerçek arayüzüdür.',
      sceneRight: 'whisper.cpp → yerel TTS',
      statusLabel: 'Durum',
      prompts: { listening: 'Dinliyorum...', paused: 'Duraklatıldı...', stopped: 'Beklemede...' },
      states: { listening: 'Dinliyor', paused: 'Duraklatıldı', stopped: 'Bekliyor' },
      shortcuts: ['orkestratör', 'efor', 'komutlar', 'metrik', 'sohbet'],
      shortcutsAria: 'Sesli kabuk kısayol önizlemeleri',
      presets: { calm: 'Sakin', speech: 'Konuşma', peak: 'Yoğun' },
      ampLabel: 'Sarmal genliği',
      ampAria: 'Sarmal açılımı',
      togglePause: 'Dinlemeyi duraklat',
      toggleResume: 'Dinlemeye devam et',
      toggleStart: 'Dinlemeyi başlat',
      stopBtn: 'Sesi durdur',
      startBtn: 'Dinlemeyi başlat',
    },
    cli: {
      headline: 'Tek kabuk, iki adım.',
      sub: 'Bağımlılıkları indirir, SHA-256 ile doğrular ve yerel kabuğu açar.',
      cardTitle: 'Kurulum',
      licenseBadge: 'Apache-2.0 · Erken erişim',
      rows: [
        { label: 'kurulum', copyMsg: 'Kurulum komutu kopyalandı', aria: 'Kurulum komutunu kopyala' },
        { label: 'giriş ekranı', copyMsg: 'olnoz komutu kopyalandı', aria: 'olnoz komutunu kopyala' },
        { label: 'doğrudan sesli mod', copyMsg: 'olnoz talk --no-wake kopyalandı', aria: 'olnoz talk --no-wake komutunu kopyala' },
      ],
      commandsWord: 'komut',
      browseCommands: 'Slash komutlarını ara',
    },
    palette: {
      title: 'Olnoz slash komut dizini',
      close: 'Kapat',
      closeAria: 'Komut dizinini kapat',
      searchPlaceholder: 'Komut veya takma ad ara (/rewind, /talk, mcp...)',
      searchAria: 'Slash komut ara',
      categoriesAria: 'Komut kategorileri',
      categories: { all: 'Tümü', model: 'Model', session: 'Oturum', voice: 'Ses', workflow: 'Akış', system: 'Sistem' },
      emptyPrefix: '"',
      emptySuffix: '" ile eşleşen komut bulunamadı.',
      copyTooltip: 'Komutu kopyala',
      copyAriaSuffix: 'komutunu kopyala',
      copiedSuffix: 'kopyalandı',
    },
    atolye: {
      headline: 'Bir stüdyo değil, mühendislik kolektifi.',
      sub: 'SirView; kuantizasyon araştırması, GGUF byte cerrahisi ve açık kaynak AI araçları üreten küçük bir kolektif. Ölçmediğimiz şeyi yayınlamıyor, çalıştıramadığımız modeli önermiyoruz.',
      principles: [
        { label: 'Lisans', value: 'Açık kaynak' },
        { label: 'Mimari', value: 'Yerel öncelikli' },
        { label: 'Yöntem', value: 'Ölçülebilir' },
      ],
      cta: "GitHub'da SirView",
      note: 'github.com/SirViewAi · Olnoz bu kolektifin amiral gemisi CLI ajanı.',
      craft: [
        {
          title: 'Kuantizasyon araştırması',
          tag: 'ölçüm · rapor',
          desc: 'GGUF ağırlıkları üzerinde bit seviyesinde ölçüm: kuantizasyon şemalarını doğruluk, gecikme ve bellek dengesiyle karşılaştırır, sonuçları yazıya dökeriz.',
        },
        {
          title: 'GGUF byte cerrahisi',
          tag: 'tensör · onarım',
          desc: 'Ağırlık tensörlerini bayt düzeyinde inceler, onarır ve yeniden paketleriz; modelleri tüketici donanımına sığdırırız.',
        },
        {
          title: 'Açık kaynak AI araçları',
          tag: 'olnoz · Apache-2.0',
          desc: 'Yerel öncelikli araçlar: terminal ajanları, kalıcı bellek, ses hattı. Olnoz bu kolektifin amiral gemisi CLI kod ajanı.',
        },
      ],
    },
    footer: {
      desc: 'AI engineering collective: kuantizasyon araştırması, GGUF byte cerrahisi, açık kaynak AI araçları.',
      colPage: 'Sayfa',
      colOlnoz: 'Olnoz',
      colCollective: 'Kolektif',
      colNav: 'Gezinme',
      linkInstall: 'Kurulum',
      linkFlow: 'Flow Orkestratörü',
      linkVoice: 'Sesli mod',
      linkWorkshop: 'Atölye',
      backTopBtn: 'Başa dön',
      rightNote: 'Olnoz terminal-native CLI kod ajanı · Türkçe',
    },
  },
  en: {
    title: 'SirView — Olnoz, the quiet terminal coding agent',
    nav: {
      olnoz: 'Olnoz',
      akis: 'Flow',
      ses: 'Voice',
      atolye: 'Collective',
      install: 'Install',
      sectionsAria: 'Sections',
      mobileAria: 'Mobile menu',
      backTop: 'SirView — back to top',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      langAria: 'Select language',
    },
    hero: {
      headline: 'Orchestrate code quietly in the terminal.',
      sub: "Olnoz is SirView's terminal-native CLI coding agent. Visual flow orchestrator, local memory, and voice control — in one quiet shell.",
      copyAria: 'Copy install command to clipboard',
      copiedMsg: 'Install command copied',
      exploreCta: 'Explore flow',
      github: 'GitHub',
    },
    cells: {
      promptLabel: 'Olnoz prompt',
      placeholder: 'Type something, the cells draw it',
      micOn: 'Try your own voice',
      micOff: 'Turn off microphone',
      micNote: 'Audio never leaves this tab and is not recorded.',
      micError: 'Could not open the microphone. Allow it in your browser settings and try again.',
      quantLabel: 'Quantization level',
      quantUnit: 'One cell is 32 MiB.',
      quantBits: 'bits/weight',
      quantSource: 'Llama 3.1 8B file sizes from the llama.cpp table.',
    },
    showcase: {
      aria: 'Real Olnoz recording: welcome screen, live NVIDIA chat, /talk voice mode, /desktop app launching, approval gate, and closing',
      pause: 'Pause recording',
      play: 'Play recording',
      expand: 'Inspect full screen',
      leftMeta: 'Real Olnoz · chat → /talk → /desktop',
      rightMeta: '26.5 s · 1920×1080 · English',
    },
    lightbox: {
      close: 'Close preview',
    },
    features: {
      headline: 'Less noise, more capability.',
      sub: 'Three layers, one binary: build the flow, run in the shell, keep memory on your machine.',
      card1Meta: 'real PTY · 3 parallel squads · 30.1 s · 1920×1080',
      card1Aria: 'Olnoz Flow multi-squad recording: three parallel agent groups composed with mouse, wired, and auto-bound to NVIDIA',
      card1Pause: 'Pause recording',
      card1Play: 'Play recording',
      card1Expand: 'Inspect orchestrator recording full screen',
      items: [
        {
          title: 'Flow Orchestrator',
          desc: 'Visual node graph from Start to parallel agent squads. Compose Build, Audit, and Release groups by mouse and bind NVIDIA models in one key.',
        },
        {
          title: 'Quiet Shell',
          desc: 'Single Rust binary: tool calls, approval gates, checkpoints, and slash commands. Pick your model; the shell handles the rest.',
        },
        {
          title: 'Local Memory',
          desc: 'Sessions, checkpoints, and compiled routines stay on disk. Persistent memory runs on SQLite; no turn has to leave your machine.',
        },
      ],
      shellSpecs: [
        { key: 'binary', val: 'Rust · single executable' },
        { key: 'approval', val: 'Interactive gate before tool calls' },
        { key: 'rewind', val: 'Atomic checkpoint via /rewind' },
      ],
      memoryScope: 'local',
      memoryDetails: [
        'Session and message context',
        'File snapshots',
        'Compiled flow graphs',
      ],
    },
    voice: {
      headline: 'Leave the screen, continue by voice.',
      subPrefix: 'olnoz talk',
      subBody: 'listens to your microphone, transcribes locally with Whisper, and speaks replies aloud. The control bar is the real voice mode interface.',
      sceneRight: 'whisper.cpp → local TTS',
      statusLabel: 'Status',
      prompts: { listening: 'Listening...', paused: 'Paused...', stopped: 'Idle...' },
      states: { listening: 'Listening', paused: 'Paused', stopped: 'Idle' },
      shortcuts: ['orchestrator', 'effort', 'commands', 'metrics', 'chat'],
      shortcutsAria: 'Voice shell shortcut previews',
      presets: { calm: 'Calm', speech: 'Speech', peak: 'Peak' },
      ampLabel: 'Spiral amplitude',
      ampAria: 'Spiral spread',
      togglePause: 'Pause listening',
      toggleResume: 'Resume listening',
      toggleStart: 'Start listening',
      stopBtn: 'Stop voice',
      startBtn: 'Start listening',
    },
    cli: {
      headline: 'One shell, two steps.',
      sub: 'Downloads dependencies, verifies SHA-256 checksums, and opens the local shell.',
      cardTitle: 'Install',
      licenseBadge: 'Apache-2.0 · Early access',
      rows: [
        { label: 'setup', copyMsg: 'Install command copied', aria: 'Copy install command' },
        { label: 'welcome screen', copyMsg: 'olnoz command copied', aria: 'Copy olnoz command' },
        { label: 'direct voice mode', copyMsg: 'olnoz talk --no-wake copied', aria: 'Copy olnoz talk --no-wake command' },
      ],
      commandsWord: 'commands',
      browseCommands: 'Browse slash commands',
    },
    palette: {
      title: 'Olnoz slash command directory',
      close: 'Close',
      closeAria: 'Close command directory',
      searchPlaceholder: 'Search command or alias (/rewind, /talk, mcp...)',
      searchAria: 'Search slash commands',
      categoriesAria: 'Command categories',
      categories: { all: 'All', model: 'Model', session: 'Session', voice: 'Voice', workflow: 'Workflow', system: 'System' },
      emptyPrefix: 'No slash commands matched "',
      emptySuffix: '".',
      copyTooltip: 'Copy command',
      copyAriaSuffix: 'copy command',
      copiedSuffix: 'copied',
    },
    atolye: {
      headline: 'Not a studio, an engineering collective.',
      sub: 'SirView is a small collective building quantization research, GGUF byte surgery, and open-source AI tools. We do not publish what we have not measured.',
      principles: [
        { label: 'License', value: 'Open source' },
        { label: 'Architecture', value: 'Local-first' },
        { label: 'Method', value: 'Measurable' },
      ],
      cta: 'SirView on GitHub',
      note: 'github.com/SirViewAi · Olnoz is the flagship CLI agent of this collective.',
      craft: [
        {
          title: 'Quantization research',
          tag: 'bench · report',
          desc: 'Bit-level measurement on GGUF weights: comparing quantization schemes across accuracy, latency, and memory tradeoffs.',
        },
        {
          title: 'GGUF byte surgery',
          tag: 'tensor · repair',
          desc: 'Inspecting, repairing, and repacking weight tensors at the byte level so models fit consumer hardware cleanly.',
        },
        {
          title: 'Open-source AI tools',
          tag: 'olnoz · Apache-2.0',
          desc: 'Local-first tooling: terminal agents, persistent memory, and voice pipelines. Olnoz is our flagship CLI coding agent.',
        },
      ],
    },
    footer: {
      desc: 'AI engineering collective: quantization research, GGUF byte surgery, open-source AI tools.',
      colPage: 'Page',
      colOlnoz: 'Olnoz',
      colCollective: 'Collective',
      colNav: 'Navigation',
      linkInstall: 'Install',
      linkFlow: 'Flow Orchestrator',
      linkVoice: 'Voice mode',
      linkWorkshop: 'Collective',
      backTopBtn: 'Back to top',
      rightNote: 'Olnoz terminal-native CLI coding agent · English',
    },
  },
  de: {
    title: 'SirView — Olnoz, der leise Terminal-Code-Agent',
    nav: { olnoz: 'Olnoz', akis: 'Flow', ses: 'Stimme', atolye: 'Kollektiv', install: 'Install', sectionsAria: 'Bereiche', mobileAria: 'Mobiles Menü', backTop: 'SirView — nach oben', openMenu: 'Menü öffnen', closeMenu: 'Menü schließen', langAria: 'Sprache wählen' },
    hero: { headline: 'Code im Terminal leise orchestrieren.', sub: 'Olnoz ist der terminal-native CLI-Coding-Agent von SirView. Visueller Flow-Orchestrierer, lokaler Speicher und Sprachsteuerung — in einer ruhigen Shell.', copyAria: 'Installationsbefehl kopieren', copiedMsg: 'Installationsbefehl kopiert', exploreCta: 'Flow ansehen', github: 'GitHub' },
    cells: { promptLabel: 'Olnoz-Eingabe', placeholder: 'Tippe etwas, die Zellen zeichnen es', micOn: 'Mit deiner Stimme testen', micOff: 'Mikrofon ausschalten', micNote: 'Der Ton bleibt in diesem Tab und wird nicht aufgezeichnet.', micError: 'Mikrofon nicht verfügbar. Erlaube es in den Browsereinstellungen und versuche es erneut.', quantLabel: 'Quantisierungsstufe', quantUnit: 'Eine Zelle entspricht 32 MiB.', quantBits: 'Bit/Gewicht', quantSource: 'Dateigrößen von Llama 3.1 8B aus der llama.cpp-Tabelle.' },
    showcase: { aria: 'Echte Olnoz-Aufnahme: Startbildschirm, Live-NVIDIA-Chat, /talk-Sprachmodus, /desktop-Apps und Freigabe-Gate', pause: 'Aufnahme pausieren', play: 'Aufnahme abspielen', expand: 'Im Vollbild prüfen', leftMeta: 'Echtes Olnoz · Chat → /talk → /desktop', rightMeta: '26.5 s · 1920×1080 · Englisch' },
    lightbox: { close: 'Vorschau schließen' },
    features: {
      headline: 'Weniger Lärm, mehr Leistung.', sub: 'Drei Ebenen, ein Binary: Flow bauen, in der Shell ausführen, Speicher lokal behalten.',
      card1Meta: 'echtes PTY · 3 parallele Squads · 30.1 s · 1920×1080', card1Aria: 'Olnoz Flow Multi-Squad-Aufnahme', card1Pause: 'Aufnahme pausieren', card1Play: 'Aufnahme abspielen', card1Expand: 'Orchestrierer-Aufnahme im Vollbild öffnen',
      items: [
        { title: 'Flow-Orchestrierer', desc: 'Visueller Knotengraph von Start zu parallelen Agent-Squads. Build, Audit und Release per Maus bauen und mit NVIDIA verbinden.' },
        { title: 'Leise Shell', desc: 'Ein Rust-Binary: Tool-Aufrufe, Freigabe-Gates, Checkpoints und Slash-Befehle.' },
        { title: 'Lokaler Speicher', desc: 'Sitzungen, Checkpoints und Routinen bleiben auf dem Rechner. SQLite ohne Cloud-Zwang.' },
      ],
      shellSpecs: [{ key: 'Binary', val: 'Rust · einzelne ausführbare Datei' }, { key: 'Freigabe', val: 'Interaktives Gate vor Tool-Aufrufen' }, { key: 'Zurück', val: 'Atomarer Checkpoint mit /rewind' }],
      memoryScope: 'lokal', memoryDetails: ['Sitzungs- und Nachrichtenkontext', 'Datei-Snapshots', 'Kompilierte Flow-Graphen'],
    },
    voice: { headline: 'Bildschirm loslassen, per Stimme weiter.', subPrefix: 'olnoz talk', subBody: 'hört auf das Mikrofon, transkribiert lokal mit Whisper und liest Antworten vor.', sceneRight: 'whisper.cpp → lokales TTS', statusLabel: 'Status', prompts: { listening: 'Ich höre zu...', paused: 'Pausiert...', stopped: 'Bereit...' }, states: { listening: 'Hört zu', paused: 'Pausiert', stopped: 'Bereit' }, shortcuts: ['Orchestrierer', 'Aufwand', 'Befehle', 'Metrik', 'Chat'], shortcutsAria: 'Tastenkürzel-Vorschau der Sprach-Shell', presets: { calm: 'Ruhig', speech: 'Sprache', peak: 'Intensiv' }, ampLabel: 'Spiralamplitude', ampAria: 'Spiralöffnung', togglePause: 'Zuhören pausieren', toggleResume: 'Weiter zuhören', toggleStart: 'Zuhören starten', stopBtn: 'Sprache stoppen', startBtn: 'Zuhören starten' },
    cli: { headline: 'Eine Shell, zwei Schritte.', sub: 'Lädt Abhängigkeiten, prüft SHA-256 und öffnet die lokale Shell.', cardTitle: 'Installation', licenseBadge: 'Apache-2.0 · Früher Zugang', rows: [{ label: 'Setup', copyMsg: 'Installationsbefehl kopiert', aria: 'Installationsbefehl kopieren' }, { label: 'Startbildschirm', copyMsg: 'olnoz kopiert', aria: 'olnoz kopieren' }, { label: 'Direkter Sprachmodus', copyMsg: 'olnoz talk --no-wake kopiert', aria: 'olnoz talk --no-wake kopieren' }], commandsWord: 'Befehle', browseCommands: 'Slash-Befehle durchsuchen' },
    palette: { title: 'Olnoz Slash-Befehlsverzeichnis', close: 'Schließen', closeAria: 'Befehlsverzeichnis schließen', searchPlaceholder: 'Befehl oder Alias suchen (/rewind, /talk, mcp...)', searchAria: 'Slash-Befehle suchen', categoriesAria: 'Befehlskategorien', categories: { all: 'Alle', model: 'Modell', session: 'Sitzung', voice: 'Sprache', workflow: 'Workflow', system: 'System' }, emptyPrefix: 'Keine Slash-Befehle für „', emptySuffix: '“ gefunden.', copyTooltip: 'Befehl kopieren', copyAriaSuffix: 'Befehl kopieren', copiedSuffix: 'kopiert' },
    atolye: { headline: 'Kein Studio, ein Ingenieurkollektiv.', sub: 'SirView entwickelt Quantisierungsforschung, GGUF-Byte-Chirurgie und Open-Source-KI-Tools.', principles: [{ label: 'Lizenz', value: 'Open Source' }, { label: 'Architektur', value: 'Local-first' }, { label: 'Methode', value: 'Messbar' }], cta: 'SirView auf GitHub', note: 'github.com/SirViewAi · Olnoz ist das Flaggschiff-CLI-Agent.', craft: [{ title: 'Quantisierungsforschung', tag: 'Benchmark · Bericht', desc: 'Bitgenaue Messung auf GGUF-Gewichten über Genauigkeit, Latenz und Speicher.' }, { title: 'GGUF-Byte-Chirurgie', tag: 'Tensor · Reparatur', desc: 'Tensoren auf Byte-Ebene prüfen, reparieren und für Consumer-Hardware neu packen.' }, { title: 'Open-Source-KI-Tools', tag: 'olnoz · Apache-2.0', desc: 'Local-first Werkzeuge: Terminal-Agenten, dauerhafter Speicher und Sprachpipeline.' }] },
    footer: { desc: 'KI-Ingenieurkollektiv: Quantisierung, GGUF-Byte-Chirurgie, Open-Source-Tools.', colPage: 'Seite', colOlnoz: 'Olnoz', colCollective: 'Kollektiv', colNav: 'Navigation', linkInstall: 'Installation', linkFlow: 'Flow-Orchestrierer', linkVoice: 'Sprachmodus', linkWorkshop: 'Kollektiv', backTopBtn: 'Nach oben', rightNote: 'Olnoz terminal-nativer CLI-Agent · Deutsch' },
  },
  fr: {
    title: 'SirView — Olnoz, l’agent de code silencieux du terminal',
    nav: { olnoz: 'Olnoz', akis: 'Flux', ses: 'Voix', atolye: 'Collectif', install: 'Installer', sectionsAria: 'Sections', mobileAria: 'Menu mobile', backTop: 'SirView — haut de page', openMenu: 'Ouvrir le menu', closeMenu: 'Fermer le menu', langAria: 'Choisir la langue' },
    hero: { headline: 'Orchestrez le code calmement dans le terminal.', sub: 'Olnoz est l’agent CLI terminal-native de SirView. Orchestrateur visuel, mémoire locale et contrôle vocal — dans un seul shell.', copyAria: 'Copier la commande d’installation', copiedMsg: 'Commande d’installation copiée', exploreCta: 'Explorer le flux', github: 'GitHub' },
    cells: { promptLabel: 'Invite Olnoz', placeholder: 'Écrivez, les cellules dessinent', micOn: 'Essayer avec votre voix', micOff: 'Couper le micro', micNote: 'Le son reste dans cet onglet et n’est pas enregistré.', micError: 'Impossible d’ouvrir le micro. Autorisez-le dans le navigateur puis réessayez.', quantLabel: 'Niveau de quantification', quantUnit: 'Une cellule vaut 32 Mio.', quantBits: 'bits/poids', quantSource: 'Tailles de Llama 3.1 8B d’après le tableau llama.cpp.' },
    showcase: { aria: 'Enregistrement réel Olnoz : accueil, chat NVIDIA en direct, /talk, /desktop et porte d’approbation', pause: 'Mettre en pause', play: 'Lire la vidéo', expand: 'Voir en plein écran', leftMeta: 'Vrai Olnoz · chat → /talk → /desktop', rightMeta: '26.5 s · 1920×1080 · Anglais' },
    lightbox: { close: 'Fermer l’aperçu' },
    features: {
      headline: 'Moins de bruit, plus de maîtrise.', sub: 'Trois couches, un binaire : créez le flux, exécutez dans le shell, gardez la mémoire en local.',
      card1Meta: 'vrai PTY · 3 équipes parallèles · 30.1 s · 1920×1080', card1Aria: 'Enregistrement multi-équipes Olnoz Flow', card1Pause: 'Mettre en pause', card1Play: 'Lire la vidéo', card1Expand: 'Ouvrir l’enregistrement en plein écran',
      items: [
        { title: 'Orchestrateur de flux', desc: 'Graphe visuel du départ aux équipes parallèles. Créez Build, Audit et Release à la souris et liez NVIDIA.' },
        { title: 'Shell silencieux', desc: 'Un seul binaire Rust : outils, portes de validation, checkpoints et commandes slash.' },
        { title: 'Mémoire locale', desc: 'Sessions, checkpoints et routines restent sur votre machine avec SQLite.' },
      ],
      shellSpecs: [{ key: 'binaire', val: 'Rust · exécutable unique' }, { key: 'validation', val: 'Porte interactive avant chaque outil' }, { key: 'retour', val: 'Checkpoint atomique via /rewind' }],
      memoryScope: 'local', memoryDetails: ['Contexte de session', 'Instantanés de fichiers', 'Graphes compilés'],
    },
    voice: { headline: 'Quittez l’écran, continuez à la voix.', subPrefix: 'olnoz talk', subBody: 'écoute le micro, transcrit localement avec Whisper et répond à voix haute.', sceneRight: 'whisper.cpp → TTS local', statusLabel: 'État', prompts: { listening: 'À l’écoute...', paused: 'En pause...', stopped: 'En veille...' }, states: { listening: 'Écoute', paused: 'Pause', stopped: 'Veille' }, shortcuts: ['orchestrateur', 'effort', 'commandes', 'métriques', 'chat'], shortcutsAria: 'Aperçu des raccourcis du shell vocal', presets: { calm: 'Calme', speech: 'Voix', peak: 'Intense' }, ampLabel: 'Amplitude spirale', ampAria: 'Ouverture spirale', togglePause: 'Suspendre l’écoute', toggleResume: 'Reprendre l’écoute', toggleStart: 'Démarrer l’écoute', stopBtn: 'Arrêter la voix', startBtn: 'Démarrer l’écoute' },
    cli: { headline: 'Un shell, deux étapes.', sub: 'Télécharge les dépendances, vérifie SHA-256 et ouvre le shell local.', cardTitle: 'Installation', licenseBadge: 'Apache-2.0 · Accès anticipé', rows: [{ label: 'installation', copyMsg: 'Commande copiée', aria: 'Copier la commande d’installation' }, { label: 'écran d’accueil', copyMsg: 'olnoz copié', aria: 'Copier olnoz' }, { label: 'mode vocal direct', copyMsg: 'olnoz talk --no-wake copié', aria: 'Copier olnoz talk --no-wake' }], commandsWord: 'commandes', browseCommands: 'Parcourir les commandes slash' },
    palette: { title: 'Répertoire des commandes slash Olnoz', close: 'Fermer', closeAria: 'Fermer le répertoire des commandes', searchPlaceholder: 'Rechercher une commande ou un alias (/rewind, /talk, mcp...)', searchAria: 'Rechercher des commandes slash', categoriesAria: 'Catégories de commandes', categories: { all: 'Tout', model: 'Modèle', session: 'Session', voice: 'Voix', workflow: 'Flux', system: 'Système' }, emptyPrefix: 'Aucune commande pour « ', emptySuffix: ' ».', copyTooltip: 'Copier la commande', copyAriaSuffix: 'copier la commande', copiedSuffix: 'copié' },
    atolye: { headline: 'Pas un studio, un collectif d’ingénierie.', sub: 'SirView mène des recherches sur la quantification, la chirurgie GGUF et des outils IA open-source.', principles: [{ label: 'Licence', value: 'Open source' }, { label: 'Architecture', value: 'Local-first' }, { label: 'Méthode', value: 'Mesurable' }], cta: 'SirView sur GitHub', note: 'github.com/SirViewAi · Olnoz est l’agent CLI phare du collectif.', craft: [{ title: 'Recherche en quantification', tag: 'mesure · rapport', desc: 'Mesure au bit près des poids GGUF entre précision, latence et mémoire.' }, { title: 'Chirurgie byte GGUF', tag: 'tenseur · réparation', desc: 'Inspection et réparation de tenseurs pour adapter les modèles au matériel grand public.' }, { title: 'Outils IA open-source', tag: 'olnoz · Apache-2.0', desc: 'Outils locaux : agents terminal, mémoire persistante et pipeline vocal.' }] },
    footer: { desc: 'Collectif d’ingénierie IA : quantification, chirurgie GGUF, outils open-source.', colPage: 'Page', colOlnoz: 'Olnoz', colCollective: 'Collectif', colNav: 'Navigation', linkInstall: 'Installation', linkFlow: 'Orchestrateur', linkVoice: 'Mode vocal', linkWorkshop: 'Collectif', backTopBtn: 'Haut de page', rightNote: 'Agent CLI Olnoz · Français' },
  },
  es: {
    title: 'SirView — Olnoz, el agente silencioso de terminal',
    nav: { olnoz: 'Olnoz', akis: 'Flujo', ses: 'Voz', atolye: 'Colectivo', install: 'Instalar', sectionsAria: 'Secciones', mobileAria: 'Menú móvil', backTop: 'SirView — volver arriba', openMenu: 'Abrir menú', closeMenu: 'Cerrar menú', langAria: 'Elegir idioma' },
    hero: { headline: 'Orquesta el código en silencio desde la terminal.', sub: 'Olnoz es el agente CLI nativo de terminal de SirView. Orquestador visual, memoria local y control por voz en un solo shell.', copyAria: 'Copiar comando de instalación', copiedMsg: 'Comando de instalación copiado', exploreCta: 'Ver flujo', github: 'GitHub' },
    cells: { promptLabel: 'Prompt de Olnoz', placeholder: 'Escribe algo y las celdas lo dibujan', micOn: 'Prueba con tu voz', micOff: 'Apagar micrófono', micNote: 'El audio no sale de esta pestaña ni se graba.', micError: 'No se pudo abrir el micrófono. Permítelo en el navegador e inténtalo de nuevo.', quantLabel: 'Nivel de cuantización', quantUnit: 'Una celda son 32 MiB.', quantBits: 'bits/peso', quantSource: 'Tamaños de Llama 3.1 8B según la tabla de llama.cpp.' },
    showcase: { aria: 'Grabación real de Olnoz: inicio, chat NVIDIA en vivo, /talk, /desktop y puerta de aprobación', pause: 'Pausar grabación', play: 'Reproducir grabación', expand: 'Ver en pantalla completa', leftMeta: 'Olnoz real · chat → /talk → /desktop', rightMeta: '26.5 s · 1920×1080 · Inglés' },
    lightbox: { close: 'Cerrar vista previa' },
    features: {
      headline: 'Menos ruido, más capacidad.', sub: 'Tres capas, un binario: diseña el flujo, ejecútalo en el shell y mantén la memoria local.',
      card1Meta: 'PTY real · 3 escuadrones · 30.1 s · 1920×1080', card1Aria: 'Grabación multi-escuadrón de Olnoz Flow', card1Pause: 'Pausar grabación', card1Play: 'Reproducir grabación', card1Expand: 'Abrir grabación del orquestador en pantalla completa',
      items: [
        { title: 'Orquestador de Flujo', desc: 'Grafo visual desde Start a grupos paralelos. Crea Build, Audit y Release con ratón y conecta NVIDIA.' },
        { title: 'Shell Silencioso', desc: 'Un único binario en Rust: herramientas, puertas de aprobación, checkpoints y comandos slash.' },
        { title: 'Memoria Local', desc: 'Sesiones, checkpoints y rutinas permanecen en tu equipo con SQLite.' },
      ],
      shellSpecs: [{ key: 'binario', val: 'Rust · ejecutable único' }, { key: 'aprobación', val: 'Puerta interactiva antes de ejecutar' }, { key: 'retorno', val: 'Checkpoint atómico con /rewind' }],
      memoryScope: 'local', memoryDetails: ['Contexto de sesión y mensajes', 'Instantáneas de archivos', 'Grafos compilados'],
    },
    voice: { headline: 'Deja la pantalla, continúa con tu voz.', subPrefix: 'olnoz talk', subBody: 'escucha el micrófono, transcribe en local con Whisper y responde en voz alta.', sceneRight: 'whisper.cpp → TTS local', statusLabel: 'Estado', prompts: { listening: 'Escuchando...', paused: 'Pausado...', stopped: 'En espera...' }, states: { listening: 'Escuchando', paused: 'Pausado', stopped: 'En espera' }, shortcuts: ['orquestador', 'esfuerzo', 'comandos', 'métricas', 'chat'], shortcutsAria: 'Vistas previas de atajos de voz', presets: { calm: 'Calma', speech: 'Voz', peak: 'Pico' }, ampLabel: 'Amplitud espiral', ampAria: 'Apertura espiral', togglePause: 'Pausar escucha', toggleResume: 'Reanudar escucha', toggleStart: 'Iniciar escucha', stopBtn: 'Detener voz', startBtn: 'Iniciar escucha' },
    cli: { headline: 'Un shell, dos pasos.', sub: 'Descarga dependencias, verifica SHA-256 y abre el shell local.', cardTitle: 'Instalación', licenseBadge: 'Apache-2.0 · Acceso temprano', rows: [{ label: 'instalación', copyMsg: 'Comando copiado', aria: 'Copiar comando de instalación' }, { label: 'pantalla inicial', copyMsg: 'olnoz copiado', aria: 'Copiar olnoz' }, { label: 'modo voz directo', copyMsg: 'olnoz talk --no-wake copiado', aria: 'Copiar olnoz talk --no-wake' }], commandsWord: 'comandos', browseCommands: 'Explorar comandos slash' },
    palette: { title: 'Directorio de comandos slash de Olnoz', close: 'Cerrar', closeAria: 'Cerrar directorio de comandos', searchPlaceholder: 'Buscar comando o alias (/rewind, /talk, mcp...)', searchAria: 'Buscar comandos slash', categoriesAria: 'Categorías de comandos', categories: { all: 'Todos', model: 'Modelo', session: 'Sesión', voice: 'Voz', workflow: 'Flujo', system: 'Sistema' }, emptyPrefix: 'Ningún comando coincide con "', emptySuffix: '".', copyTooltip: 'Copiar comando', copyAriaSuffix: 'copiar comando', copiedSuffix: 'copiado' },
    atolye: { headline: 'No un estudio, un colectivo de ingeniería.', sub: 'SirView investiga cuantización, cirugía de bytes GGUF y herramientas IA de código abierto.', principles: [{ label: 'Licencia', value: 'Código abierto' }, { label: 'Arquitectura', value: 'Local-first' }, { label: 'Método', value: 'Medible' }], cta: 'SirView en GitHub', note: 'github.com/SirViewAi · Olnoz es el agente CLI insignia.', craft: [{ title: 'Investigación de cuantización', tag: 'métrica · informe', desc: 'Medición a nivel de bit en pesos GGUF comparando precisión, latencia y memoria.' }, { title: 'Cirugía byte GGUF', tag: 'tensor · reparación', desc: 'Inspección y reparación de tensores para ajustar modelos a hardware doméstico.' }, { title: 'Herramientas IA abiertas', tag: 'olnoz · Apache-2.0', desc: 'Agentes de terminal, memoria persistente y pipeline de voz local.' }] },
    footer: { desc: 'Colectivo de ingeniería IA: cuantización, cirugía GGUF, herramientas abiertas.', colPage: 'Página', colOlnoz: 'Olnoz', colCollective: 'Colectivo', colNav: 'Navegación', linkInstall: 'Instalación', linkFlow: 'Orquestador', linkVoice: 'Modo voz', linkWorkshop: 'Colectivo', backTopBtn: 'Volver arriba', rightNote: 'Agente CLI Olnoz · Español' },
  },
  pt: {
    title: 'SirView — Olnoz, o agente silencioso de terminal',
    nav: { olnoz: 'Olnoz', akis: 'Fluxo', ses: 'Voz', atolye: 'Coletivo', install: 'Instalar', sectionsAria: 'Seções', mobileAria: 'Menu móvel', backTop: 'SirView — topo', openMenu: 'Abrir menu', closeMenu: 'Fechar menu', langAria: 'Selecionar idioma' },
    hero: { headline: 'Orquestre código em silêncio no terminal.', sub: 'Olnoz é o agente CLI nativo de terminal da SirView. Orquestrador visual, memória local e controle por voz em um único shell.', copyAria: 'Copiar comando de instalação', copiedMsg: 'Comando de instalação copiado', exploreCta: 'Ver fluxo', github: 'GitHub' },
    cells: { promptLabel: 'Prompt do Olnoz', placeholder: 'Digite algo e as células desenham', micOn: 'Teste com a sua voz', micOff: 'Desligar microfone', micNote: 'O áudio não sai desta aba e não é gravado.', micError: 'Não foi possível abrir o microfone. Permita no navegador e tente de novo.', quantLabel: 'Nível de quantização', quantUnit: 'Uma célula são 32 MiB.', quantBits: 'bits/peso', quantSource: 'Tamanhos do Llama 3.1 8B segundo a tabela do llama.cpp.' },
    showcase: { aria: 'Gravação real do Olnoz: tela inicial, chat NVIDIA, /talk, /desktop e aprovação', pause: 'Pausar gravação', play: 'Reproduzir gravação', expand: 'Inspecionar em tela cheia', leftMeta: 'Olnoz real · chat → /talk → /desktop', rightMeta: '26.5 s · 1920×1080 · Inglês' },
    lightbox: { close: 'Fechar visualização' },
    features: {
      headline: 'Menos ruído, mais capacidade.', sub: 'Três camadas, um binário: monte o fluxo, execute no shell e mantenha a memória local.',
      card1Meta: 'PTY real · 3 grupos paralelos · 30.1 s · 1920×1080', card1Aria: 'Gravação multi-grupos Olnoz Flow', card1Pause: 'Pausar gravação', card1Play: 'Reproduzir gravação', card1Expand: 'Abrir gravação do orquestrador em tela cheia',
      items: [
        { title: 'Orquestrador Flow', desc: 'Grafo visual do início a grupos paralelos. Monte Build, Audit e Release com o mouse e conecte à NVIDIA.' },
        { title: 'Shell Silencioso', desc: 'Binário único em Rust: ferramentas, portas de aprovação, checkpoints e comandos slash.' },
        { title: 'Memória Local', desc: 'Sessões, checkpoints e rotinas ficam na máquina com SQLite.' },
      ],
      shellSpecs: [{ key: 'binário', val: 'Rust · executável único' }, { key: 'aprovação', val: 'Porta interativa antes de executar' }, { key: 'retorno', val: 'Checkpoint atômico com /rewind' }],
      memoryScope: 'local', memoryDetails: ['Contexto de sessão', 'Snapshots de arquivos', 'Grafos compilados'],
    },
    voice: { headline: 'Deixe a tela, continue por voz.', subPrefix: 'olnoz talk', subBody: 'ouve o microfone, transcreve localmente com Whisper e responde em voz alta.', sceneRight: 'whisper.cpp → TTS local', statusLabel: 'Status', prompts: { listening: 'Ouvindo...', paused: 'Pausado...', stopped: 'Aguardando...' }, states: { listening: 'Ouvindo', paused: 'Pausado', stopped: 'Aguardando' }, shortcuts: ['orquestrador', 'esforço', 'comandos', 'métricas', 'chat'], shortcutsAria: 'Pré-visualizações de atalhos de voz', presets: { calm: 'Calmo', speech: 'Fala', peak: 'Pico' }, ampLabel: 'Amplitude espiral', ampAria: 'Abertura espiral', togglePause: 'Pausar escuta', toggleResume: 'Retomar escuta', toggleStart: 'Iniciar escuta', stopBtn: 'Parar voz', startBtn: 'Iniciar escuta' },
    cli: { headline: 'Um shell, dois passos.', sub: 'Baixa dependências, verifica SHA-256 e abre o shell local.', cardTitle: 'Instalação', licenseBadge: 'Apache-2.0 · Acesso antecipado', rows: [{ label: 'instalação', copyMsg: 'Comando copiado', aria: 'Copiar comando de instalação' }, { label: 'tela inicial', copyMsg: 'olnoz copiado', aria: 'Copiar olnoz' }, { label: 'modo voz direto', copyMsg: 'olnoz talk --no-wake copiado', aria: 'Copiar olnoz talk --no-wake' }], commandsWord: 'comandos', browseCommands: 'Explorar comandos slash' },
    palette: { title: 'Diretório de comandos slash do Olnoz', close: 'Fechar', closeAria: 'Fechar diretório de comandos', searchPlaceholder: 'Buscar comando ou alias (/rewind, /talk, mcp...)', searchAria: 'Buscar comandos slash', categoriesAria: 'Categorias de comandos', categories: { all: 'Todos', model: 'Modelo', session: 'Sessão', voice: 'Voz', workflow: 'Fluxo', system: 'Sistema' }, emptyPrefix: 'Nenhum comando encontrado para "', emptySuffix: '".', copyTooltip: 'Copiar comando', copyAriaSuffix: 'copiar comando', copiedSuffix: 'copiado' },
    atolye: { headline: 'Não é um estúdio, é um coletivo de engenharia.', sub: 'SirView faz pesquisa de quantização, cirurgia de bytes GGUF e ferramentas de IA abertas.', principles: [{ label: 'Licença', value: 'Código aberto' }, { label: 'Arquitetura', value: 'Local-first' }, { label: 'Método', value: 'Mensurável' }], cta: 'SirView no GitHub', note: 'github.com/SirViewAi · Olnoz é o agente CLI principal.', craft: [{ title: 'Pesquisa de quantização', tag: 'medição · relatório', desc: 'Medição em nível de bit em pesos GGUF entre precisão, latência e memória.' }, { title: 'Cirurgia byte GGUF', tag: 'tensor · reparo', desc: 'Inspeção e reparo de tensores para rodar em hardware doméstico.' }, { title: 'Ferramentas IA abertas', tag: 'olnoz · Apache-2.0', desc: 'Agentes de terminal, memória persistente e pipeline de voz.' }] },
    footer: { desc: 'Coletivo de engenharia IA: quantização, cirurgia GGUF e código aberto.', colPage: 'Página', colOlnoz: 'Olnoz', colCollective: 'Coletivo', colNav: 'Navegação', linkInstall: 'Instalação', linkFlow: 'Orquestrador', linkVoice: 'Modo voz', linkWorkshop: 'Coletivo', backTopBtn: 'Voltar ao topo', rightNote: 'Agente CLI Olnoz · Português' },
  },
  ru: {
    title: 'SirView — Olnoz, тихий терминальный AI-агент',
    nav: { olnoz: 'Olnoz', akis: 'Поток', ses: 'Голос', atolye: 'Коллектив', install: 'Установка', sectionsAria: 'Разделы', mobileAria: 'Мобильное меню', backTop: 'SirView — наверх', openMenu: 'Открыть меню', closeMenu: 'Закрыть меню', langAria: 'Выбрать язык' },
    hero: { headline: 'Управляйте кодом тихо в терминале.', sub: 'Olnoz — терминальный CLI-агент SirView. Визуальный оркестратор потоков, локальная память и голосовое управление в одной оболочке.', copyAria: 'Скопировать команду установки', copiedMsg: 'Команда установки скопирована', exploreCta: 'Смотреть поток', github: 'GitHub' },
    cells: { promptLabel: 'Строка ввода Olnoz', placeholder: 'Напишите что-нибудь, ячейки нарисуют', micOn: 'Попробовать своим голосом', micOff: 'Выключить микрофон', micNote: 'Звук не покидает вкладку и не записывается.', micError: 'Не удалось включить микрофон. Разрешите доступ в браузере и попробуйте снова.', quantLabel: 'Уровень квантования', quantUnit: 'Одна ячейка равна 32 МиБ.', quantBits: 'бит/вес', quantSource: 'Размеры Llama 3.1 8B по таблице llama.cpp.' },
    showcase: { aria: 'Реальная запись Olnoz: приветствие, чат NVIDIA, /talk, /desktop и шлюз подтверждения', pause: 'Пауза', play: 'Воспроизвести', expand: 'На весь экран', leftMeta: 'Реальный Olnoz · чат → /talk → /desktop', rightMeta: '26.5 с · 1920×1080 · Английский' },
    lightbox: { close: 'Закрыть просмотр' },
    features: {
      headline: 'Меньше шума, больше возможностей.', sub: 'Три слоя, один бинарник: постройте поток, запустите в оболочке, храните память локально.',
      card1Meta: 'реальный PTY · 3 параллельные группы · 30.1 с · 1920×1080', card1Aria: 'Запись мульти-группового оркестратора Olnoz Flow', card1Pause: 'Пауза', card1Play: 'Воспроизвести', card1Expand: 'Открыть запись оркестратора на весь экран',
      items: [
        { title: 'Оркестратор Flow', desc: 'Визуальный граф от Start к параллельным группам агентов. Собирайте Build, Audit и Release мышью.' },
        { title: 'Тихая оболочка', desc: 'Один Rust-бинарник: вызовы инструментов, подтверждения, чекпоинты и slash-команды.' },
        { title: 'Локальная память', desc: 'Сессии, чекпоинты и рутины остаются на машине в SQLite.' },
      ],
      shellSpecs: [{ key: 'бинарник', val: 'Rust · один исполняемый файл' }, { key: 'подтверждение', val: 'Интерактивный шлюз перед вызовом' }, { key: 'откат', val: 'Атомарный чекпоинт /rewind' }],
      memoryScope: 'локально', memoryDetails: ['Контекст сессий', 'Снимки файлов', 'Скомпилированные графы'],
    },
    voice: { headline: 'Оставьте экран, продолжайте голосом.', subPrefix: 'olnoz talk', subBody: 'слушает микрофон, локально распознаёт речь через Whisper и отвечает голосом.', sceneRight: 'whisper.cpp → локальный TTS', statusLabel: 'Статус', prompts: { listening: 'Слушаю...', paused: 'Пауза...', stopped: 'Ожидание...' }, states: { listening: 'Слушает', paused: 'Пауза', stopped: 'Ожидает' }, shortcuts: ['оркестратор', 'усилие', 'команды', 'метрики', 'чат'], shortcutsAria: 'Быстрые команды голосовой оболочки', presets: { calm: 'Тихо', speech: 'Речь', peak: 'Пик' }, ampLabel: 'Амплитуда спирали', ampAria: 'Раскрытие спирали', togglePause: 'Пауза прослушивания', toggleResume: 'Продолжить прослушивание', toggleStart: 'Начать прослушивание', stopBtn: 'Остановить голос', startBtn: 'Начать прослушивание' },
    cli: { headline: 'Одна оболочка, два шага.', sub: 'Загружает зависимости, проверяет SHA-256 и открывает локальный терминал.', cardTitle: 'Установка', licenseBadge: 'Apache-2.0 · Ранний доступ', rows: [{ label: 'установка', copyMsg: 'Команда скопирована', aria: 'Скопировать команду установки' }, { label: 'экран входа', copyMsg: 'olnoz скопирован', aria: 'Скопировать olnoz' }, { label: 'голосовой режим', copyMsg: 'olnoz talk --no-wake скопирован', aria: 'Скопировать olnoz talk --no-wake' }], commandsWord: 'команд', browseCommands: 'Обзор slash-команд' },
    palette: { title: 'Каталог slash-команд Olnoz', close: 'Закрыть', closeAria: 'Закрыть каталог команд', searchPlaceholder: 'Поиск команды или алиаса (/rewind, /talk, mcp...)', searchAria: 'Поиск slash-команд', categoriesAria: 'Категории команд', categories: { all: 'Все', model: 'Модель', session: 'Сессия', voice: 'Голос', workflow: 'Поток', system: 'Система' }, emptyPrefix: 'По запросу «', emptySuffix: '» ничего не найдено.', copyTooltip: 'Копировать команду', copyAriaSuffix: 'скопировать команду', copiedSuffix: 'скопировано' },
    atolye: { headline: 'Не студия, а инженерный коллектив.', sub: 'SirView занимается исследованиями квантования, ремонтом GGUF-байтов и открытыми AI-инструментами.', principles: [{ label: 'Лицензия', value: 'Open source' }, { label: 'Архитектура', value: 'Local-first' }, { label: 'Метод', value: 'Измеримый' }], cta: 'SirView на GitHub', note: 'github.com/SirViewAi · Olnoz — флагманский CLI-агент коллектива.', craft: [{ title: 'Квантование', tag: 'бенчмарк · отчёт', desc: 'Побайтовые замеры весов GGUF по точности, задержке и памяти.' }, { title: 'Хирургия GGUF', tag: 'тензор · ремонт', desc: 'Проверка и восстановление тензоров для работы на обычном железе.' }, { title: 'Открытые AI-инструменты', tag: 'olnoz · Apache-2.0', desc: 'Терминальные агенты, локальная память и голосовой конвейер.' }] },
    footer: { desc: 'AI-инженерный коллектив: квантование, GGUF и открытый код.', colPage: 'Страница', colOlnoz: 'Olnoz', colCollective: 'Коллектив', colNav: 'Навигация', linkInstall: 'Установка', linkFlow: 'Оркестратор', linkVoice: 'Голосовой режим', linkWorkshop: 'Коллектив', backTopBtn: 'Наверх', rightNote: 'CLI-агент Olnoz · Русский' },
  },
  zh: {
    title: 'SirView — Olnoz，安静的终端代码代理',
    nav: { olnoz: 'Olnoz', akis: '编排', ses: '语音', atolye: '团队', install: '安装', sectionsAria: '导航', mobileAria: '移动菜单', backTop: 'SirView — 返回顶部', openMenu: '打开菜单', closeMenu: '关闭菜单', langAria: '选择语言' },
    hero: { headline: '在终端中安静地编排代码。', sub: 'Olnoz 是 SirView 的终端原生 CLI 编码代理。可视化流编排、本地记忆与语音控制——尽在一个安静的 Shell 中。', copyAria: '复制安装命令', copiedMsg: '已复制安装命令', exploreCta: '查看编排', github: 'GitHub' },
    cells: { promptLabel: 'Olnoz 提示符', placeholder: '输入文字，由单元格绘制', micOn: '用你的声音试试', micOff: '关闭麦克风', micNote: '音频不会离开此标签页，也不会被录制。', micError: '无法打开麦克风。请在浏览器中允许访问后重试。', quantLabel: '量化级别', quantUnit: '每个单元格为 32 MiB。', quantBits: '位/权重', quantSource: 'Llama 3.1 8B 文件大小，来自 llama.cpp 表格。' },
    showcase: { aria: 'Olnoz 实录：欢迎界面、NVIDIA 实时对话、/talk 语音模式、/desktop 桌面应用控制与审批', pause: '暂停视频', play: '播放视频', expand: '全屏查看', leftMeta: '真实 Olnoz · 对话 → /talk → /desktop', rightMeta: '26.5 秒 · 1920×1080 · 英文界面' },
    lightbox: { close: '关闭预览' },
    features: {
      headline: '更少噪声，更强能力。', sub: '三层架构，单个二进制：构建流程、在 Shell 运行、记忆留在本机。',
      card1Meta: '真实 PTY · 3 组并行代理 · 30.1 秒 · 1920×1080', card1Aria: 'Olnoz Flow 多代理组实录', card1Pause: '暂停视频', card1Play: '播放视频', card1Expand: '全屏查看编排器录像',
      items: [
        { title: 'Flow 编排器', desc: '从 Start 到并行代理组的可视化节点图。鼠标搭建 Build、Audit 与 Release 组并一键绑定 NVIDIA。' },
        { title: '安静 Shell', desc: '单个 Rust 二进制：工具调用、审批闸门、检查点与 slash 命令。' },
        { title: '本地记忆', desc: '会话、检查点与已编译流程全部留在本地 SQLite，无需上传云端。' },
      ],
      shellSpecs: [{ key: '二进制', val: 'Rust · 单一可执行文件' }, { key: '审批', val: '工具调用前交互确认' }, { key: '回滚', val: '/rewind 原子检查点' }],
      memoryScope: '本地', memoryDetails: ['会话与消息上下文', '文件快照', '已编译流程图'],
    },
    voice: { headline: '放下屏幕，用语音继续。', subPrefix: 'olnoz talk', subBody: '监听麦克风，通过本地 Whisper 转写并语音播报回复。', sceneRight: 'whisper.cpp → 本地 TTS', statusLabel: '状态', prompts: { listening: '正在聆听...', paused: '已暂停...', stopped: '待机中...' }, states: { listening: '聆听中', paused: '已暂停', stopped: '待机' }, shortcuts: ['编排器', '推理力度', '命令', '指标', '对话'], shortcutsAria: '语音 Shell 快捷键预览', presets: { calm: '轻柔', speech: '语音', peak: '峰值' }, ampLabel: '螺旋幅度', ampAria: '螺旋展开幅度', togglePause: '暂停监听', toggleResume: '继续监听', toggleStart: '开始监听', stopBtn: '停止语音', startBtn: '开始监听' },
    cli: { headline: '一个 Shell，两步启动。', sub: '自动下载依赖、校验 SHA-256 并打开本地 Shell。', cardTitle: '安装', licenseBadge: 'Apache-2.0 · 抢先体验', rows: [{ label: '安装', copyMsg: '已复制安装命令', aria: '复制安装命令' }, { label: '启动界面', copyMsg: '已复制 olnoz', aria: '复制 olnoz' }, { label: '直达语音模式', copyMsg: '已复制 olnoz talk --no-wake', aria: '复制 olnoz talk --no-wake' }], commandsWord: '个命令', browseCommands: '浏览 slash 命令' },
    palette: { title: 'Olnoz slash 命令目录', close: '关闭', closeAria: '关闭命令目录', searchPlaceholder: '搜索命令或别名 (/rewind, /talk, mcp...)', searchAria: '搜索 slash 命令', categoriesAria: '命令分类', categories: { all: '全部', model: '模型', session: '会话', voice: '语音', workflow: '工作流', system: '系统' }, emptyPrefix: '未找到匹配“', emptySuffix: '”的命令。', copyTooltip: '复制命令', copyAriaSuffix: '复制命令', copiedSuffix: '已复制' },
    atolye: { headline: '不是工作室，而是工程共同体。', sub: 'SirView 专注量化研究、GGUF 字节修复与开源 AI 工具。', principles: [{ label: '许可证', value: '开源' }, { label: '架构', value: '本地优先' }, { label: '方法', value: '可度量' }], cta: 'GitHub 上的 SirView', note: 'github.com/SirViewAi · Olnoz 是团队旗舰 CLI 代理。', craft: [{ title: '量化研究', tag: '评测 · 报告', desc: '在 GGUF 权重上进行比特级测量，对比精度、延迟与显存权衡。' }, { title: 'GGUF 字节修复', tag: '张量 · 修复', desc: '在字节层检查并重打包权重张量，让模型适配消费级硬件。' }, { title: '开源 AI 工具', tag: 'olnoz · Apache-2.0', desc: '终端代理、持久记忆与本地语音管线。' }] },
    footer: { desc: 'AI 工程共同体：量化研究、GGUF 字节修复与开源工具。', colPage: '页面', colOlnoz: 'Olnoz', colCollective: '团队', colNav: '导航', linkInstall: '安装', linkFlow: 'Flow 编排器', linkVoice: '语音模式', linkWorkshop: '团队', backTopBtn: '回到顶部', rightNote: 'Olnoz 终端原生 CLI 代理 · 中文' },
  },
  ja: {
    title: 'SirView — Olnoz、静かなターミナルAIコードエージェント',
    nav: { olnoz: 'Olnoz', akis: 'フロー', ses: '音声', atolye: 'コレクティブ', install: '導入', sectionsAria: 'セクション', mobileAria: 'モバイルメニュー', backTop: 'SirView — 上へ戻る', openMenu: 'メニューを開く', closeMenu: 'メニューを閉じる', langAria: '言語を選択' },
    hero: { headline: 'ターミナルで静かにコードを編成。', sub: 'Olnoz は SirView のターミナルネイティブ CLI コーディングエージェントです。視覚フロー、ローカル記憶、音声操作を一つのシェルに。', copyAria: 'インストールコマンドをコピー', copiedMsg: 'コマンドをコピーしました', exploreCta: 'フローを見る', github: 'GitHub' },
    cells: { promptLabel: 'Olnoz プロンプト', placeholder: '入力するとセルが描きます', micOn: '自分の声で試す', micOff: 'マイクをオフ', micNote: '音声はこのタブの外に出ず、録音もされません。', micError: 'マイクを開けませんでした。ブラウザで許可してからもう一度お試しください。', quantLabel: '量子化レベル', quantUnit: '1 セルは 32 MiB。', quantBits: 'ビット/重み', quantSource: 'Llama 3.1 8B のファイルサイズ（llama.cpp の表より）。' },
    showcase: { aria: 'Olnoz 実録画：ウェルカム画面、NVIDIA チャット、/talk、/desktop アプリ操作と承認', pause: '一時停止', play: '再生', expand: '全画面で表示', leftMeta: '実機 Olnoz · チャット → /talk → /desktop', rightMeta: '26.5 秒 · 1920×1080 · 英語UI' },
    lightbox: { close: 'プレビューを閉じる' },
    features: {
      headline: 'ノイズを減らし、力を引き出す。', sub: '3層・単一バイナリ：フローを組み、シェルで動かし、記憶はローカルに。',
      card1Meta: '実 PTY · 3 並列グループ · 30.1 秒 · 1920×1080', card1Aria: 'Olnoz Flow マルチグループ実録画', card1Pause: '一時停止', card1Play: '再生', card1Expand: 'オーケストレーター録画を全画面で開く',
      items: [
        { title: 'Flow オーケストレーター', desc: 'Start から並列エージェント群までの視覚ノードグラフ。マウスで構築し NVIDIA に一括接続。' },
        { title: '静かなシェル', desc: '単一 Rust バイナリ：ツール呼び出し、承認ゲート、チェックポイント、slash コマンド。' },
        { title: 'ローカル記憶', desc: 'セッションやチェックポイントは SQLite で端末内に保持。' },
      ],
      shellSpecs: [{ key: 'バイナリ', val: 'Rust · 単一実行ファイル' }, { key: '承認', val: 'ツール実行前の対話ゲート' }, { key: '復元', val: '/rewind アトミックチェックポイント' }],
      memoryScope: 'ローカル', memoryDetails: ['セッション・会話文脈', 'ファイルスナップショット', 'コンパイル済みグラフ'],
    },
    voice: { headline: '画面を離れ、声で続ける。', subPrefix: 'olnoz talk', subBody: 'はマイクを聞き、ローカル Whisper で文字起こしして音声で返答します。', sceneRight: 'whisper.cpp → ローカル TTS', statusLabel: '状態', prompts: { listening: '聞き取り中...', paused: '一時停止中...', stopped: '待機中...' }, states: { listening: '聞き取り中', paused: '停止中', stopped: '待機中' }, shortcuts: ['編成', '推論量', 'コマンド', '指標', 'チャット'], shortcutsAria: '音声シェルショートカット', presets: { calm: '静か', speech: '会話', peak: '強め' }, ampLabel: 'スパイラル振幅', ampAria: 'スパイラルの広がり', togglePause: '聞き取りを一時停止', toggleResume: '聞き取りを再開', toggleStart: '聞き取りを開始', stopBtn: '音声を停止', startBtn: '聞き取りを開始' },
    cli: { headline: 'ひとつのシェル、2ステップ。', sub: '依存関係を取得し、SHA-256 を検証してローカルシェルを開きます。', cardTitle: 'インストール', licenseBadge: 'Apache-2.0 · 早期アクセス', rows: [{ label: 'セットアップ', copyMsg: 'コマンドをコピーしました', aria: 'インストールコマンドをコピー' }, { label: '起動画面', copyMsg: 'olnoz をコピーしました', aria: 'olnoz をコピー' }, { label: '音声モード直行', copyMsg: 'olnoz talk --no-wake をコピー', aria: 'olnoz talk --no-wake をコピー' }], commandsWord: 'コマンド', browseCommands: 'slash コマンド一覧' },
    palette: { title: 'Olnoz slash コマンド一覧', close: '閉じる', closeAria: 'コマンド一覧を閉じる', searchPlaceholder: 'コマンドまたは別名を検索 (/rewind, /talk, mcp...)', searchAria: 'slash コマンドを検索', categoriesAria: 'コマンドカテゴリ', categories: { all: 'すべて', model: 'モデル', session: 'セッション', voice: '音声', workflow: 'フロー', system: 'システム' }, emptyPrefix: '「', emptySuffix: '」に一致するコマンドはありません。', copyTooltip: 'コマンドをコピー', copyAriaSuffix: 'をコピー', copiedSuffix: 'をコピーしました' },
    atolye: { headline: 'スタジオではなく、エンジニア集団。', sub: 'SirView は量子化研究、GGUF バイト修復、オープンソース AI ツールを制作しています。', principles: [{ label: 'ライセンス', value: 'オープンソース' }, { label: '設計', value: 'ローカル優先' }, { label: '手法', value: '計測ベース' }], cta: 'GitHub で SirView', note: 'github.com/SirViewAi · Olnoz は主力 CLI エージェント。', craft: [{ title: '量子化リサーチ', tag: '計測 · レポート', desc: 'GGUF 重みのビット単位計測で精度・遅延・メモリを比較。' }, { title: 'GGUF バイト修復', tag: 'テンソル · 修復', desc: 'テンソルをバイト単位で検査・再梱包し民生ハードウェアに対応。' }, { title: 'オープンソース AI ツール', tag: 'olnoz · Apache-2.0', desc: 'ターミナルエージェント、永続記憶、音声パイプライン。' }] },
    footer: { desc: 'AI エンジニアリング集団：量子化研究、GGUF 修復、OSS ツール。', colPage: 'ページ', colOlnoz: 'Olnoz', colCollective: 'コレクティブ', colNav: 'ナビ', linkInstall: '導入', linkFlow: 'Flow オーケストレーター', linkVoice: '音声モード', linkWorkshop: 'コレクティブ', backTopBtn: 'トップへ', rightNote: 'Olnoz CLI エージェント · 日本語' },
  },
  ar: {
    title: 'SirView — Olnoz، وكيل البرمجة الهادئ في الطرفية',
    nav: { olnoz: 'Olnoz', akis: 'التدفق', ses: 'الصوت', atolye: 'الفريق', install: 'التثبيت', sectionsAria: 'الأقسام', mobileAria: 'قائمة الجوال', backTop: 'SirView — للأعلى', openMenu: 'فتح القائمة', closeMenu: 'إغلاق القائمة', langAria: 'اختر اللغة' },
    hero: { headline: 'نسّق الشيفرة بهدوء داخل الطرفية.', sub: 'Olnoz هو وكيل البرمجة الطرفي من SirView. منسّق تدفق بصري وذاكرة محلية وتحكم صوتي في صدفة واحدة هادئة.', copyAria: 'نسخ أمر التثبيت', copiedMsg: 'تم نسخ أمر التثبيت', exploreCta: 'استكشف التدفق', github: 'GitHub' },
    cells: { promptLabel: 'موجّه Olnoz', placeholder: 'اكتب شيئًا لترسمه الخلايا', micOn: 'جرّب بصوتك', micOff: 'إيقاف الميكروفون', micNote: 'لا يغادر الصوت علامة التبويب هذه ولا يُسجَّل.', micError: 'تعذّر فتح الميكروفون. اسمح به في المتصفح ثم أعد المحاولة.', quantLabel: 'مستوى التكميم', quantUnit: 'كل خلية تساوي 32 MiB.', quantBits: 'بت/وزن', quantSource: 'أحجام ملفات Llama 3.1 8B من جدول llama.cpp.' },
    showcase: { aria: 'تسجيل حقيقي لـ Olnoz: الشاشة الرئيسية، محادثة NVIDIA، /talk، /desktop وبوابة الموافقة', pause: 'إيقاف مؤقت', play: 'تشغيل', expand: 'عرض بملء الشاشة', leftMeta: 'Olnoz حقيقي · دردشة → /talk → /desktop', rightMeta: '26.5 ث · 1920×1080 · واجهة إنجليزية' },
    lightbox: { close: 'إغلاق المعاينة' },
    features: {
      headline: 'ضجيج أقل، قدرات أكبر.', sub: 'ثلاث طبقات في ملف تنفيذي واحد: ابنِ التدفق وشغّله محليًا.',
      card1Meta: 'PTY حقيقي · 3 مجموعات متوازية · 30.1 ث · 1920×1080', card1Aria: 'تسجيل متعدد المجموعات لـ Olnoz Flow', card1Pause: 'إيقاف مؤقت', card1Play: 'تشغيل', card1Expand: 'فتح تسجيل المنسّق بملء الشاشة',
      items: [
        { title: 'منسّق التدفق', desc: 'مخطط عقد مرئي من البداية إلى فرق وكلاء متوازية مع ربط مباشر بـ NVIDIA.' },
        { title: 'صدفة هادئة', desc: 'ملف Rust واحد: أدوات، بوابات موافقة، نقاط حفظ و28 أمر slash.' },
        { title: 'ذاكرة محلية', desc: 'الجلسات ونقاط الحفظ تبقى على جهازك عبر SQLite.' },
      ],
      shellSpecs: [{ key: 'الملف', val: 'Rust · ملف تنفيذي واحد' }, { key: 'الموافقة', val: 'بوابة تفاعلية قبل التنفيذ' }, { key: 'الرجوع', val: 'نقطة حفظ ذرية عبر /rewind' }],
      memoryScope: 'محلي', memoryDetails: ['سياق الجلسات والرسائل', 'لقطات الملفات', 'مخططات التدفق المجمّعة'],
    },
    voice: { headline: 'اترك الشاشة وواصل بصوتك.', subPrefix: 'olnoz talk', subBody: 'يستمع للميكروفون، يحوّل الكلام محليًا عبر Whisper، ويرد بصوت مسموع.', sceneRight: 'whisper.cpp → TTS محلي', statusLabel: 'الحالة', prompts: { listening: 'أستمع...', paused: 'متوقف مؤقتًا...', stopped: 'في الانتظار...' }, states: { listening: 'يستمع', paused: 'متوقف', stopped: 'جاهز' }, shortcuts: ['المنسّق', 'الجهد', 'الأوامر', 'المؤشرات', 'الدردشة'], shortcutsAria: 'معاينة اختصارات الصدفة الصوتية', presets: { calm: 'هادئ', speech: 'كلام', peak: 'ذروة' }, ampLabel: 'سعة الحلزون', ampAria: 'انتشار الحلزون', togglePause: 'إيقاف الاستماع', toggleResume: 'متابعة الاستماع', toggleStart: 'بدء الاستماع', stopBtn: 'إيقاف الصوت', startBtn: 'بدء الاستماع' },
    cli: { headline: 'صدفة واحدة، خطوتان.', sub: 'ينزّل الاعتماديات ويتحقق من SHA-256 ويفتح الصدفة المحلية.', cardTitle: 'التثبيت', licenseBadge: 'Apache-2.0 · وصول مبكر', rows: [{ label: 'تثبيت', copyMsg: 'تم نسخ أمر التثبيت', aria: 'نسخ أمر التثبيت' }, { label: 'شاشة البداية', copyMsg: 'تم نسخ olnoz', aria: 'نسخ olnoz' }, { label: 'وضع الصوت المباشر', copyMsg: 'تم نسخ olnoz talk --no-wake', aria: 'نسخ olnoz talk --no-wake' }], commandsWord: 'أمر', browseCommands: 'تصفح أوامر slash' },
    palette: { title: 'دليل أوامر slash في Olnoz', close: 'إغلاق', closeAria: 'إغلاق دليل الأوامر', searchPlaceholder: 'ابحث عن أمر أو اختصار (/rewind, /talk, mcp...)', searchAria: 'البحث في أوامر slash', categoriesAria: 'فئات الأوامر', categories: { all: 'الكل', model: 'النموذج', session: 'الجلسة', voice: 'الصوت', workflow: 'التدفق', system: 'النظام' }, emptyPrefix: 'لا توجد أوامر مطابقة لـ "', emptySuffix: '".', copyTooltip: 'نسخ الأمر', copyAriaSuffix: 'نسخ الأمر', copiedSuffix: 'تم نسخه' },
    atolye: { headline: 'لسنا استوديو، بل مجموعة هندسية.', sub: 'تركّز SirView على أبحاث التكميم وجراحة بايتات GGUF وأدوات الذكاء الاصطناعي المفتوحة.', principles: [{ label: 'الرخصة', value: 'مفتوح المصدر' }, { label: 'البنية', value: 'محلي أولًا' }, { label: 'المنهج', value: 'قابل للقياس' }], cta: 'SirView على GitHub', note: 'github.com/SirViewAi · Olnoz هو الوكيل الرائد للمجموعة.', craft: [{ title: 'أبحاث التكميم', tag: 'قياس · تقرير', desc: 'قياس على مستوى البت لأوزان GGUF ومقارنة الدقة والسرعة والذاكرة.' }, { title: 'جراحة بايتات GGUF', tag: 'موتّر · إصلاح', desc: 'فحص وإصلاح الموتّرات لتعمل النماذج بكفاءة على الأجهزة الشخصية.' }, { title: 'أدوات ذكاء مفتوحة', tag: 'olnoz · Apache-2.0', desc: 'وكلاء طرفية، ذاكرة دائمة وخط صوت محلي.' }] },
    footer: { desc: 'مجموعة هندسة ذكاء اصطناعي: تكميم، جراحة GGUF وأدوات مفتوحة.', colPage: 'الصفحة', colOlnoz: 'Olnoz', colCollective: 'المجموعة', colNav: 'التنقل', linkInstall: 'التثبيت', linkFlow: 'منسّق التدفق', linkVoice: 'الوضع الصوتي', linkWorkshop: 'المجموعة', backTopBtn: 'العودة للأعلى', rightNote: 'وكيل Olnoz الطرفي · العربية' },
  },
}

interface I18nCtx {
  lang: LangCode
  setLang: (code: LangCode) => void
  t: Translation
  dir: 'ltr' | 'rtl'
}

const I18nContext = createContext<I18nCtx | null>(null)

const STORAGE_KEY = 'sirview-lang'

function detectInitialLang(): LangCode {
  if (typeof window === 'undefined') return 'tr'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY) as LangCode | null
    if (saved && saved in TRANSLATIONS) return saved
  } catch {
    // ignore storage errors
  }
  const nav = (window.navigator.language || 'tr').toLowerCase().slice(0, 2)
  if (nav in TRANSLATIONS) return nav as LangCode
  return 'tr'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>(detectInitialLang)

  const dir: 'ltr' | 'rtl' = lang === 'ar' ? 'rtl' : 'ltr'
  const t = TRANSLATIONS[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    document.title = t.title
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // ignore storage errors
    }
  }, [lang, dir, t.title])

  const value = useMemo<I18nCtx>(
    () => ({ lang, setLang: setLangState, t, dir }),
    [lang, t, dir],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) {
    throw new Error('useI18n must be used inside I18nProvider')
  }
  return ctx
}
