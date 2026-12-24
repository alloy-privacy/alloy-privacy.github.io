export type NewsCategory = 'Releases' | 'Version Updates' | 'Policy & Security';

export type CatalogHighlightIconKey =
  | 'wifi-off'
  | 'globe'
  | 'sliders'
  | 'sparkles'
  | 'check'
  | 'shield'
  | 'pip'
  | 'hand';

export interface StudioPrinciple {
  id: string;
  index: string;
  title: string;
  summary: string;
  detail: string;
}

export interface StoreChannel {
  name: string;
  status: 'Verified Official' | 'Launch Prep — Coming First' | 'Pending Verification';
  regionNote: string;
  url: string | null;
  verificationNote: string;
}

export interface AppPermissionEntry {
  permission: string;
  scope: string;
  requirement: 'Not Requested' | 'Required' | 'Optional (On-Demand)' | 'Legacy Android Only';
  purpose: string;
  safeguard: string;
}

export interface AppGestureEntry {
  surface:
    | 'Cover Art'
    | 'Portrait Mini-Player'
    | 'Landscape Minimized Orb'
    | 'Video Stage'
    | 'Floating PiP';
  gesture: string;
  action: string;
}

export interface AppFeatureEntry {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  specs: string[];
  span?: 'wide' | 'standard';
}

export interface AppCatalogHighlight {
  title: string;
  description: string;
  iconKey: CatalogHighlightIconKey;
}

export interface AppVersionEntry {
  version: string;
  releaseDate: string;
  status: 'Ready for Launch' | 'In Active Development' | 'Archived';
  headline: string;
  compatibility: string;
  highlights: string[];
  privacyChanges: string;
}

export interface StudioApp {
  slug: string;
  name: string;
  releaseStatus:
    | 'Completed • Ready for Store Launch'
    | 'In Active Development • Pre-Release Specs Subject to Change';
  isAirGapped: boolean;
  preReleaseDisclaimer?: string;
  tagline: string;
  shortDescription: string;
  longDescription: string;
  category: string;
  operatingSystem: string;
  latestVersion: string;
  releaseDate: string;
  priceModel: string;
  networkPosture: string;
  privacySummary: string;
  reviewerSummary: string;
  cloudBackupStatus: string;
  monetizationDisclosure: string;
  launchPrepNote: string;
  supportedAudioFormats: string[];
  supportedVideoFormats: string[];
  supportedStreamProtocols?: string[];
  supportedSubtitles?: string[];
  keyMetrics: Array<{ label: string; value: string }>;
  catalogHighlights: AppCatalogHighlight[];
  features: AppFeatureEntry[];
  gestures: AppGestureEntry[];
  permissions: AppPermissionEntry[];
  securitySafeguards: string[];
  storeDistribution: StoreChannel[];
  versionHistory: AppVersionEntry[];
  launchArticleSlug: string;
}

export interface NewsArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface NewsArticle {
  slug: string;
  title: string;
  subtitle: string;
  category: NewsCategory;
  publishedAt: string;
  publishedLabel: string;
  readTime: string;
  relatedAppSlug?: string;
  summary: string;
  keyTakeaways: string[];
  sections: NewsArticleSection[];
}

export const FUTURE_ADVERTISING_CLAUSE =
  'In future versions or distribution builds where advertising is enabled, integrated advertising partners may collect standard device identifiers (such as the Android Advertising ID) and basic diagnostic signals strictly to serve and measure ads in compliance with applicable store policies. All user media libraries, playlists, tags, and Private Vault files remain 100% on-device with zero developer servers.';

export const STUDIO_IDENTITY = {
  brand: 'alloy store',
  signature: '@alloy',
  legalName: 'alloy store',
  tagline: 'Privacy-first engineering. Local-first software.',
  manifesto:
    'We design and build focused, zero-server software under our own official publisher accounts. No @alloy applications are publicly published or available for download yet—initial builds are queued for store submission starting with Palm Store, followed by Google Play, with your media, libraries, and preferences kept strictly on your device.',
  telegramHandle: '@alloy_v1',
  telegramUrl: 'https://t.me/alloy_v1',
  supportEmail: 'haileyesus605@gmail.com',
  foundedYear: '2026',
  defaultBaseUrl: 'https://alloy-privacy.github.io',
} as const;

export const STUDIO_PRINCIPLES: StudioPrinciple[] = [
  {
    id: 'first-party',
    index: '01',
    title: 'Exclusive First-Party Publishing',
    summary: 'Published strictly under official alloy store accounts.',
    detail:
      'alloy store develops and distributes software solely under its own verified publisher accounts—launching first on Palm Store, followed by Google Play and additional official stores. We never white-label, resell, or transfer our applications to third-party entities.',
  },
  {
    id: 'zero-servers',
    index: '02',
    title: 'Zero Developer Servers & Local-First Storage',
    summary: 'Your data lives inside your device—not on our infrastructure.',
    detail:
      'alloy store owns and rents zero backend servers or external databases for collecting user data. Playlists, vaults, listening libraries, tags, and settings remain strictly inside private on-device storage.',
  },
  {
    id: 'justified-permissions',
    index: '03',
    title: 'Zero Unjustified Permissions',
    summary: 'Every single device permission is transparently documented.',
    detail:
      'We exclude hidden background telemetry services, undocumented SDKs, and speculative permissions. Each permission an app requests—or intentionally omits—is mapped clearly on its dedicated compliance page.',
  },
  {
    id: 'transparent-monetization',
    index: '04',
    title: 'Transparent Monetization & App Lifecycle',
    summary: 'Zero ads in current pre-release builds; clear future disclosure.',
    detail:
      'Current pre-release builds contain zero ads. Depending on the product, future updates, or channel-specific builds (depending on the distribution store), alloy store software may be offered free, supported by selected third-party advertising networks, sold via paid store listings, or offer optional in-app upgrades—always disclosed clearly in advance.',
  },
];

export const MONETIZATION_MODELS = [
  {
    model: 'Free & Air-Gapped Pre-Launch Builds',
    scope: 'e.g., Zema Music Player v1.2 (Ready for Store Launch)',
    disclosure:
      'Current pre-release builds contain zero advertisements, zero tracking SDKs, and zero network permission—operating completely offline. Any future change for a specific store channel or update will be documented on that app’s privacy page prior to rollout.',
  },
  {
    model: 'Future Advertising-Supported Builds',
    scope: 'Selected future updates or channel-specific builds',
    disclosure:
      'Current pre-release builds contain zero ads. Future updates or channel-specific builds (depending on the distribution store) may be supported by selected third-party advertising networks, with standard device identifier and policy disclosures updated before submission.',
  },
  {
    model: 'Paid Official Store Listings',
    scope: 'Direct store purchase',
    disclosure:
      'Payments and billing receipts are processed solely by the official app store platform (Palm Store, Google Play, Samsung Galaxy Store, Amazon Appstore, or Huawei AppGallery). alloy store never sees or stores payment credentials.',
  },
  {
    model: 'Optional In-App Upgrades',
    scope: 'Store-managed feature unlocks',
    disclosure:
      'Optional one-time upgrades or entitlements are handled natively through the store billing framework with full changelog and privacy-page disclosure.',
  },
] as const;

