export interface SlashCommand {
  command: string
  aliases: readonly string[]
  category: 'model' | 'session' | 'voice' | 'workflow' | 'system'
  descTr: string
  descEn: string
}

export interface PtySlide {
  id: 'welcome' | 'chat' | 'flow' | 'commands'
  image: string
  command: string
  titleTr: string
  titleEn: string
  captionTr: string
  captionEn: string
}

export interface VoiceShortcutConfig {
  id: 'orchestrator' | 'effort' | 'commands' | 'metrics' | 'chat'
  keyLabel: string
  amplitude: number
  promptTr: string
  promptEn: string
  detailTr: string
  detailEn: string
}

export interface CraftDetail {
  id: 'quant' | 'gguf' | 'oss'
  specsTr: readonly { label: string; value: string }[]
  specsEn: readonly { label: string; value: string }[]
  noteTr: string
  noteEn: string
}

export const DARK_SECTION_IDS = new Set(['ses', 'atolye'])

export const NAV_ORDER = ['akis', 'ses', 'olnoz', 'atolye'] as const

export const AMP_MIN = 30
export const AMP_MAX = 140

export const AMP_PRESETS = [
  { id: 'calm', value: 55, labelTr: 'Sakin', labelEn: 'Calm' },
  { id: 'speech', value: 100, labelTr: 'Konuşma', labelEn: 'Speech' },
  { id: 'peak', value: 132, labelTr: 'Yoğun', labelEn: 'Peak' },
] as const

export const VOICE_SHORTCUTS: readonly VoiceShortcutConfig[] = [
  {
    id: 'orchestrator',
    keyLabel: 'Tab',
    amplitude: 112,
    promptTr: '/orkestrator · 3 paralel grup hazır',
    promptEn: '/orkestrator · 3 parallel squads ready',
    detailTr: 'Düğüm tuvaline anında geçer, fareyle grup bağlar.',
    detailEn: 'Switches directly to the node graph canvas.',
  },
  {
    id: 'effort',
    keyLabel: 'Ctrl+E',
    amplitude: 126,
    promptTr: '/effort · akıl yürütme düzeyi: yüksek',
    promptEn: '/effort · reasoning depth: high',
    detailTr: 'Model akıl yürütme eforunu otomatik/düşük/yüksek arasında değiştirir.',
    detailEn: 'Cycles model reasoning effort between auto, low, and high.',
  },
  {
    id: 'commands',
    keyLabel: '/',
    amplitude: 92,
    promptTr: '/help · 26 aktif slash komut dizini',
    promptEn: '/help · 26 active slash commands indexed',
    detailTr: 'Tüm yerel oturum, checkpoint ve MCP komutlarını açar.',
    detailEn: 'Opens local session, checkpoint, and MCP commands.',
  },
  {
    id: 'metrics',
    keyLabel: 'F2',
    amplitude: 74,
    promptTr: '/status · yerel SQLite · whisper.cpp aktif',
    promptEn: '/status · local SQLite · whisper.cpp active',
    detailTr: 'Gecikme, token akışı ve aktif model özetini gösterir.',
    detailEn: 'Displays latency, token throughput, and active model summary.',
  },
  {
    id: 'chat',
    keyLabel: 'Esc',
    amplitude: 60,
    promptTr: '/chat · yazılı kabuk oturumuna dönüldü',
    promptEn: '/chat · returned to quiet text shell',
    detailTr: 'Sesli hattan tek tuşla sessiz metin terminaline geçer.',
    detailEn: 'Returns from voice pipeline to quiet text shell in one key.',
  },
] as const

export const PTY_SLIDES: readonly PtySlide[] = [
  {
    id: 'welcome',
    image: 'media/olnoz-giris.jpg',
    command: '$ olnoz',
    titleTr: 'Giriş ekranı',
    titleEn: 'Welcome screen',
    captionTr: 'Son oturumlar, aktif dal ve klavye ipuçlarıyla sessiz başlangıç kabuğu.',
    captionEn: 'Quiet start shell with recent sessions, active git branch, and key hints.',
  },
  {
    id: 'chat',
    image: 'media/olnoz-sohbet.jpg',
    command: '$ olnoz · agent · efor:auto',
    titleTr: 'Canlı sohbet',
    titleEn: 'Live chat',
    captionTr: 'Doğrudan dosya okuma/yazma, komut çalıştırma ve yerel hafıza destekli ajan akışı.',
    captionEn: 'Direct file I/O, shell execution, and local memory inside a clean terminal stream.',
  },
  {
    id: 'flow',
    image: 'media/olnoz-akis.jpg',
    command: '/orkestrator · Start → Kodlayıcı → Testçi → Denetçi',
    titleTr: 'Akış grafiği',
    titleEn: 'Flow graph',
    captionTr: 'Koşullu karar kapıları, paralel düğümler ve tek tuşla model atama tuvali.',
    captionEn: 'Conditional decision gates, parallel nodes, and single-key model binding.',
  },
  {
    id: 'commands',
    image: 'media/olnoz-komutlar.jpg',
    command: '/help · 26 yerel slash komut',
    titleTr: 'Slash komutlar',
    titleEn: 'Slash commands',
    captionTr: 'Model seçimi, /rewind atomik dönüş, /fork dallandırma ve /compile-routine derleme.',
    captionEn: 'Model switching, atomic /rewind, session /fork, and /compile-routine workflows.',
  },
] as const

