export const GITHUB_URL = 'https://github.com/SirViewAi/SirView'
export const OLNOZ_VERSION = 'v0.4.2'

/** Kaynaktan ilk kurulum: bağımlılıkları indirir ve doğrular. */
export const INSTALL_COMMAND = 'cargo run -p olnoz-cli -- setup'

export const NAV = [
  { href: '#olnoz', label: 'Olnoz' },
  { href: '#akis', label: 'Akış' },
  { href: '#ses', label: 'Ses' },
  { href: '#atolye', label: 'Atölye' },
] as const

export const FEATURES = [
  {
    num: '001',
    title: 'Flow Orkestratörü',
    tag: '/orkestrator',
    desc: "Start'tan PASS'a görsel düğüm grafiği. Kodlayıcı, Testçi ve Denetçi düğümlerini fareyle seç; akışı terminalden hiç çıkmadan kur.",
  },
  {
    num: '002',
    title: 'Sessiz Kabuk',
    tag: 'olnoz v0.4.2',
    desc: 'Rust ile yazılmış tek ikili: araç çağrıları, onay kapıları, checkpoint ve 28 slash komut. Modeli sen seç, gerisini kabuk halleder.',
  },
  {
    num: '003',
    title: 'Yerel Bellek',
    tag: '~/.olnoz/memory.sqlite',
    desc: 'Oturumlar, checkpoints ve derlenmiş rutinler makinede kalır. Kalıcı hafıza SQLite üzerinde çalışır; hiçbir tur buluta gitmek zorunda değil.',
  },
] as const

export const GALLERY = [
  {
    id: 'akis',
    tab: 'Akış',
    title: 'Flow Orkestratörü',
    src: '/media/olnoz-akis.jpg',
    meta: '/orkestrator · 150×42 PTY',
    desc: 'Start → Kodlayıcı → Testçi → Karar? → Denetçi → End. Düğümler fareyle seçilir, sağ panel seçili düğümün modunu gösterir.',
  },
  {
    id: 'sohbet',
    tab: 'Sohbet',
    title: 'Yazılı sohbet',
    src: '/media/olnoz-sohbet.jpg',
    meta: 'olnoz · 2.8 sn',
    desc: 'Yanıt akış halinde gelir; araç çağrıları ve onay kapıları aynı ekranda kalır. Efor ve model durumu alt satırda görünür.',
  },
  {
    id: 'komutlar',
    tab: 'Komutlar',
    title: '28 slash komut',
    src: '/media/olnoz-komutlar.jpg',
    meta: '/help',
    desc: '/model, /talk, /rewind, /fork, /mcp, /doctor, /skill ve daha fazlası tek tabloda. Her komutun Türkçe kısayolu var.',
  },
  {
    id: 'giris',
    tab: 'Giriş',
    title: 'Giriş ekranı',
    src: '/media/olnoz-giris.jpg',
    meta: 'olnoz v0.4.2 · yerel',
    desc: 'Son oturumlar, model ve efor durumu tek bakışta. Çıplak `olnoz` yazmak yeterli.',
  },
] as const

export const SLASH_COMMANDS = [
  { cmd: '/orkestrator', desc: 'Görsel düğüm akış tuvalini açar' },
  { cmd: '/model', desc: 'Yerel veya uzak model ve sağlayıcı seçer' },
  { cmd: '/talk', desc: 'Whisper + yerel TTS sesli moda geçer' },
  { cmd: '/rewind', desc: 'Önceki checkpoint anına atomik döner' },
  { cmd: '/mcp', desc: 'MCP araç sunucularını bağlar veya kapatır' },
  { cmd: '/effort', desc: 'Akıl yürütme derinliğini ve bütçesini ayarlar' },
] as const

export const EXTRA_COMMANDS = [
  '/fork',
  '/skills',
  '/diff',
  '/compact',
  '/doctor',
  '/permissions',
  '/status',
  '/help',
] as const

export const CRAFT = [
  {
    num: '01',
    title: 'Kuantizasyon araştırması',
    tag: 'ölçüm · rapor',
    desc: 'GGUF ağırlıkları üzerinde bit seviyesinde ölçüm: kuantizasyon şemalarını doğruluk, gecikme ve bellek dengesiyle karşılaştırır, sonuçları yazıya dökeriz.',
  },
  {
    num: '02',
    title: 'GGUF byte cerrahisi',
    tag: 'tensör · onarım',
    desc: 'Ağırlık tensörlerini bayt düzeyinde inceler, onarır ve yeniden paketleriz; modelleri tüketici donanımına sığdırırız.',
  },
  {
    num: '03',
    title: 'Açık kaynak AI araçları',
    tag: 'olnoz · Apache-2.0',
    desc: 'Yerel öncelikli araçlar: terminal ajanları, kalıcı bellek, ses hattı. Olnoz bu kolektifin amiral gemisi CLI kod ajanı.',
  },
] as const
