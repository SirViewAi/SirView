export const GITHUB_URL = 'https://github.com/SirViewAi/SirView'
export const DISCORD_URL = 'https://discord.gg/N2bNmMHCqd'
export const OLNOZ_VERSION = 'v0.4.2-beta'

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
    desc: "Start'tan paralel ajan gruplarına görsel düğüm grafiği. Build, Audit ve Release gruplarını fareyle kur, NVIDIA modellerine tek tuşla bağla.",
  },
  {
    num: '002',
    title: 'Sessiz Kabuk',
    tag: 'olnoz v0.4.2-beta',
    desc: 'Rust ile yazılmış tek ikili: araç çağrıları, onay kapıları, checkpoint ve slash komutlar. Modeli sen seç, gerisini kabuk halleder.',
  },
  {
    num: '003',
    title: 'Yerel Bellek',
    tag: '~/.olnoz/memory.sqlite',
    desc: 'Oturumlar, checkpoints ve derlenmiş rutinler makinede kalır. Kalıcı hafıza SQLite üzerinde çalışır; hiçbir tur buluta gitmek zorunda değil.',
  },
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