export const SLASH_COMMANDS: readonly SlashCommand[] = [
  { command: '/model', aliases: ['/models'], category: 'model', descTr: 'Aktif modeli ara, seç ve anında değiştir', descEn: 'Search, pick, and hot-swap active model' },
  { command: '/effort', aliases: ['/efor'], category: 'model', descTr: 'Model efor/akıl yürütme modunu değiştir (otomatik)', descEn: 'Adjust reasoning effort level (auto/low/high)' },
  { command: '/auto', aliases: ['/yolo', '/otomatik'], category: 'system', descTr: 'Oturum oto-onay modunu aç/kapat (on/off/reset)', descEn: 'Toggle session auto-approval gate (on/off/reset)' },
  { command: '/attach', aliases: ['/ekle', '/file'], category: 'session', descTr: 'Dosya veya görsel bağlamı ekle (/attach <yol>)', descEn: 'Attach a file or image into context (/attach <path>)' },
  { command: '/paste', aliases: ['/yapistir'], category: 'session', descTr: 'Panodaki metni veya görseli çip olarak yapıştır', descEn: 'Paste clipboard text or image as a context chip' },
  { command: '/copy', aliases: ['/kopyala'], category: 'session', descTr: 'Son asistan yanıtını panoya kopyala', descEn: 'Copy the latest assistant reply to clipboard' },
  { command: '/retry', aliases: ['/tekrar'], category: 'session', descTr: 'Son mesajı yeniden gönder', descEn: 'Re-run the latest prompt turn' },
  { command: '/compact', aliases: ['/ozetle'], category: 'session', descTr: 'Bağlam önbelleğini temizle ve oturumu sadeleştir', descEn: 'Compact context cache and summarize session' },
  { command: '/status', aliases: ['/durum'], category: 'system', descTr: 'Aktif model, oto-onay, ekler ve oturum özeti', descEn: 'Show active model, approvals, attachments, and stats' },
  { command: '/talk', aliases: ['/ses'], category: 'voice', descTr: 'Canlı sesli konuşma moduna geç', descEn: 'Enter live local Whisper + TTS voice mode' },
  { command: '/chat', aliases: ['/sohbet', '/yazi'], category: 'voice', descTr: 'Sesli moddan yazılı sohbet ekranına geç', descEn: 'Return from voice mode to text chat shell' },
  { command: '/desktop', aliases: ['/maskot'], category: 'voice', descTr: 'Yüzen masaüstü barını başlat (olnoz-desktop)', descEn: 'Launch floating desktop bar (olnoz-desktop)' },
  { command: '/history', aliases: ['/gecmis', '/sessions'], category: 'session', descTr: 'Yerel SQLite oturum geçmişini aç', descEn: 'Browse local SQLite session history' },
  { command: '/skills', aliases: [], category: 'workflow', descTr: 'Yüklü ajan becerilerini görüntüle', descEn: 'Inspect installed agent skills' },
  { command: '/mcp', aliases: ['/mcps'], category: 'workflow', descTr: 'MCP sunucularını aç/kapat, .mcp.json içe/dışa aktar', descEn: 'Toggle MCP servers and import/export .mcp.json' },
  { command: '/doctor', aliases: [], category: 'system', descTr: 'Sistem ve bağımlılık sağlığını sohbet içine özetle', descEn: 'Summarize system and runtime diagnostics' },
  { command: '/diff', aliases: ['/degisiklik'], category: 'session', descTr: 'Kapsamdaki git değişiklik özeti ve kısa diff', descEn: 'Show scoped git diff summary' },
  { command: '/permissions', aliases: ['/izinler'], category: 'system', descTr: 'Kapsam, izin verilen yetenekler ve sandbox durumu', descEn: 'Inspect scope, allowed tools, and sandbox state' },
  { command: '/rewind', aliases: ['/geri'], category: 'session', descTr: 'Checkpoint listele veya atomik olarak geri dön', descEn: 'List checkpoints or rewind files atomically' },
  { command: '/fork', aliases: ['/dal', '/branch'], category: 'workflow', descTr: 'Aktif oturumu N. turdan atomik dallandır', descEn: 'Fork active session atomically from turn N' },
  { command: '/compile-routine', aliases: ['/rutin-derle'], category: 'workflow', descTr: 'Aktif oturumu 0-token rutine derle', descEn: 'Compile active session into a 0-token routine' },
  { command: '/routine', aliases: ['/rutin', '/routines'], category: 'workflow', descTr: 'Derlenmiş rutinleri listele ve incele', descEn: 'List and inspect compiled flow routines' },
  { command: '/run-routine', aliases: ['/rutin-calistir'], category: 'workflow', descTr: 'Derlenmiş rutini açık çağrıyla çalıştır', descEn: 'Execute a compiled routine explicitly' },
  { command: '/clear', aliases: ['/yeni'], category: 'session', descTr: 'Sohbet ekranını temizle', descEn: 'Clear current chat viewport' },
  { command: '/help', aliases: [], category: 'system', descTr: 'Slash komut listesini sohbet içine düş', descEn: 'Print full slash command directory' },
  { command: '/quit', aliases: ['/cik', '/exit'], category: 'system', descTr: 'Oturumu güvenli biçimde kapat', descEn: 'Exit shell cleanly' },
] as const