export const STUDIO_APPS: StudioApp[] = [
  {
    slug: 'zema',
    name: 'Zema Music Player',
    releaseStatus: 'Completed • Ready for Store Launch',
    isAirGapped: true,
    tagline: '100% air-gapped offline audio studio for Android phones, tablets, and foldables.',
    shortDescription:
      'Zero-internet local music player featuring synced .lrc & embedded lyrics, Smart Playlists with queue reordering, 5 matte home screen widgets, ReplayGain/R128 normalization, Skip Silence, 11 EQ presets with Loudness Enhancer (+15 dB), zero-copy video-as-audio playback, M4A/WAV/Stream-Copy converter, native batch tag editor, and Ethiopic/Amharic diacritic-safe typography.',
    longDescription:
      'Zema Music Player is engineered from the ground up as a silent, local-first audio workstation. With zero INTERNET permission in its manifest, unencrypted HTTP traffic disabled, modern Android 10–15+ Scoped Storage compliance, and OS cloud backup explicitly disabled, Zema is structurally incapable of sending telemetry, listening habits, or file metadata off your device. Engineering for v1.2 is finalized—introducing synced .lrc & embedded lyrics with tap-to-seek, live Smart Playlists, Up/Down queue reordering and swipe-to-remove, 5 matte home screen widgets paired with a refined thin-line double eighth-note icon, ReplayGain/R128 loudness normalization, Skip Silence, configurable crossfade (Off–6.0s), hardware Loudness Enhancer (+15 dB), 11 EQ presets, quick speed chips (0.75x–2.0x), and hardened JSON backup/restore (2 MB cap) plus .m3u8 export. Builds are queued for store submission and review (Palm Store first, then Google Play) and are not yet publicly available for download.',
    category: 'Music & Audio',
    operatingSystem: 'Android 8.0 – 15+ (Phones, Tablets & Foldables)',
    latestVersion: '1.2',
    releaseDate: '2026-12-23',
    priceModel: 'Pre-Launch · Zero Ads · Offline',
    networkPosture: '100% Air-Gapped (Zero INTERNET Permission)',
    privacySummary:
      'Zero INTERNET permission, zero ads in the current pre-release build, zero analytics, unencrypted HTTP disabled, modern Scoped Storage compliance (Android 10–15+, broad all-files access excluded), and automatic cloud backup disabled. All libraries, lyrics, playlists, backups, and conversions stay strictly on-device.',
    reviewerSummary:
      'App Store Reviewer Notice: Zema Music Player v1.2 (Completed • Ready for Store Launch) declares NO network or internet permission, collects NO personal or device data, disables unencrypted HTTP traffic, complies with Android 10–15+ Scoped Storage (broad all-files storage access explicitly excluded; legacy write scoped to Android 9 and below), disables cloud backup/device-transfer extraction, and requests RECORD_AUDIO strictly on-demand solely to render the real-time audio spectrum visualizer from the active music session without microphone recording.',
    cloudBackupStatus: 'Disabled (OS cloud backup and device-transfer extraction explicitly turned off)',
    monetizationDisclosure:
      'The current Zema Music Player v1.2 pre-release build contains zero advertisements and zero in-app purchases. Future updates or channel-specific builds (depending on the distribution store) may be supported by selected third-party advertising networks, paid listings, or optional in-app upgrades. Any change will be documented clearly on this page and in release notes prior to submission.',
    launchPrepNote:
      'Engineering is finalized and builds are queued for store submission and review—becoming available once approved on Palm Store first, then Google Play.',
    supportedAudioFormats: ['MP3', 'FLAC', 'WAV', 'OGG', 'Opus', 'M4A', 'AAC', 'ALAC', 'WebM'],
    supportedVideoFormats: ['MP4', 'MKV', 'WebM', 'MOV', '3GP', 'M4V'],
    keyMetrics: [
      { label: 'Network Permission', value: '0 (Air-Gapped)' },
      { label: 'Equalizer Studio', value: '5-Band · 11 Presets · +15 dB' },
      { label: 'Lyrics & Widgets', value: 'Synced .LRC · 5 Widgets' },
      { label: 'Smart Library', value: '4 Smart Playlists · JSON/M3U8' },
    ],
    catalogHighlights: [
      {
        title: 'Synced .LRC & Embedded Lyrics',
        description:
          'Auto-scrolling timestamped .lrc and embedded tag lyrics with tap-to-seek, local import, and Amharic-safe typography.',
        iconKey: 'sparkles',
      },
      {
        title: 'Smart Playlists & Queue',
        description:
          'Live Most Played, Recently Played, Recently Added, and Never Played lists plus Up/Down reordering and swipe-to-remove.',
        iconKey: 'check',
      },
      {
        title: '5 Matte Home Widgets',
        description:
          'Slim Bar (4×1), Mini Pill (2×1), Controls Card (3×1), Studio Art (4×2), and Quick EQ (4×1) matching the #252526 icon.',
        iconKey: 'pip',
      },
      {
        title: 'ReplayGain & 11 EQ Presets',
        description:
          'Track/Album loudness normalization, peak clipping protection, Skip Silence, +15 dB Loudness Enhancer, and 11 presets.',
        iconKey: 'sliders',
      },
    ],
    features: [
      {
        id: 'air-gapped',
        index: '01',
        title: '100% Air-Gapped & Scoped Storage Compliant',
        subtitle: 'Structurally incapable of network transmission',
        description:
          'Zema Music Player omits the Android INTERNET permission entirely and adheres strictly to modern Android 10–15+ Scoped Storage standards. There are no ads, no analytics SDKs, no remote crash reporters, and OS cloud backup is disabled so playlists, favorites, and listening history stay strictly on your hardware.',
        specs: [
          'Zero INTERNET Permission',
          'Android 10–15+ Scoped Storage',
          'Cloud Backup Disabled',
          'Protected Non-Destructive Playlists',
        ],
        span: 'wide',
      },
      {
        id: 'video-as-audio',
        index: '02',
        title: 'Zero-Copy Video-as-Audio Playback',
        subtitle: 'Free and active on install',
        description:
          'Play audio directly from device video folders in the background with video decoding disabled—eliminating duplicate files while retaining full equalizer, playback speed, pitch control, and a dedicated morphing video mini-player.',
        specs: [
          'MP4 / MKV / WebM / MOV / 3GP / M4V',
          'Zero Duplicate Storage',
          'Full DSP & Lockscreen Controls',
        ],
        span: 'standard',
      },
      {
        id: 'video-converter',
        index: '03',
        title: 'Built-In Video-to-Audio Converter',
        subtitle: 'Sequential batch queue with inline preview & trim',
        description:
          'Audition clips inline before converting, set precise start/end trim boundaries and custom filenames, and process sequential queues into M4A (AAC 128–320 kbps), Lossless Studio WAV, or Original Stream Copy directly into the Zema Vault.',
        specs: [
          'M4A (128 / 192 / 256 / 320 kbps)',
          'Lossless WAV PCM',
          'Original Stream Copy',
          'Auto-Indexed to Library',
        ],
        span: 'standard',
      },
      {
        id: 'taglib-editor',
        index: '04',
        title: 'Native TagLib Batch Cover Art & Metadata Editor',
        subtitle: 'Atomic staged writes with keyboard-aware layout',
        description:
          'Inspect and edit single tracks or sequential batches across MP3, FLAC, OGG, Opus, M4A, WAV, AIFF, WMA, Matroska, and DSD. Update core and extended tags, embedded cover art, and custom fields (such as ISRC) with corruption-safe atomic replacement and keyboard-aware inputs that keep Save buttons visible.',
        specs: [
          'Single & Sequential Batch Edit',
          'Embedded Artwork Add/Replace/Remove',
          'Keyboard-Aware Inputs',
          'Atomic Rollback Safety',
        ],
        span: 'wide',
      },
      {
        id: 'dsp-visualizer',
        index: '05',
        title: '5-Band EQ, 11 Presets, ReplayGain & Loudness Enhancer',
        subtitle: 'Studio-calibrated acoustics with peak protection & Skip Silence',
        description:
          'Shape sound across 60Hz, 230Hz, 910Hz, 3.6kHz, and 14kHz with 11 calibrated presets (Flat, Warm Bass, Acoustic, Studio Vocal, Electronic, Rock, Hip-Hop, Jazz, Classical, Podcast / Voice, Late Night) plus Custom, hardware Loudness Enhancer (0 to +15 dB), Bass Boost (0–100%), Stereo Virtualizer (0–100%), real ReplayGain/R128 loudness normalization (Off / Track Gain / Album Gain, -6 dB to +6 dB pre-amp with peak clipping protection), Skip Silence, and a zero-jitter 60fps 24-band spectrum visualizer.',
        specs: [
          '11 Calibrated EQ Presets + Custom',
          'ReplayGain / R128 + Peak Protection',
          'Loudness Enhancer (0 to +15 dB)',
          'Skip Silence & 60fps 24-Band FFT',
        ],
        span: 'wide',
      },
      {
        id: 'playback-engine',
        index: '06',
        title: 'Configurable Crossfade, Sleep Fade-Out, Bluetooth & Typography',
        subtitle: 'Upgraded in v1.2 for effortless everyday listening',
        description:
          'Features gapless playback, selectable Smart Crossfade intervals (Off, 1.5s, 2.5s, 4.0s, 6.0s) with a 30s short-track safeguard, quick speed chips (0.75x–2.0x) with one-tap Reset controls, Gentle 3s Sleep Timer fade-out (15m/30m/45m/60m & End of Track), Smart Headset & Bluetooth AVRCP controls (Pause on disconnect & optional Auto-resume), two-tier HD artwork loading, Ethiopic/Amharic diacritic-safe typography with marquee titles, tactile haptics, and 48dp accessible touch targets.',
        specs: [
          'Crossfade (Off / 1.5s–6.0s)',
          'Quick Speed Chips & Reset Controls',
          'Bluetooth AVRCP & Sleep Fade-Out',
          'Ethiopic-Safe Type & Two-Tier HD Art',
        ],
        span: 'standard',
      },
      {
        id: 'lyrics-viewer',
        index: '07',
        title: 'Synced .LRC & Embedded Lyrics Viewer',
        subtitle: 'Added in v1.2 with tap-to-seek and Amharic-safe rendering',
        description:
          'Follow music line by line using timestamped .lrc sidecar files or embedded tag lyrics inside your local library. Tap any lyric line to seek immediately, import local .lrc files into isolated app-scoped lyrics storage, and read Ethiopic and multilingual lyrics cleanly without clipped diacritics.',
        specs: [
          'Auto-Scrolling Timestamped .LRC',
          'Embedded Tag Lyrics Support',
          'Tap-to-Seek Lyric Lines',
          'Local .LRC Import & Diacritic Safety',
        ],
        span: 'standard',
      },
      {
        id: 'smart-playlists-widgets',
        index: '08',
        title: 'Smart Playlists, Queue Reordering & 5 Matte Home Widgets',
        subtitle: 'Added in v1.2 with hardened JSON backup & .m3u8 export',
        description:
          'Automatically organize tracks into four protected local-history Smart Playlists (Most Played, Recently Played, Recently Added, Never Played), rename custom playlists, reorder the active queue with Up/Down controls or swipe-to-remove, and control playback from 5 matte #252526 home screen widgets paired with a thin-line double eighth-note icon. Back up and restore playlists and preferences via validated JSON (2 MB cap) or standard .m3u8 export, and check live artwork cache size.',
        specs: [
          '4 Protected Smart Playlists',
          'Up/Down Queue & Swipe-to-Remove',
          '5 Widgets: 4×1 · 2×1 · 3×1 · 4×2 · EQ',
          'JSON Backup (2 MB Cap) & .M3U8 Export',
        ],
        span: 'wide',
      },
    ],
    gestures: [
      {
        surface: 'Cover Art',
        gesture: 'Swipe Left / Right',
        action: 'Continuous track switching to Next or Previous track',
      },
      {
        surface: 'Cover Art',
        gesture: 'Double-Tap Left Third',
        action: 'Rewind playback by 10 seconds',
      },
      {
        surface: 'Cover Art',
        gesture: 'Double-Tap Center',
        action: 'Toggle Play / Pause immediately with tactile haptic feedback',
      },
      {
        surface: 'Cover Art',
        gesture: 'Double-Tap Right Third',
        action: 'Fast-forward playback by 10 seconds',
      },
      {
        surface: 'Cover Art',
        gesture: 'Vertical Drag Up / Down',
        action: 'Smooth volume adjustment with transient readout overlay',
      },
      {
        surface: 'Portrait Mini-Player',
        gesture: 'Tap or Swipe Up',
        action: 'Expand full Now Playing experience',
      },
      {
        surface: 'Portrait Mini-Player',
        gesture: 'Swipe Down',
        action: 'Stop playback and dismiss the mini-player',
      },
      {
        surface: 'Portrait Mini-Player',
        gesture: 'Swipe Left / Right on Track Area',
        action: 'Skip to Next or Previous track without leaving your library',
      },
      {
        surface: 'Landscape Minimized Orb',
        gesture: 'Tap Orb',
        action: 'Toggle Play / Pause while keeping the full workspace unobstructed',
      },
      {
        surface: 'Landscape Minimized Orb',
        gesture: 'Swipe Up on Orb',
        action: 'Restore the docked Studio Player console',
      },
    ],
    permissions: [
      {
        permission: 'INTERNET',
        scope: 'All Android Versions',
        requirement: 'Not Requested',
        purpose:
          'Explicitly omitted from the application manifest. Zema never connects to the internet.',
        safeguard:
          'OS-enforced network isolation guarantees zero data transmission, zero telemetry, and zero remote ad calls.',
      },
      {
        permission: 'READ_MEDIA_AUDIO / READ_EXTERNAL_STORAGE',
        scope: 'Android 13+ (Audio) · Android 12 and below (Storage)',
        requirement: 'Required',
        purpose:
          'Scans and indexes local audio files, folders, album artwork, and embedded track metadata on your device.',
        safeguard:
          'Fully compliant with Android 10–15+ Scoped Storage; all scanned catalog entries stay exclusively inside private local device storage and are never uploaded.',
      },
      {
        permission: 'READ_MEDIA_VIDEO',
        scope: 'Android 13+',
        requirement: 'Optional (On-Demand)',
        purpose:
          'Allows scanning local device video folders strictly for zero-copy Video-as-Audio background playback and local Video-to-Audio extraction.',
        safeguard:
          'Video decoding is bypassed during background audio playback; extracted audio is written locally to the Zema Vault.',
      },
      {
        permission: 'WRITE_EXTERNAL_STORAGE',
        scope: 'Android 9 and below only',
        requirement: 'Legacy Android Only',
        purpose:
          'Saves extracted audio files and updated metadata tags back to local storage on legacy Android operating systems.',
        safeguard:
          'Strictly scoped to Android 9 and below; Android 10–15+ relies exclusively on modern MediaStore and Storage Access Framework (SAF) with broad all-files storage access explicitly excluded.',
      },
      {
        permission: 'FOREGROUND_SERVICE & FOREGROUND_SERVICE_MEDIA_PLAYBACK',
        scope: 'All Android Versions',
        requirement: 'Required',
        purpose:
          'Maintains uninterrupted audio, video-audio, and Bluetooth AVRCP playback while the screen is locked or while using other apps.',
        safeguard:
          'Background media service is strictly isolated from external third-party app binding.',
      },
      {
        permission: 'POST_NOTIFICATIONS',
        scope: 'Android 13+',
        requirement: 'Optional (On-Demand)',
        purpose:
          'Displays native Android media playback controls (play, pause, seek, skip) in the notification shade and lock screen.',
        safeguard:
          'Used solely for active playback controls—never for marketing or promotional notifications.',
      },
      {
        permission: 'WAKE_LOCK',
        scope: 'All Android Versions',
        requirement: 'Required',
        purpose:
          'Prevents audio stutter or playback interruption during active listening while the display is turned off.',
        safeguard: 'Automatically released as soon as audio playback pauses or finishes.',
      },
      {
        permission: 'MODIFY_AUDIO_SETTINGS',
        scope: 'All Android Versions',
        requirement: 'Required',
        purpose:
          'Attaches the 5-band hardware equalizer, bass boost, and stereo virtualizer to Zema’s active audio playback session.',
        safeguard:
          'Affects only active audio session signal processing; makes no persistent system-wide changes.',
      },
      {
        permission: 'RECORD_AUDIO',
        scope: 'All Android Versions',
        requirement: 'Optional (On-Demand)',
        purpose:
          'Requested strictly on-demand ONLY if the user enables the Live 24-Band Audio Spectrum Visualizer. Android’s native Visualizer API requires this permission solely to read FFT frequency magnitudes from the active playback session.',
        safeguard:
          'Zema NEVER activates the device microphone, NEVER records voice or ambient sound, NEVER writes audio captures to storage, and has zero INTERNET permission. Declining this permission leaves all music, video-audio, equalizer, converter, and tag editing features 100% functional.',
      },
    ],
    securitySafeguards: [
      'Zero network permission and unencrypted HTTP traffic disabled: OS-level air-gapped boundary prevents any outbound connection.',
      'Full Android 10–15+ Scoped Storage compliance using modern MediaStore and Storage Access Framework (SAF), with broad all-files storage access explicitly excluded and legacy write limited to Android 9 and below.',
      'Cloud backup & device-transfer extraction explicitly disabled so listening history, lyrics, and playlists remain hardware-bound.',
      'Non-destructive local library upgrades protect user playlists, Smart Playlists, favorites, and custom metadata across every update.',
      'Strict incoming file validation, 2 MB JSON backup safety cap, canonical path confinement, and asynchronous background disk I/O protect local library imports, exports, and conversions.',
      'Video-to-Audio converter performs explicit frame-flag validation and rejects encrypted media streams to prevent corrupted output files.',
      'Atomic staged writes with integrity verification and rollback protection prevent audio file corruption during batch metadata edits.',
      'Background playback service is isolated from external third-party app binding, and track sharing uses validated, scoped system intents only when explicitly initiated by the user.',
    ],
    storeDistribution: [
      {
        name: 'Official alloy store Telegram Channel (@alloy_v1)',
        status: 'Verified Official',
        regionNote: 'Sole verified release announcements & official update channel',
        url: 'https://t.me/alloy_v1',
        verificationNote:
          'Always verify authentic alloy store announcements and store listing updates directly on @alloy_v1.',
      },
      {
        name: 'Palm Store',
        status: 'Launch Prep — Coming First',
        regionNote: 'Initial Launch Platform — Final launch preparation underway',
        url: null,
        verificationNote:
          'First official store target. Not yet live—a verified store link will be published here once the launch listing goes live.',
      },
      {
        name: 'Google Play',
        status: 'Pending Verification',
        regionNote: 'Planned second rollout after Palm Store — Track updates on @alloy_v1',
        url: null,
        verificationNote:
          'Not yet live. A verified store link will be published here only after review and approval complete.',
      },
      {
        name: 'Samsung Galaxy Store',
        status: 'Pending Verification',
        regionNote: 'Official Store Listing: Pending Verification — Track updates on @alloy_v1',
        url: null,
        verificationNote:
          'Not yet live. A verified store link will be published here only after review and approval complete.',
      },
      {
        name: 'Amazon Appstore',
        status: 'Pending Verification',
        regionNote: 'Official Store Listing: Pending Verification — Track updates on @alloy_v1',
        url: null,
        verificationNote:
          'Not yet live. A verified store link will be published here only after review and approval complete.',
      },
      {
        name: 'Huawei AppGallery',
        status: 'Pending Verification',
        regionNote: 'Official Store Listing: Pending Verification — Track updates on @alloy_v1',
        url: null,
        verificationNote:
          'Not yet live. A verified store link will be published here only after review and approval complete.',
      },
    ],
    versionHistory: [
      {
        version: '1.2',
        releaseDate: 'December 23, 2026 · Queued for Store Review',
        status: 'Ready for Launch',
        headline:
          'Completed Build — Synced Lyrics, Smart Playlists, 5 Matte Home Widgets & ReplayGain (14 Improvements)',
        compatibility: 'Android 8.0 – 15+ · Phones, Tablets & Foldables',
        highlights: [
          'Synced .LRC & Embedded Lyrics Viewer: Auto-scrolling timestamped .lrc sidecar and embedded tag lyrics with tap-to-seek, local .lrc import into isolated app-scoped lyrics storage, and Amharic-safe typography.',
          'Smart Playlists & Protected Virtual Lists: Live local-history Smart Playlists (Most Played, Recently Played, Recently Added, Never Played) protected from accidental deletion or rename.',
          'Queue Reordering & Swipe-to-Remove: Up/Down queue reordering and swipe-to-remove gestures paired with smooth animations and tactile haptic feedback.',
          '5 Matte Home Screen Widgets & App Icon: Slim Bar (4×1), Mini Pill (2×1), Controls Card (3×1), Studio Art (4×2 with rounded artwork), and Quick EQ (4×1 with direct Equalizer shortcut) paired with the refined thin-line double eighth-note #252526 icon.',
          'Real ReplayGain / R128 Loudness Normalization: Off, Track Gain, and Album Gain modes with -6 dB to +6 dB pre-amp adjustment and automatic peak clipping protection.',
          'Skip Silence & Configurable Crossfade Duration: Dead-air trimming (Skip Silence) plus selectable crossfade intervals (Off, 1.5s, 2.5s, 4.0s, 6.0s) with short-track safeguards.',
          'Hardware Loudness Enhancer & 11 EQ Presets: Added 0 dB to +15 dB Loudness Enhancer and expanded EQ presets to 11 (Flat, Warm Bass, Acoustic, Studio Vocal, Electronic, Rock, Hip-Hop, Jazz, Classical, Podcast / Voice, Late Night) plus Custom.',
          'Quick Speed Chips & One-Tap Reset Controls: Instant 0.75x, 1.0x, 1.25x, 1.5x, and 2.0x speed chips with one-tap Reset actions for speed, pitch, and equalizer controls.',
          'Playlist Rename & Live Artwork Cache Display: Rename custom playlists directly inside your library and view current local thumbnail cache size with quick cleanup.',
          'Hardened JSON Backup/Restore & .M3U8 Export: Portable JSON backup/restore with strict schema validation and a 2 MB safety cap alongside standard .m3u8 playlist export.',
          'Strict Scoped Storage & Legacy Scope Tightening: Broad all-files storage access explicitly excluded; legacy write permission strictly limited to Android 9 and below while Android 10–15+ uses Scoped Storage.',
          'Network & Sharing Intent Hardening: Unencrypted HTTP traffic explicitly disabled, canonical path confinement enforced on local imports/exports, and sharing intents validated strictly on user action.',
          'Video-to-Audio Converter Stream Integrity: Explicit frame-flag validation and automatic rejection of encrypted media streams protect local extraction reliability.',
          'Automated Store Build Numbering & System Bar Polish: Decoupled monotonic build numbering for clean store submissions alongside refined light/dark system bar styling.',
        ],
        privacyChanges:
          'Maintains 100% air-gapped zero-INTERNET privacy posture with zero ads/trackers, explicitly disables unencrypted HTTP traffic, enforces a 2 MB validation cap on JSON backups, keeps lyrics in isolated app-scoped storage, excludes broad all-files storage access, and limits legacy write permission to Android 9 and below.',
      },
      {
        version: '1.1',
        releaseDate: 'December 18, 2026 · Superseded Pre-Launch Milestone',
        status: 'Archived',
        headline:
          'Smart Crossfade, Gentle Sleep Fade-Out, Bluetooth AVRCP & HD Artwork (13 Improvements)',
        compatibility: 'Android 8.0 – 15+ · Phones, Tablets & Foldables',
        highlights: [
          'Two-Tier Album Artwork Loading: Fast downsampled thumbnails (~160×160px) for fluid list scrolling paired with uncompressed full-resolution original cover art in Now Playing.',
          'Strict Background Disk I/O: All storage and file-system checks execute asynchronously off the main thread for consistently lag-free navigation.',
          'Protected User Playlists & Favorites: Non-destructive local database upgrades guarantee custom playlists, favorites, and track metadata stay intact across app updates.',
          'Google Play Scoped Storage Compliance: Full modern MediaStore and Storage Access Framework (SAF) handling across Android 10–15+ with legacy storage flags removed.',
          'Smoother 60fps Live Spectrum: Eliminated redundant per-frame spectrum memory allocations for fluid, low-overhead audio visualization.',
          'Smart Track Crossfade: Optional 2.5s smooth crossfade on automatic track transitions with a 30-second short-track safeguard, manual-skip bypass, and fast ease-out fade-in curve.',
          'Gentle Sleep Timer Fade-Out & End of Track: Expanded presets (15m, 30m, 45m, 60m, and End of Track) with a smooth 3-second volume fade-out before pausing.',
          'Smart Headset & Bluetooth AVRCP Controls: Automatic Pause on disconnect, optional Auto-resume on connect for wired/Bluetooth audio, and full hardware media button support.',
          'Dynamic Mini-Player & System Bar Bottom Clearance: Smart inset padding keeps bottom list tracks, queues, and tool options clear of the mini-player, keyboard, and navigation bar.',
          'Amharic / Ethiopic Diacritic Safety & Marquee Titles: Generous vertical line-height prevents Ethiopic ascenders and diacritics from clipping, plus smooth marquee scrolling for long titles.',
          'Keyboard-Aware Dialogs, Search & Tag Editor: Responsive keyboard padding keeps text inputs and Save actions visible while typing.',
          'Tactile Haptic Feedback & 48dp Touch Targets: Refined haptic responses on playback, favorite, and multi-select actions alongside accessible 48dp minimum touch targets.',
          'Clean Empty States & Scanning Indicators: Centered icons, active loading spinners, and helpful messages across empty folders, playlists, video views, and searches.',
        ],
        privacyChanges:
          'Maintains 100% air-gapped zero-INTERNET privacy posture with zero ads/trackers while removing legacy external storage flags for full Android 10–15+ Scoped Storage compliance.',
      },
      {
        version: '1.0',
        releaseDate: 'December 18, 2026 · Internal Pre-Launch Baseline',
        status: 'Archived',
        headline: 'Initial Pre-Launch Air-Gapped Milestone',
        compatibility: 'Android 8.0+ · Phones, Tablets & Foldables',
        highlights: [
          '100% air-gapped offline architecture with zero INTERNET permission, zero ads, and cloud backup disabled.',
          'Gapless playback engine with ReplayGain, speed/pitch controls, A–B looping, and sleep timer.',
          'Zero-copy Video-as-Audio background playback across MP4, MKV, WebM, MOV, 3GP, and M4V folders.',
          'Built-in sequential Video-to-Audio converter with inline preview, trimming, and M4A / Lossless WAV / Stream Copy export.',
          'Native TagLib single and batch metadata & cover art editor with atomic corruption-safe writes.',
          '5-band hardware equalizer with 6 studio presets, Bass Boost, Stereo Virtualizer, and 60fps 24-band spectrum visualizer.',
          'Adaptive foldable & tablet 3-pane desktop workspace with full cover-art and mini-player gesture controls.',
        ],
        privacyChanges:
          'Initial privacy baseline established: zero network permission, strictly local-first database, and on-demand RECORD_AUDIO solely for FFT audio visualization.',
      },
    ],
    launchArticleSlug: 'zema-music-player-v1-2-update',
  },
  {
    slug: 'cine-player',
    name: 'Cine Player',
    releaseStatus: 'In Active Development • Pre-Release Specs Subject to Change',
    isAirGapped: false,
    preReleaseDisclaimer:
      'Disclaimer: Cine Player is currently in active development and is not yet publicly available for download. Listed features, UI, and technical specifications may evolve or change prior to official release.',
    tagline:
      'Universal video, adaptive streaming, and encrypted private vault media player—in active development.',
    shortDescription:
      'Currently in active development and not yet available for download. Planned for Palm Store first, followed by Google Play. Universal local video & audio playback, encrypted HTTPS/HLS/DASH/RTSP streaming, dedicated audio mode with zero-permission live 24-bar spectrum, PIN/biometric Private Vault, resizable floating PiP window, precision gesture controls with hold-for-2× speed, multi-band EQ, subtitles, A–B loop, and adaptive foldable/desktop workspace.',
    longDescription:
      'Cine Player brings a unified cinema, streaming, and listening environment to Android phones, tablets, foldables, and desktop windows—built on alloy store’s zero-server privacy model. Planned capabilities include local MP4, MKV, WebM, MOV, AVI, FLAC, Opus, and MP3 playback, user-initiated encrypted HTTPS, HLS (.m3u8), DASH (.mpd), and RTSP streaming, an isolated app-private vault protected by salted PBKDF2 PIN hashing and biometrics, and a resizable floating Picture-in-Picture window while multitasking. Unlike Zema Music Player (which is 100% air-gapped with zero network permission), Cine Player requests INTERNET strictly for user-initiated media streams—with zero developer servers and zero ads in the current pre-release build.',
    category: 'Video Players & Editors',
    operatingSystem: 'Android 7.0+ (Phones, Tablets, Foldables & Desktop Windows)',
    latestVersion: '1.0.0',
    releaseDate: '2026-12-22',
    priceModel: 'Pre-Release · Zero Ads in Current Build',
    networkPosture: 'Encrypted HTTPS Streaming Only (User-Initiated Streams)',
    privacySummary:
      'Zero developer servers, zero ads in the current pre-release build (future updates or channel-specific builds may support selected third-party ad networks, paid listings, or optional upgrades), local-first app-private internal storage, and INTERNET requested strictly for user-initiated HTTPS/HLS/DASH/RTSP streams. RECORD_AUDIO is NOT requested.',
    reviewerSummary:
      'App Store Reviewer Notice: Cine Player v1.0.0 (In Active Development — Pre-Release) operates with ZERO developer servers and collects NO personal user data. INTERNET and ACCESS_NETWORK_STATE are requested strictly to load user-initiated encrypted HTTPS, HLS, DASH, SmoothStreaming, or RTSP media streams (unencrypted HTTP is disabled by default). RECORD_AUDIO is NOT requested—the live 24-bar audio spectrum reads internal playback audio directly without microphone access. Sensitive vault items, history, and settings are kept in isolated app-private internal storage and excluded from OS cloud backups and device-transfer extraction. Zero ads are active in this pre-release build; future updates or channel-specific builds may integrate selected third-party advertising networks.',
    cloudBackupStatus:
      'Excluded (Vault media, playlists, history, and settings excluded from OS cloud backup & device transfer)',
    monetizationDisclosure:
      'The current Cine Player v1.0.0 pre-release build contains zero ads. Future updates or channel-specific builds (depending on the distribution store) may be supported by selected third-party advertising networks, paid listings, or optional in-app upgrades. Any change will be disclosed transparently on this page and in release notes before submission.',
    launchPrepNote:
      'In active development—not yet submitted or available for download. Planned rollout starts with Palm Store, followed by Google Play.',
    supportedAudioFormats: ['FLAC', 'Opus', 'MP3', 'M4A', 'WAV', 'OGG', 'AAC', 'ALAC', 'WMA', 'AMR'],
    supportedVideoFormats: ['MP4', 'MKV', 'WebM', 'MOV', 'AVI', 'TS', '3GP', 'M4V'],
    supportedStreamProtocols: ['HTTPS (Encrypted by Default)', 'HLS (.m3u8)', 'DASH (.mpd)', 'SmoothStreaming', 'RTSP'],
    supportedSubtitles: ['SRT', 'VTT', 'ASS', 'SSA'],
    keyMetrics: [
      { label: 'Network Scope', value: 'User-Initiated Streams' },
      { label: 'Microphone Access', value: 'Not Requested (Internal FFT)' },
      { label: 'Private Vault', value: 'PBKDF2 PIN + Biometrics' },
      { label: 'Release Target', value: 'Palm Store First' },
    ],
    catalogHighlights: [
      {
        title: 'Stream-Only Network',
        description:
          'Zero developer servers. INTERNET used strictly for user-initiated HTTPS, HLS, DASH, and RTSP streams.',
        iconKey: 'globe',
      },
      {
        title: 'Private Vault Security',
        description:
          'Isolated app-private storage with salted PBKDF2 PIN, biometrics, auto-lock, and screenshot blocking.',
        iconKey: 'shield',
      },
      {
        title: 'Floating PiP & Gestures',
        description:
          'Resizable 16:9 floating overlay, hold-for-2× speed, edge brightness/volume drags, and double-tap seek.',
        iconKey: 'pip',
      },
      {
        title: 'Zero-Permission Spectrum',
        description:
          'Dedicated audio mode with live 24-bar visualizer directly from playback audio—no microphone permission.',
        iconKey: 'sliders',
      },
    ],
    features: [
      {
        id: 'universal-streaming',
        index: '01',
        title: 'Universal Video & Adaptive Network Streaming',
        subtitle: 'Local library plus user-initiated encrypted streams',
        description:
          'Play local video and audio files smoothly alongside adaptive network streams you provide yourself—including HLS (.m3u8), DASH (.mpd), SmoothStreaming, and RTSP. Encrypted HTTPS is enforced by default, with unencrypted HTTP disabled to protect playback sessions on public networks.',
        specs: [
          'MP4 / MKV / WebM / MOV / AVI / TS',
          'HLS / DASH / SmoothStreaming / RTSP',
          'Encrypted HTTPS by Default',
          'Zero Developer Streaming Servers',
        ],
        span: 'wide',
      },
      {
        id: 'audio-mode-spectrum',
        index: '02',
        title: 'Dedicated Audio Mode & Zero-Permission Spectrum',
        subtitle: 'No microphone permission ever requested',
        description:
          'Switch seamlessly into a focused background listening interface for FLAC, Opus, MP3, M4A, WAV, and video soundtracks. The live 24-bar audio spectrum visualizer reads internal playback PCM directly—so RECORD_AUDIO is never requested or needed.',
        specs: [
          'FLAC / Opus / MP3 / M4A / WAV / AAC',
          'RECORD_AUDIO Not Requested',
          'Live 24-Bar Internal Visualizer',
          'Lock-Screen & Notification Controls',
        ],
        span: 'standard',
      },
      {
        id: 'private-vault',
        index: '03',
        title: 'Encrypted-Grade Private Vault Protection',
        subtitle: 'Isolated app-private internal storage',
        description:
          'Move sensitive local clips into an isolated vault hidden from system galleries and excluded from OS cloud backups. Access is protected by salted PBKDF2 PIN hashing (100,000 iterations), exponential brute-force lockout protection, optional biometric unlock, screenshot and screen-recording blocking while viewing vault items, and automatic locking when backgrounded.',
        specs: [
          'Salted PBKDF2 PIN (100,000 Iterations)',
          'Exponential Brute-Force Lockout',
          'Biometric Unlock & Auto-Lock',
          'Screenshot & Recording Blocking',
        ],
        span: 'standard',
      },
      {
        id: 'floating-pip',
        index: '04',
        title: 'Resizable Floating Picture-in-Picture Overlay',
        subtitle: 'On-demand multitasking window',
        description:
          'Keep videos playing in a draggable floating 16:9 window above other apps with Small, Medium, and Large size presets and instant playback controls. Overlay permission is requested strictly on demand only when you launch Floating PiP.',
        specs: [
          'Small / Medium / Large 16:9 Presets',
          'Draggable Edge-Safe Placement',
          'On-Demand Overlay Permission',
          'One-Tap Return to Full Screen',
        ],
        span: 'wide',
      },
      {
        id: 'precision-gestures',
        index: '05',
        title: 'Precision Gesture Controls & Hold-for-2× Speed',
        subtitle: 'Responsive touch control for video and audio',
        description:
          'Enjoy smooth horizontal swipe seeking, left-edge brightness and right-edge volume drags, double-tap ±10-second jumps, press-and-hold 2× fast playback, and pinch-to-zoom framing without cluttering the viewport.',
        specs: [
          'Press-and-Hold for 2× Speed',
          'Edge Brightness & Volume Sliders',
          'Double-Tap ±10s Seek',
          'Pinch-to-Zoom & Fit Modes',
        ],
        span: 'wide',
      },
      {
        id: 'eq-subtitles-ab',
        index: '06',
        title: 'Multi-Band EQ, Subtitles, A–B Loop & Sleep Timer',
        subtitle: 'Studio-grade playback controls built in',
        description:
          'Fine-tune audio with a multi-band equalizer and playback speed presets, load external .SRT, .VTT, and .ASS/.SSA subtitle tracks with clean synchronization, repeat sections precisely with A–B looping, and wind down with built-in sleep timers.',
        specs: [
          'Multi-Band Equalizer',
          'SRT / VTT / ASS / SSA Subtitles',
          'Precision A–B Section Loop',
          'Built-In Sleep Timer',
        ],
        span: 'standard',
      },
      {
        id: 'adaptive-workspace-m3u',
        index: '07',
        title: 'Adaptive Desktop, Tablet, Foldable Workspace & M3U8 Playlists',
        subtitle: 'Seamless continuity across every screen posture',
        description:
          'Automatically adapts from portrait phones to unfolded foldables (supporting both Book and Tabletop hinge postures), tablets, and desktop windows with side-by-side browsing and playback. Import and export standard M3U/M3U8 playlists stored inside a dedicated playlist folder in your device’s Documents directory.',
        specs: [
          'Book & Tabletop Foldable Postures',
          'Tablet & Desktop Split Workspace',
          'M3U / M3U8 Import & Export',
          'Local-First Playlist Storage',
        ],
        span: 'wide',
      },
    ],
    gestures: [
      {
        surface: 'Video Stage',
        gesture: 'Press & Hold',
        action: 'Temporarily accelerate playback to 2× speed until released',
      },
      {
        surface: 'Video Stage',
        gesture: 'Left-Edge Vertical Drag',
        action: 'Adjust screen brightness smoothly with instant readout',
      },
      {
        surface: 'Video Stage',
        gesture: 'Right-Edge Vertical Drag',
        action: 'Adjust media volume smoothly with instant readout',
      },
      {
        surface: 'Video Stage',
        gesture: 'Horizontal Drag / Double-Tap Sides',
        action: 'Precision scrub seek or jump backward/forward by 10 seconds',
      },
      {
        surface: 'Cover Art',
        gesture: 'Swipe Left / Right',
        action: 'Switch seamlessly to the next or previous item in your queue',
      },
      {
        surface: 'Cover Art',
        gesture: 'Double-Tap Center / Vertical Drag',
        action: 'Toggle Play / Pause immediately or adjust audio listening volume',
      },
      {
        surface: 'Floating PiP',
        gesture: 'Drag Anywhere / Tap Presets',
        action: 'Reposition the floating window or cycle Small, Medium, and Large 16:9 sizes',
      },
      {
        surface: 'Floating PiP',
        gesture: 'Tap Expand / Close',
        action: 'Return directly to the full player or dismiss the floating overlay cleanly',
      },
    ],
    permissions: [
      {
        permission: 'INTERNET & ACCESS_NETWORK_STATE',
        scope: 'All Android Versions',
        requirement: 'Required',
        purpose:
          'Connects strictly to user-initiated media stream URLs (HTTPS, HLS, DASH, SmoothStreaming, RTSP) and detects connectivity changes to pause or retry streams gracefully.',
        safeguard:
          'Zero developer servers, zero analytics, and encrypted HTTPS enforced by default with unencrypted HTTP disabled. If you play only local files, Cine Player sends zero network requests.',
      },
      {
        permission: 'RECORD_AUDIO',
        scope: 'All Android Versions',
        requirement: 'Not Requested',
        purpose:
          'Explicitly NOT declared. Cine Player’s live 24-bar audio spectrum visualizer reads internal playback PCM samples directly without accessing your device microphone.',
        safeguard:
          'OS-enforced microphone isolation guarantees the app can never record voice or ambient room audio.',
      },
      {
        permission: 'READ_MEDIA_VIDEO / READ_MEDIA_AUDIO / READ_MEDIA_VISUAL_USER_SELECTED',
        scope: 'Android 13+ (Selected Visual Media on Android 14+)',
        requirement: 'Required',
        purpose:
          'Discovers and plays local videos and audio tracks stored on your device, including partial selected-media access on Android 14+.',
        safeguard:
          'Strictly local-first scoped access. Media catalogs and thumbnails stay inside private on-device storage and are never uploaded.',
      },
      {
        permission: 'READ_EXTERNAL_STORAGE',
        scope: 'Android 12 and below only',
        requirement: 'Legacy Android Only',
        purpose:
          'Provides read-only access to local media files and external subtitle tracks on legacy Android versions prior to granular media permissions.',
        safeguard: 'Automatically inactive on Android 13 and newer operating systems.',
      },
      {
        permission: 'SYSTEM_ALERT_WINDOW',
        scope: 'All Android Versions',
        requirement: 'Optional (On-Demand)',
        purpose:
          'Requested only when the user explicitly opens the resizable floating Picture-in-Picture (PiP) overlay window above other apps.',
        safeguard:
          'Never requested at launch. Declining leaves full-screen, background audio, streaming, and Private Vault features completely functional.',
      },
      {
        permission: 'FOREGROUND_SERVICE & FOREGROUND_SERVICE_MEDIA_PLAYBACK',
        scope: 'All Android Versions',
        requirement: 'Required',
        purpose:
          'Keeps audio, video-audio, and user-initiated streams playing reliably when the screen turns off or while multitasking.',
        safeguard: 'Scoped exclusively to active user-initiated media playback sessions.',
      },
      {
        permission: 'WAKE_LOCK',
        scope: 'All Android Versions',
        requirement: 'Required',
        purpose:
          'Prevents display sleep during video playback and avoids audio dropouts when listening with the screen off.',
        safeguard: 'Released automatically when playback pauses or finishes.',
      },
      {
        permission: 'POST_NOTIFICATIONS',
        scope: 'Android 13+',
        requirement: 'Optional (On-Demand)',
        purpose:
          'Shows native media transport controls (play, pause, seek, skip) in the notification shade and lock screen.',
        safeguard: 'Used solely for active playback controls—never for promotional spam.',
      },
    ],
    securitySafeguards: [
      'Zero developer servers, zero behavioral analytics, and zero telemetry collection.',
      'Encrypted HTTPS enforced by default for network streams; unencrypted HTTP cleartext traffic is disabled.',
      'Private Vault items stay in isolated app-private internal storage hidden from system gallery apps and excluded from OS cloud backups and device transfers.',
      'Vault PIN secured with salted PBKDF2 hashing (100,000 iterations), exponential brute-force lockout protection, and optional biometric unlock.',
      'Screenshot and screen-recording blocking activates automatically while viewing Private Vault content, plus auto-lock when backgrounded.',
      'Live 24-bar audio visualizer operates on internal playback audio—RECORD_AUDIO microphone permission is never requested.',
      'Floating Picture-in-Picture overlay permission is requested strictly on demand when the user chooses to pop out a video.',
      'Zero ads active in the current launch-prep build; any future monetization updates will be disclosed transparently before release.',
    ],
    storeDistribution: [
      {
        name: 'Official alloy store Telegram Channel (@alloy_v1)',
        status: 'Verified Official',
        regionNote: 'Sole verified release announcements & launch-prep updates',
        url: 'https://t.me/alloy_v1',
        verificationNote:
          'Follow @alloy_v1 for exact Palm Store launch dates, release notes, and verified official store links.',
      },
      {
        name: 'Palm Store',
        status: 'Launch Prep — Coming First',
        regionNote: 'Initial Launch Platform — Final launch preparation underway',
        url: null,
        verificationNote:
          'Coming soon as Cine Player’s very first launch platform. A verified link will be published here as soon as the listing goes live.',
      },
      {
        name: 'Google Play',
        status: 'Pending Verification',
        regionNote: 'Planned second rollout after Palm Store — Track updates on @alloy_v1',
        url: null,
        verificationNote:
          'Not yet live. A verified store link will be published here only after review and approval complete.',
      },
      {
        name: 'Samsung Galaxy Store',
        status: 'Pending Verification',
        regionNote: 'Official Store Listing: Pending Verification — Track updates on @alloy_v1',
        url: null,
        verificationNote:
          'Not yet live. A verified store link will be published here only after review and approval complete.',
      },
      {
        name: 'Amazon Appstore',
        status: 'Pending Verification',
        regionNote: 'Official Store Listing: Pending Verification — Track updates on @alloy_v1',
        url: null,
        verificationNote:
          'Not yet live. A verified store link will be published here only after review and approval complete.',
      },
      {
        name: 'Huawei AppGallery',
        status: 'Pending Verification',
        regionNote: 'Official Store Listing: Pending Verification — Track updates on @alloy_v1',
        url: null,
        verificationNote:
          'Not yet live. A verified store link will be published here only after review and approval complete.',
      },
    ],
    versionHistory: [
      {
        version: '1.0.0',
        releaseDate: 'In Active Development · Pre-Release',
        status: 'In Active Development',
        headline: 'Pre-Release Target — Specs Subject to Change (Palm Store First, Then Google Play)',
        compatibility: 'Android 7.0+ · Phones, Tablets, Foldables & Desktop Windows',
        highlights: [
          'Universal Video & Adaptive Streaming: Smooth local playback (MP4, MKV, WebM, MOV, AVI, TS, 3GP, M4V) plus user-initiated encrypted HTTPS, HLS (.m3u8), DASH (.mpd), SmoothStreaming, and RTSP streams.',
          'Dedicated Audio Mode & Zero-Permission Spectrum: Background listening for FLAC, Opus, MP3, M4A, WAV, and video audio with a live 24-bar visualizer that never requests microphone access.',
          'Private Vault Security: Isolated app-private internal storage hidden from galleries, salted PBKDF2 PIN (100,000 iterations), exponential brute-force lockout, optional biometrics, auto-lock, and screenshot blocking.',
          'Resizable Floating Picture-in-Picture Overlay: Draggable 16:9 floating window with Small, Medium, and Large presets backed by on-demand overlay permission.',
          'Precision Gestures & Hold-for-2× Speed: Left-edge brightness drag, right-edge volume drag, double-tap ±10s seek, pinch-to-zoom, and hold-for-2× playback speed.',
          'Multi-Band EQ, Subtitles, A–B Loop & Sleep Timer: External SRT/VTT/ASS/SSA subtitle support, multi-band equalizer, section looping, and sleep timers.',
          'Adaptive Foldable/Desktop Workspace & M3U8 Playlists: Book & Tabletop hinge postures, wide split desktop layouts, and M3U/M3U8 playlist import/export.',
        ],
        privacyChanges:
          'Initial pre-release baseline: zero developer servers, zero ads in current pre-release build (future updates or channel-specific builds may support selected third-party ad networks, paid listings, or optional upgrades), INTERNET strictly for user-initiated encrypted streams, RECORD_AUDIO not requested, and cloud backup/transfer excluded.',
      },
    ],
    launchArticleSlug: 'cine-player-v1-0-0-coming-soon',
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: 'zema-music-player-v1-2-update',
    title:
      'Zema Music Player v1.2: Synced Lyrics, Smart Playlists, 5 Home Widgets & ReplayGain',
    subtitle:
      'Fourteen finalized upgrades introducing timestamped .lrc & embedded lyrics, protected Smart Playlists, 5 matte home screen widgets, ReplayGain/R128 normalization, Skip Silence, 11 EQ presets, and hardened offline security ahead of Palm Store submission.',
    category: 'Version Updates',
    publishedAt: '2026-12-23',
    publishedLabel: 'December 23, 2026',
    readTime: '5 min read',
    relatedAppSlug: 'zema',
    summary:
      'Zema Music Player v1.2 finalizes 14 major pre-launch upgrades—adding synced .lrc & embedded lyrics, 4 Smart Playlists with queue reordering, 5 matte home screen widgets, ReplayGain/R128 normalization, Skip Silence, 11 EQ presets with +15 dB Loudness Enhancer, and hardened JSON backup/restore.',
    keyTakeaways: [
      'Synced .LRC & Embedded Lyrics: Auto-scrolling timestamped lyrics with tap-to-seek, local .lrc import, and Amharic-safe typography.',
      'Smart Playlists & 5 Matte Widgets: 4 protected local-history Smart Playlists, Up/Down queue reordering, swipe-to-remove, and 5 #252526 home screen widgets (4×1, 2×1, 3×1, 4×2, Quick EQ).',
      'ReplayGain, Skip Silence & 11 EQ Presets: Track/Album loudness normalization with peak protection, configurable crossfade (Off–6.0s), +15 dB Loudness Enhancer, and quick speed chips.',
      'Hardened Air-Gapped Pre-Launch Build: Unencrypted HTTP disabled, 2 MB JSON backup cap, .m3u8 export, Scoped Storage compliance, and zero ads in the current build (Palm Store first, then Google Play).',
    ],
    sections: [
      {
        heading: 'Synced .LRC & Embedded Lyrics Viewer',
        paragraphs: [
          'Zema Music Player v1.2 adds a dedicated lyrics viewer supporting both timestamped .lrc sidecar files and embedded tag lyrics stored inside your music files. Active lines highlight and auto-scroll smoothly in sync with playback, and tapping any line jumps directly to that moment.',
          'Listeners can import local .lrc files directly into isolated app-scoped lyrics storage—with generous vertical line-height tuned so Amharic/Ethiopic ascenders and diacritics remain sharp and unclipped.',
        ],
      },
      {
        heading: 'Smart Playlists, Queue Reordering & 5 Matte Home Screen Widgets',
        paragraphs: [
          'Your local listening history now powers four protected Smart Playlists—Most Played, Recently Played, Recently Added, and Never Played—guarded so virtual playlists cannot be accidentally deleted or renamed. Custom playlists now support direct renaming, and the active playback queue gains Up/Down reordering plus swipe-to-remove with smooth animations and haptic feedback.',
          'Outside the app, v1.2 introduces a cohesive suite of 5 matte #252526 home screen widgets—Slim Bar (4×1), Mini Pill (2×1), Controls Card (3×1), Studio Art (4×2 with rounded album artwork), and Quick EQ (4×1 with direct Equalizer shortcut)—matching the refined thin-line double eighth-note app icon.',
        ],
      },
      {
        heading: 'ReplayGain / R128, Skip Silence, Loudness Enhancer & 11 EQ Presets',
        paragraphs: [
          'Audio control takes a major step forward with real ReplayGain and R128 loudness normalization (Off, Track Gain, or Album Gain) featuring a -6 dB to +6 dB pre-amp slider and automatic peak clipping protection, plus Skip Silence dead-air trimming and configurable crossfade durations (Off, 1.5s, 2.5s, 4.0s, and 6.0s).',
          'The 5-band hardware Equalizer Studio expands from 6 to 11 calibrated presets (Flat, Warm Bass, Acoustic, Studio Vocal, Electronic, Rock, Hip-Hop, Jazz, Classical, Podcast / Voice, and Late Night) alongside Custom, a 0 dB to +15 dB hardware Loudness Enhancer, quick speed chips (0.75x, 1.0x, 1.25x, 1.5x, 2.0x), and one-tap Reset controls for speed, pitch, and EQ.',
        ],
      },
      {
        heading: 'Hardened Backups, Converter Integrity & Pre-Launch Compliance',
        paragraphs: [
          'Rounding out all 14 finalized v1.2 improvements, Zema introduces portable JSON backup and restore (validated with a 2 MB file-size safety cap), standard .m3u8 playlist export, and live local thumbnail cache size inspection with quick cleanup.',
        ],
        bullets: [
          'Strict Air-Gapped & Network Hardening: Zero INTERNET permission maintained, unencrypted HTTP traffic explicitly disabled, canonical path confinement enforced on local imports/exports, and sharing intents validated strictly on user action.',
          'Scoped Storage & Legacy Bounds: Broad all-files storage access explicitly excluded; legacy write permission scoped strictly to Android 9 and below while Android 10–15+ runs on Scoped Storage.',
          'Converter Integrity & Build Readiness: Video-to-Audio converter enforces explicit frame-flag validation and rejects encrypted media streams; automated monotonic build numbering and refined light/dark system bars prepare the build for review.',
          'Pre-Launch Status & Monetization Disclosure: No @alloy apps are publicly published yet. Zema v1.2 is completed and queued for review (Palm Store first, then Google Play) with zero ads in this pre-release build. Future updates or channel-specific builds (depending on the distribution store) may be supported by selected third-party advertising networks, paid listings, or optional in-app upgrades, disclosed in advance.',
        ],
      },
    ],
  },
  {
    slug: 'cine-player-v1-0-0-coming-soon',
    title:
      'In Active Development: Cine Player v1.0.0 — Pre-Release Preview (Specs Subject to Change)',
    subtitle:
      'An upcoming @alloy app currently in active development—planned for Palm Store first, followed by Google Play. Listed features, UI, and technical specifications may evolve or change prior to official release.',
    category: 'Releases',
    publishedAt: '2026-12-22',
    publishedLabel: 'December 22, 2026',
    readTime: '4 min read',
    relatedAppSlug: 'cine-player',
    summary:
      'Cine Player v1.0.0 is currently in active development and not yet publicly available for download. Planned for Palm Store first and Google Play next, all listed features, UI, and technical specs remain subject to change before release.',
    keyTakeaways: [
      'Pre-Release Disclaimer: Cine Player is in active development—listed features, UI, and technical specifications may evolve or change prior to official release.',
      'Not Yet Downloadable: No @alloy apps are publicly published yet; live store links will be announced on @alloy_v1 once approved.',
      'Planned Playback & Vault: Local MP4/MKV/WebM/AVI/FLAC/Opus/MP3 files, user-initiated encrypted HTTPS/HLS/DASH/RTSP streams, PBKDF2 Private Vault, and live 24-bar visualizer without RECORD_AUDIO.',
      'Neutral Monetization Disclosure: Current pre-release build contains zero ads; future updates or channel-specific builds may support selected third-party ad networks, paid listings, or optional upgrades.',
    ],
    sections: [
      {
        heading: 'Active Development Status & Pre-Release Disclaimer',
        paragraphs: [
          'Cine Player v1.0.0 is currently in active development and is not yet publicly published or available for download. Listed features, UI, and technical specifications described on alloy store represent current pre-release engineering targets and may evolve or change prior to official release.',
          'Once engineering completes and review finishes, our planned rollout begins with Palm Store, followed by Google Play and additional official stores. Live verified store links will be announced immediately upon approval exclusively on this website and our official Telegram channel (@alloy_v1).',
        ],
      },
      {
        heading: 'Planned Playback, Floating PiP & Precision Gestures',
        paragraphs: [
          'Cine Player is designed to unite local video and audio libraries with adaptive user-initiated streaming (HLS .m3u8, DASH .mpd, SmoothStreaming, and RTSP). Encrypted HTTPS is enforced by default, with unencrypted HTTP disabled.',
          'Target everyday controls include Dedicated Audio Mode with a live 24-bar spectrum, a resizable Small/Medium/Large 16:9 Floating PiP window requested on demand, edge brightness and volume drags, press-and-hold 2× speed, a multi-band equalizer, SRT/VTT/ASS/SSA subtitles, A–B section looping, and M3U/M3U8 playlist import/export.',
        ],
      },
      {
        heading: 'How Cine Player’s Privacy Differs from Zema Music Player',
        paragraphs: [
          'Zema Music Player v1.2 (completed and ready for store submission) remains 100% air-gapped with zero INTERNET permission for strictly offline music listening. Because Cine Player is built to play live HTTPS/HLS/DASH/RTSP streams, it requests INTERNET and ACCESS_NETWORK_STATE strictly for those user-initiated connections—with zero developer servers.',
        ],
        bullets: [
          'Private Vault uses isolated app-private internal storage hidden from galleries, salted PBKDF2 PIN hashing (100,000 iterations), brute-force lockout protection, optional biometric unlock, auto-lock, and screenshot/recording blocking.',
          'RECORD_AUDIO is NOT requested—the live 24-bar audio visualizer reads internal playback audio directly without touching your microphone.',
          'Sensitive vault files, settings, playback history, and playlists are excluded from OS cloud backups and device-transfer extraction.',
          'Monetization disclosure: current pre-release builds contain zero ads, while future updates or channel-specific builds (depending on the distribution store) may be supported by selected third-party advertising networks, paid listings, or optional in-app upgrades.',
        ],
      },
    ],
  },
  {
    slug: 'zema-music-player-v1-1-update',
    title:
      'Zema Music Player v1.1: Smart Crossfade, Gentle Sleep Fade-Out, Bluetooth AVRCP & HD Artwork',
    subtitle:
      'Thirteen focused upgrades covering smart audio transitions, headset and Bluetooth automation, two-tier HD artwork loading, Android 10–15+ Scoped Storage compliance, and Ethiopic/Amharic diacritic-safe typography.',
    category: 'Version Updates',
    publishedAt: '2026-12-18',
    publishedLabel: 'December 18, 2026',
    readTime: '4 min read',
    relatedAppSlug: 'zema',
    summary:
      'Zema Music Player v1.1 delivers 13 audio, performance, compliance, and typography refinements—including Smart 2.5s Track Crossfade, 3-second Gentle Sleep Timer fade-out & End of Track, Bluetooth AVRCP controls, two-tier HD cover art, and Ethiopic/Amharic diacritic safety.',
    keyTakeaways: [
      'Smart 2.5s Track Crossfade on automatic transitions with a 30s short-track safeguard and punchy ease-out fade-in.',
      'Gentle Sleep Timer 3-second fade-out before pausing, plus 15m, 30m, 45m, 60m, and End of Track modes.',
      'Smart Headset & Bluetooth AVRCP controls with Pause on disconnect, optional Auto-resume on connect, and hardware media buttons.',
      'Two-tier HD artwork loading, strict background disk I/O, non-destructive playlist protection, Android 10–15+ Scoped Storage compliance, and Ethiopic/Amharic diacritic-safe typography.',
    ],
    sections: [
      {
        heading: 'Smart Track Crossfade & Gentle Sleep Timer Fade-Out',
        paragraphs: [
          'Version 1.1 introduces an optional 2.5-second Smart Track Crossfade engineered for real-world music libraries. Crossfade activates strictly on automatic track transitions, automatically skips tracks shorter than 30 seconds, bypasses manual Next/Previous taps so skips remain instantaneous, and uses a fast ease-out fade-in curve so punchy song intros never lose their opening beat.',
          'The Sleep Timer now offers 15m, 30m, 45m, 60m, and End of Track options. When your timer completes, Zema gently fades audio volume down to silence over the final 3 seconds before pausing and restoring your baseline listening volume cleanly.',
        ],
      },
      {
        heading: 'Smart Headset & Bluetooth AVRCP Controls',
        paragraphs: [
          'Wired headphones and Bluetooth audio setups now integrate seamlessly with Zema’s playback service. Pause on disconnect remains enabled by default for instant privacy when headphones unplug, while a new optional Auto-resume on connect toggle lets listeners automatically continue playback when reconnecting wired or Bluetooth audio.',
          'Full hardware media-button and Bluetooth AVRCP support ensures Play, Pause, Next, and Previous controls work reliably from earbuds, steering wheels, and lock-screen media sessions.',
        ],
      },
      {
        heading: 'Two-Tier HD Artwork, Background Performance & Scoped Storage Compliance',
        paragraphs: [
          'Scrolling large local music libraries is now dramatically lighter on memory thanks to Two-Tier Album Artwork Loading: library lists render crisp downsampled thumbnails (~160×160px), while opening Now Playing decodes full uncompressed original-resolution cover art asynchronously in the background. Combined with strict background disk I/O and eliminated per-frame spectrum allocations, scrolling and 60fps audio visualization stay effortlessly smooth.',
          'Under the hood, v1.1 strengthens local data durability and platform compliance: non-destructive database upgrades safeguard user playlists, favorites, and custom metadata across releases, and legacy external storage flags have been removed for full Google Play Scoped Storage compliance across Android 10–15+.',
        ],
      },
      {
        heading: 'Ethiopic / Amharic Typography Safety, Ergonomics & Keyboard Polish',
        paragraphs: [
          'Zema v1.1 introduces generous vertical typography metrics designed specifically so Ethiopic and Amharic ascenders and diacritics never clip, paired with smooth marquee scrolling for long track and artist titles across Now Playing and Mini-Player bars.',
        ],
        bullets: [
          'Dynamic bottom clearance automatically accounts for the active Mini-Player, system navigation bar, and soft keyboard so bottom list items are never covered.',
          'Keyboard-aware dialogs, search views, and the Audio Tag Editor keep text inputs and Save actions clearly visible while typing.',
          'Tactile haptic feedback across playback, favorite, and multi-select controls paired with accessible 48dp minimum touch targets.',
          'Clean empty states and active scanning indicators across empty folders, playlists, video libraries, and search results.',
        ],
      },
    ],
  },
  {
    slug: 'zema-music-player-launch',
    title: 'Introducing Zema Music Player v1.0: Air-Gapped Audio Engineering for Android',
    subtitle:
      'Our initial pre-launch baseline brings zero-internet privacy, zero-copy video-as-audio playback, native batch tag editing, and an adaptive foldable workspace to local audio libraries.',
    category: 'Releases',
    publishedAt: '2026-12-18',
    publishedLabel: 'December 18, 2026',
    readTime: '4 min read',
    relatedAppSlug: 'zema',
    summary:
      'Zema Music Player v1.0 established the internal pre-launch baseline for @alloy’s air-gapped audio player on alloy store—built without an INTERNET permission and queued for future official store submission starting with Palm Store.',
    keyTakeaways: [
      'Zero INTERNET permission and OS cloud backup disabled by design.',
      'Free zero-copy Video-as-Audio playback plus M4A, Lossless WAV, and Stream Copy extraction.',
      'Native TagLib single and batch cover art & metadata editor with atomic write protection.',
      '5-band hardware equalizer, live 24-band visualizer, and 3-pane foldable/tablet workspace.',
    ],
    sections: [
      {
        heading: 'Built Without a Network Stack',
        paragraphs: [
          'Modern media players routinely bundle telemetry pipelines, ad networks, and cloud sync prompts just to play local MP3 or FLAC files stored on your own phone. Zema Music Player takes the opposite engineering stance: it omits the Android INTERNET permission altogether.',
          'Because the operating system enforces network isolation at the permission boundary, Zema cannot phone home, log your listening habits, or download remote trackers. Automatic OS cloud backups and device-transfer extractions are likewise disabled so your personal library index, playlists, and preferences stay strictly inside your hardware.',
        ],
      },
      {
        heading: 'Zero-Copy Video-as-Audio & Local Audio Extraction',
        paragraphs: [
          'Many listeners keep lectures, concerts, and acoustic sessions inside local video folders. Zema’s Video Audio feature—free and enabled immediately on install—streams audio directly from MP4, MKV, WebM, MOV, 3GP, and M4V files in the background with video decoding disabled, saving battery and creating zero duplicate files.',
          'When you want a standalone audio track, the built-in Video-to-Audio Converter lets you preview clips inline, trim start and end points, set a custom filename, and queue sequential conversions to M4A (128–320 kbps AAC), Lossless Studio WAV, or Original Stream Copy directly into your private Zema Vault.',
        ],
      },
      {
        heading: 'Studio-Grade Tagging, Hardware Acoustics & Adaptive Layout',
        paragraphs: [
          'Zema integrates a native TagLib metadata engine for single-track and sequential batch editing across MP3, FLAC, OGG, Opus, M4A, WAV, AIFF, WMA, Matroska, and DSD—complete with embedded artwork replacement, extended fields like Composer, BPM, Lyrics, and ISRC, and atomic rollback protection.',
          'For acoustics and ergonomics, Zema pairs a 5-band hardware equalizer (60Hz to 14kHz), Bass Boost, Stereo Virtualizer, and 60fps 24-band spectrum visualizer with intuitive cover-art gestures and an automatic 3-pane desktop studio layout on tablets and unfolded foldables.',
        ],
        bullets: [
          'Verify official store releases exclusively through this website or our only official Telegram channel: @alloy_v1.',
          'Review every declared Android permission on Zema’s dedicated App Store compliance page (/apps/zema/privacy).',
        ],
      },
    ],
  },
  {
    slug: 'alloy-zero-server-privacy-charter',
    title: 'The alloy store Privacy Charter: Zero Developer Servers & Official Channel Verification',
    subtitle:
      'Our permanent commitment to first-party publishing, transparent monetization boundaries, and verified pre-launch communication for every @alloy app.',
    category: 'Policy & Security',
    publishedAt: '2026-12-17',
    publishedLabel: 'December 17, 2026',
    readTime: '3 min read',
    summary:
      'Establishing the universal governance rules that apply across every @alloy application prepared on alloy store—from zero-server storage to announcing verified live store links via @alloy_v1 once approved.',
    keyTakeaways: [
      'alloy store owns zero backend user-data servers and never sells or white-labels software.',
      'No @alloy apps are publicly published yet; live store links will appear only after approval.',
      'Official announcements and verified store links are published solely on this site and https://t.me/alloy_v1.',
    ],
    sections: [
      {
        heading: 'First-Party Accountability',
        paragraphs: [
          'Software trust erodes when apps quietly change ownership or bundle undocumented third-party tracking SDKs. alloy store publishes exclusively under its own official store accounts and never builds, sells, or white-labels software for external entities.',
          'Each product page links directly to a dedicated compliance route formatted for both everyday users and official store reviewers at Palm Store, Google Play, Samsung Galaxy Store, Amazon Appstore, and Huawei AppGallery.',
        ],
      },
      {
        heading: 'How to Verify Authentic alloy store Releases',
        paragraphs: [
          'Always install and update alloy store applications strictly through the official store links listed on this website. Never install repackaged binaries from unofficial mirror sites.',
          'Our sole official Telegram channel for release announcements, security advisories, and verified download links is https://t.me/alloy_v1 (@alloy_v1). Any other social account or channel claiming to represent alloy store or @alloy is unofficial.',
        ],
      },
    ],
  },
];

export const NEWS_CATEGORIES: Array<'All' | NewsCategory> = [
  'All',
  'Releases',
  'Version Updates',
  'Policy & Security',
];

export function getAppBySlug(slug: string): StudioApp | undefined {
  return STUDIO_APPS.find((app) => app.slug === slug);
}

export function getNewsBySlug(slug: string): NewsArticle | undefined {
  return NEWS_ARTICLES.find((article) => article.slug === slug);
}

export function filterNewsByCategory(
  articles: NewsArticle[],
  category: 'All' | NewsCategory
): NewsArticle[] {
  if (category === 'All') {
    return articles;
  }
  return articles.filter((article) => article.category === category);
}