export const CRAFT_DETAILS: readonly CraftDetail[] = [
  {
    id: 'quant',
    specsTr: [
      { label: 'Format', value: 'GGUF Q2_K – Q8_0 · IQ serisi' },
      { label: 'Metrik', value: 'Perplexity delta · tok/sn · pik VRAM' },
      { label: 'Çıktı', value: 'Tekrarlanabilir donanım ölçüm tablosu' },
    ],
    specsEn: [
      { label: 'Format', value: 'GGUF Q2_K – Q8_0 · IQ series' },
      { label: 'Metrics', value: 'Perplexity delta · tok/s · peak VRAM' },
      { label: 'Output', value: 'Reproducible hardware benchmark sheets' },
    ],
    noteTr: 'Her kuantizasyon matrisi aynı istem kümesi ve aynı bellek tavanında test edilir; sadece tüketici GPU ve Apple Silicon üzerinde doğrulanan sonuçlar yayınlanır.',
    noteEn: 'Every quantization matrix is measured on identical prompts and memory ceilings; only numbers verified on consumer GPUs and Apple Silicon are published.',
  },
  {
    id: 'gguf',
    specsTr: [
      { label: 'Seviye', value: 'Ham başlık, metadata KV ve tensör hizalama' },
      { label: 'Kapsam', value: 'Bozuk blok onarımı · katman yeniden paketleme' },
      { label: 'Hedef', value: 'Sıfır gereksiz kopyalama, doğrudan mmap yükleme' },
    ],
    specsEn: [
      { label: 'Level', value: 'Raw headers, metadata KV, and tensor alignment' },
      { label: 'Scope', value: 'Corrupt block repair · selective layer repacking' },
      { label: 'Goal', value: 'Zero unnecessary copies, clean mmap loading' },
    ],
    noteTr: 'Ağırlık dosyalarını kara kutu olarak görmüyoruz: tensör adlandırma tutarsızlıklarını, hizalama kaymalarını ve gereksiz katman yükünü bayt düzeyinde çözüyoruz.',
    noteEn: 'We never treat weight files as black boxes: tensor naming drift, alignment padding, and redundant layer overhead are fixed directly at the byte boundary.',
  },
  {
    id: 'oss',
    specsTr: [
      { label: 'Çekirdek', value: 'Rust · tek ikili · SQLite kalıcı bellek' },
      { label: 'Ses hattı', value: 'whisper.cpp + yerel TTS · bulut zorunluluğu yok' },
      { label: 'Lisans', value: 'Apache-2.0 · SHA-256 doğrulamalı kurulum' },
    ],
    specsEn: [
      { label: 'Core', value: 'Rust · single binary · SQLite persistent memory' },
      { label: 'Voice stack', value: 'whisper.cpp + local TTS · zero cloud lock-in' },
      { label: 'License', value: 'Apache-2.0 · SHA-256 verified setup' },
    ],
    noteTr: 'Olnoz; görsel akış orkestratörünü, atomik checkpoint geri dönüşünü ve yerel sesli kontrolü tek bir hafif terminal kabuğunda birleştiren amiral gemisi aracımızdır.',
    noteEn: 'Olnoz is our flagship tool uniting visual flow orchestration, atomic checkpoint rewind, and local voice control inside one lightweight terminal shell.',
  },
] as const

export function clampAmplitude(value: number): number {
  if (!Number.isFinite(value)) return 100
  return Math.min(AMP_MAX, Math.max(AMP_MIN, Math.round(value)))
}

export function isDarkSection(sectionId: string): boolean {
  return DARK_SECTION_IDS.has(sectionId)
}

export function getVoiceShortcut(id: VoiceShortcutConfig['id']): VoiceShortcutConfig {
  return VOICE_SHORTCUTS.find((s) => s.id === id) ?? VOICE_SHORTCUTS[0]
}

export function filterSlashCommands(
  query: string,
  category: SlashCommand['category'] | 'all' = 'all',
): SlashCommand[] {
  const normalized = query.trim().toLowerCase()
  return SLASH_COMMANDS.filter((item) => {
    if (category !== 'all' && item.category !== category) return false
    if (!normalized) return true
    return (
      item.command.toLowerCase().includes(normalized) ||
      item.aliases.some((alias) => alias.toLowerCase().includes(normalized)) ||
      item.descTr.toLowerCase().includes(normalized) ||
      item.descEn.toLowerCase().includes(normalized)
    )
  })
}
