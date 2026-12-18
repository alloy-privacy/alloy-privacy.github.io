export type NewsCategory = 'Releases' | 'Version Updates' | 'Policy & Security';

export interface StudioPrinciple {
  id: string;
  index: string;
  title: string;
  summary: string;
  detail: string;
}

export interface StoreChannel {
  name: string;
  status: 'Verified Official' | 'Distribution Partner';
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
  surface: 'Cover Art' | 'Portrait Mini-Player' | 'Landscape Minimized Orb';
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

export interface AppVersionEntry {
  version: string;
  releaseDate: string;
  status: 'Latest Release' | 'Archived';
  headline: string;
  compatibility: string;
  highlights: string[];
  privacyChanges: string;
}

export interface StudioApp {
  slug: string;
  name: string;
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
  supportedAudioFormats: string[];
  supportedVideoFormats: string[];
  keyMetrics: Array<{ label: string; value: string }>;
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

export const STUDIO_IDENTITY = {
  brand: '@alloy',
  legalName: '@alloy Independent Software Studio',
  tagline: 'Air-gapped engineering. Local-first software.',
  manifesto:
    'We design and publish focused, zero-server software built exclusively under our own official store accounts. Your media, libraries, and preferences remain inside your device—never harvested, never brokered, and never routed through developer servers.',
  telegramHandle: '@alloy_v1',
  telegramUrl: 'https://t.me/alloy_v1',
  foundedYear: '2026',
  defaultBaseUrl: 'https://alloy.studio',
} as const;

export const STUDIO_PRINCIPLES: StudioPrinciple[] = [
  {
    id: 'first-party',
    index: '01',
    title: 'Exclusive First-Party Publishing',
    summary: 'Published strictly under official @alloy store accounts.',
    detail:
      '@alloy develops and distributes software solely under its own verified publisher accounts. We never white-label, resell, or transfer our applications to third-party entities.',
  },
  {
    id: 'zero-servers',
    index: '02',
    title: 'Zero Developer Servers & Local-First Storage',
    summary: 'Your data lives inside your device—not on our infrastructure.',
    detail:
      '@alloy owns and rents zero backend servers or external databases for collecting user data. Playlists, listening libraries, tags, and settings remain strictly inside private on-device storage.',
  },
  {
    id: 'justified-permissions',
    index: '03',
    title: 'Zero Unjustified Permissions',
    summary: 'Every single device permission is transparently documented.',
    detail:
      'We exclude hidden background telemetry services, undocumented SDKs, and speculative permissions. Each permission an app requests is mapped clearly on its dedicated compliance page.',
  },
  {
    id: 'transparent-monetization',
    index: '04',
    title: 'Transparent Monetization & App Lifecycle',
    summary: 'Clear disclosure across free, ad-supported, paid, or upgrade releases.',
    detail:
      'Depending on the product and future releases, @alloy software may be distributed free, supported by standard Google AdMob ads, sold directly on official app stores, or offer optional in-app upgrades. Any change in a future update is disclosed in advance.',
  },
];

export const MONETIZATION_MODELS = [
  {
    model: 'Free & Air-Gapped Releases',
    scope: 'e.g., Zema Music Player v1.0',
    disclosure:
      'Distributed free of charge with zero advertisements, zero tracking SDKs, and zero network permission. Operates completely offline.',
  },
  {
    model: 'Standard Ad-Supported Releases',
    scope: 'Selected future free apps or updates',
    disclosure:
      'Where an app is supported by standard Google AdMob advertising, network access and advertising disclosures are explicitly documented on that specific app’s privacy page prior to release.',
  },
  {
    model: 'Paid Official Store Releases',
    scope: 'Direct store purchase',
    disclosure:
      'Payments and billing receipts are processed solely by the official app store platform (Google Play, Samsung Galaxy Store, Amazon Appstore, or Huawei AppGallery). @alloy never sees or stores payment credentials.',
  },
  {
    model: 'Optional In-App Upgrades',
    scope: 'Store-managed feature unlocks',
    disclosure:
      'Optional one-time upgrades or entitlements are handled natively through the store billing framework with full release-note and privacy-page disclosure.',
  },
] as const;

export const STUDIO_APPS: StudioApp[] = [
  {
    slug: 'zema',
    name: 'Zema Music Player',
    tagline: '100% air-gapped offline audio studio for Android phones, tablets, and foldables.',
    shortDescription:
      'Zero-internet local music player with zero-copy video-as-audio playback, M4A/WAV/Stream-Copy converter, native TagLib batch cover art & tag editor, and a 5-band hardware equalizer with a live 24-band spectrum visualizer.',
    longDescription:
      'Zema Music Player is engineered from the ground up as a silent, local-first audio workstation. With zero INTERNET permission in its manifest and OS cloud backup explicitly disabled, Zema is structurally incapable of sending telemetry, listening habits, or file metadata off your device. It unifies gapless playback, zero-copy video-audio listening, lossless/AAC audio extraction, atomic tag editing, and a desktop-class adaptive workspace for foldables and tablets.',
    category: 'Music & Audio',
    operatingSystem: 'Android 8.0 and above (Phones, Tablets & Foldables)',
    latestVersion: '1.0',
    releaseDate: '2026-12-18',
    priceModel: 'Free · Zero Ads · Offline',
    networkPosture: '100% Air-Gapped (Zero INTERNET Permission)',
    privacySummary:
      'Zero INTERNET permission, zero ads, zero analytics, zero third-party trackers, and automatic cloud backup disabled. All libraries, playlists, and conversions stay strictly on-device.',
    reviewerSummary:
      'App Store Reviewer Notice: Zema Music Player declares NO network or internet permission, collects NO personal or device data, disables cloud backup/device-transfer extraction, and requests RECORD_AUDIO strictly on-demand solely to render the real-time audio spectrum visualizer from the active music session without microphone recording.',
    cloudBackupStatus: 'Disabled (OS cloud backup and device-transfer extraction explicitly turned off)',
    supportedAudioFormats: ['MP3', 'FLAC', 'WAV', 'OGG', 'Opus', 'M4A', 'AAC', 'ALAC', 'WebM'],
    supportedVideoFormats: ['MP4', 'MKV', 'WebM', 'MOV', '3GP', 'M4V'],
    keyMetrics: [
      { label: 'Network Permission', value: '0 (Air-Gapped)' },
      { label: 'Hardware EQ', value: '5-Band + 24-Band FFT' },
      { label: 'Video-to-Audio', value: 'M4A / WAV / Copy' },
      { label: 'Workspace', value: 'Portrait & 3-Pane Split' },
    ],
    features: [
      {
        id: 'air-gapped',
        index: '01',
        title: '100% Air-Gapped Offline Architecture',
        subtitle: 'Structurally incapable of network transmission',
        description:
          'Zema Music Player omits the Android INTERNET permission entirely. There are no ads, no analytics SDKs, no remote crash reporters, and OS cloud backup is disabled so playlists, favorites, and listening history never leave your hardware.',
        specs: ['Zero INTERNET Permission', 'Zero Ads & Trackers', 'Cloud Backup Disabled', 'Private On-Device Vault'],
        span: 'wide',
      },
      {
        id: 'video-as-audio',
        index: '02',
        title: 'Zero-Copy Video-as-Audio Playback',
        subtitle: 'Free and active on install',
        description:
          'Play audio directly from device video folders in the background with video decoding disabled—eliminating duplicate files while retaining full equalizer, playback speed, pitch control, and a dedicated morphing video mini-player.',
        specs: ['MP4 / MKV / WebM / MOV / 3GP / M4V', 'Zero Duplicate Storage', 'Full DSP & Lockscreen Controls'],
        span: 'standard',
      },
      {
        id: 'video-converter',
        index: '03',
        title: 'Built-In Video-to-Audio Converter',
        subtitle: 'Sequential batch queue with inline preview & trim',
        description:
          'Audition clips inline before converting, set precise start/end trim boundaries and custom filenames, and process sequential queues into M4A (AAC 128–320 kbps), Lossless Studio WAV, or Original Stream Copy directly into the Zema Vault.',
        specs: ['M4A (128 / 192 / 256 / 320 kbps)', 'Lossless WAV PCM', 'Original Stream Copy', 'Auto-Indexed to Library'],
        span: 'standard',
      },
      {
        id: 'taglib-editor',
        index: '04',
        title: 'Native TagLib Batch Cover Art & Metadata Editor',
        subtitle: 'Atomic staged writes with rollback integrity',
        description:
          'Inspect and edit single tracks or sequential batches across MP3, FLAC, OGG, Opus, M4A, WAV, AIFF, WMA, Matroska, and DSD. Update Title, Artist, Album, Album Artist, Genre, Year, Track/Disc numbers, Composer, BPM, Copyright, Lyrics, custom tags (such as ISRC), and embedded artwork with corruption-safe atomic replacement.',
        specs: ['Single & Sequential Batch Edit', 'Embedded Artwork Add/Replace/Remove', 'Extended & Custom Tags', 'Atomic Rollback Safety'],
        span: 'wide',
      },
      {
        id: 'dsp-visualizer',
        index: '05',
        title: '5-Band Hardware Equalizer & Live 24-Band Spectrum',
        subtitle: 'Studio-calibrated acoustics and 60fps real-time visuals',
        description:
          'Shape sound in real time across 60Hz, 230Hz, 910Hz, 3.6kHz, and 14kHz with a smooth frequency curve, 6 calibrated presets (Flat, Warm Bass, Acoustic, Studio Vocal, Electronic, Late Night) plus Custom, Bass Boost (0–100%), Stereo Virtualizer (0–100%), and a 60fps 24-band spectrum visualizer.',
        specs: ['5-Band Hardware EQ', '6 Calibrated Presets + Custom', 'Bass Boost & Virtualizer', '60fps 24-Band Visualizer'],
        span: 'wide',
      },
      {
        id: 'playback-engine',
        index: '06',
        title: 'Gapless Playback & Adaptive Desktop Workspace',
        subtitle: 'Built for pocket listening and unfolded tablets',
        description:
          'Includes gapless transitions, crossfade (Off to 8.0s), ReplayGain Track/Album normalization, 0.5x–2.0x speed, 0.75x–1.5x pitch, A–B section looping, sleep timer, and automatic transformation from a focused portrait player into a 3-pane landscape studio on tablets and foldables.',
        specs: ['Gapless & Crossfade', 'ReplayGain & A–B Loop', '0.5x–2.0x Speed / Pitch', '3-Pane Foldable Layout'],
        span: 'standard',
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
        action: 'Toggle Play / Pause immediately',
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
        purpose: 'Explicitly omitted from the application manifest. Zema never connects to the internet.',
        safeguard: 'OS-enforced network isolation guarantees zero data transmission, zero telemetry, and zero remote ad calls.',
      },
      {
        permission: 'READ_MEDIA_AUDIO / READ_EXTERNAL_STORAGE',
        scope: 'Android 13+ (Audio) · Android 12 and below (Storage)',
        requirement: 'Required',
        purpose: 'Scans and indexes local audio files, folders, album artwork, and embedded track metadata on your device.',
        safeguard: 'All scanned catalog entries stay exclusively inside private local device storage and are never uploaded.',
      },
      {
        permission: 'READ_MEDIA_VIDEO',
        scope: 'Android 13+',
        requirement: 'Optional (On-Demand)',
        purpose: 'Allows scanning local device video folders strictly for zero-copy Video-as-Audio background playback and local Video-to-Audio extraction.',
        safeguard: 'Video decoding is bypassed during background audio playback; extracted audio is written locally to the Zema Vault.',
      },
      {
        permission: 'WRITE_EXTERNAL_STORAGE',
        scope: 'Android 10 and below only',
        requirement: 'Legacy Android Only',
        purpose: 'Saves extracted audio files and updated metadata tags back to local storage on legacy Android operating systems.',
        safeguard: 'Strictly scoped to legacy OS versions; modern Android versions rely on scoped storage and atomic file replacement.',
      },
      {
        permission: 'FOREGROUND_SERVICE & FOREGROUND_SERVICE_MEDIA_PLAYBACK',
        scope: 'All Android Versions',
        requirement: 'Required',
        purpose: 'Maintains uninterrupted audio and video-audio playback while the screen is locked or while using other apps.',
        safeguard: 'Background media service is strictly isolated from external third-party app binding.',
      },
      {
        permission: 'POST_NOTIFICATIONS',
        scope: 'Android 13+',
        requirement: 'Optional (On-Demand)',
        purpose: 'Displays native Android media playback controls (play, pause, seek, skip) in the notification shade and lock screen.',
        safeguard: 'Used solely for active playback controls—never for marketing or promotional notifications.',
      },
      {
        permission: 'WAKE_LOCK',
        scope: 'All Android Versions',
        requirement: 'Required',
        purpose: 'Prevents audio stutter or playback interruption during active listening while the display is turned off.',
        safeguard: 'Automatically released as soon as audio playback pauses or finishes.',
      },
      {
        permission: 'MODIFY_AUDIO_SETTINGS',
        scope: 'All Android Versions',
        requirement: 'Required',
        purpose: 'Attaches the 5-band hardware equalizer, bass boost, and stereo virtualizer to Zema’s active audio playback session.',
        safeguard: 'Affects only active audio session signal processing; makes no persistent system-wide changes.',
      },
      {
        permission: 'RECORD_AUDIO',
        scope: 'All Android Versions',
        requirement: 'Optional (On-Demand)',
        purpose: 'Requested strictly on-demand ONLY if the user enables the Live 24-Band Audio Spectrum Visualizer. Android’s native Visualizer API requires this permission solely to read FFT frequency magnitudes from the active playback session.',
        safeguard: 'Zema NEVER activates the device microphone, NEVER records voice or ambient sound, NEVER writes audio captures to storage, and has zero INTERNET permission. Declining this permission leaves all music, video-audio, equalizer, converter, and tag editing features 100% functional.',
      },
    ],
    securitySafeguards: [
      'Zero network permission: OS-level air-gapped boundary prevents any outbound connection.',
      'Cloud backup & device-transfer extraction explicitly disabled so listening history and playlists remain hardware-bound.',
      'Strict incoming file validation and path confinement protect the local Zema Vault during audio imports and conversions.',
      'Atomic staged writes with integrity verification and rollback protection prevent audio file corruption during batch metadata edits.',
      'Background playback service is isolated from external third-party app binding, and track sharing uses scoped system permissions only when explicitly initiated by the user.',
    ],
    storeDistribution: [
      {
        name: 'Official @alloy Telegram Channel (@alloy_v1)',
        status: 'Verified Official',
        regionNote: 'Primary release announcements & verified store links',
        url: 'https://t.me/alloy_v1',
        verificationNote: 'Always cross-check store listings and release hashes announced on @alloy_v1.',
      },
      {
        name: 'Samsung Galaxy Store',
        status: 'Distribution Partner',
        regionNote: 'Official @alloy publisher listing (Rolling out)',
        url: null,
        verificationNote: 'Verify publisher is listed as @alloy before installing.',
      },
      {
        name: 'Amazon Appstore',
        status: 'Distribution Partner',
        regionNote: 'Official @alloy publisher listing (Rolling out)',
        url: null,
        verificationNote: 'Verify publisher is listed as @alloy before installing.',
      },
      {
        name: 'Huawei AppGallery',
        status: 'Distribution Partner',
        regionNote: 'Official @alloy publisher listing (Rolling out)',
        url: null,
        verificationNote: 'Verify publisher is listed as @alloy before installing.',
      },
      {
        name: 'Google Play',
        status: 'Distribution Partner',
        regionNote: 'Official @alloy publisher listing (Rolling out)',
        url: null,
        verificationNote: 'Only install from official store links published here or on @alloy_v1.',
      },
    ],
    versionHistory: [
      {
        version: '1.0',
        releaseDate: 'December 18, 2026',
        status: 'Latest Release',
        headline: 'Initial Flagship Air-Gapped Release',
        compatibility: 'Android 8.0+ · Phones, Tablets & Foldables',
        highlights: [
          '100% air-gapped offline architecture with zero INTERNET permission, zero ads, and cloud backup disabled.',
          'Gapless playback engine with crossfade (Off–8.0s), ReplayGain, speed/pitch controls, A–B looping, and sleep timer.',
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
    launchArticleSlug: 'zema-music-player-launch',
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: 'zema-music-player-launch',
    title: 'Introducing Zema Music Player v1.0: Air-Gapped Audio Engineering for Android',
    subtitle:
      'Our flagship release brings zero-internet privacy, zero-copy video-as-audio playback, native batch tag editing, and an adaptive foldable workspace to local audio libraries.',
    category: 'Releases',
    publishedAt: '2026-12-18',
    publishedLabel: 'December 18, 2026',
    readTime: '4 min read',
    relatedAppSlug: 'zema',
    summary:
      'Zema Music Player v1.0 launches as @alloy’s flagship software release—built without an INTERNET permission, free of ads and trackers, and engineered for audiophiles who own their music and video files.',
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
    slug: 'zema-v1-offline-dsp-and-tag-architecture',
    title: 'Inside Zema v1.0: Hardware Equalizer, Gesture Ergonomics & Atomic Tag Safety',
    subtitle:
      'How we engineered low-latency audio tuning, corruption-safe metadata writes, and seamless portrait-to-landscape continuity without external services.',
    category: 'Version Updates',
    publishedAt: '2026-12-18',
    publishedLabel: 'December 18, 2026',
    readTime: '3 min read',
    relatedAppSlug: 'zema',
    summary:
      'A closer look at the user-facing acoustic controls, cover-art gesture grammar, and atomic file safety guarantees shipping in Zema Music Player v1.0.',
    keyTakeaways: [
      '6 calibrated equalizer presets plus real-time 5-band tuning, Bass Boost, and Stereo Virtualizer.',
      'Full gesture support across Cover Art, Portrait Mini-Player, and Landscape Minimized Orb.',
      'Atomic staged writes protect local audio files from corruption if a batch tag edit is interrupted.',
    ],
    sections: [
      {
        heading: 'Precision Acoustics Without Microphone Access',
        paragraphs: [
          'Zema attaches its 5-band hardware equalizer (60Hz, 230Hz, 910Hz, 3.6kHz, 14kHz), Bass Boost, and Stereo Virtualizer directly to the active playback session. Listeners can switch between Flat, Warm Bass, Acoustic, Studio Vocal, Electronic, Late Night, or Custom curves on the fly.',
          'If you choose to enable the 60fps 24-band Live Audio Spectrum Visualizer, Android requires an on-demand RECORD_AUDIO permission purely to read FFT frequency bands from the active playback session. Zema never accesses your microphone, never records voice, and leaves every other feature fully functional if declined.',
        ],
      },
      {
        heading: 'Adaptive Multi-Device Ergonomics',
        paragraphs: [
          'In portrait orientation, Zema stays focused and one-handed: swipe cover art left or right to switch tracks, double-tap thirds to seek ±10s or play/pause, drag vertically for volume, and swipe the mini-player up or down to expand or dismiss.',
          'Rotate to landscape or unfold a tablet/foldable and the interface transforms automatically into a 3-pane desktop workspace—docking a collapsible navigation rail, wide library/tools stage, and a bottom-right Studio Player console that collapses into an unobtrusive orb.',
        ],
      },
    ],
  },
  {
    slug: 'alloy-zero-server-privacy-charter',
    title: 'The @alloy Privacy Charter: Zero Developer Servers & Official Channel Verification',
    subtitle:
      'Our permanent studio commitment to first-party publishing, transparent monetization boundaries, and verified distribution.',
    category: 'Policy & Security',
    publishedAt: '2026-12-17',
    publishedLabel: 'December 17, 2026',
    readTime: '3 min read',
    summary:
      'Establishing the universal governance rules that apply across every @alloy application—from zero-server storage to verifying authentic builds via @alloy_v1.',
    keyTakeaways: [
      '@alloy owns zero backend user-data servers and never sells or white-labels software.',
      'Every app maintains its own dedicated reviewer-ready /privacy compliance route.',
      'Official announcements and verified store links are published solely on this site and https://t.me/alloy_v1.',
    ],
    sections: [
      {
        heading: 'First-Party Accountability',
        paragraphs: [
          'Software trust erodes when apps quietly change ownership or bundle undocumented third-party tracking SDKs. @alloy publishes exclusively under its own official store accounts and never builds, sells, or white-labels software for external entities.',
          'Each product page links directly to a dedicated compliance route formatted for both everyday users and official store reviewers at Samsung Galaxy Store, Amazon Appstore, Huawei AppGallery, and Google Play.',
        ],
      },
      {
        heading: 'How to Verify Authentic @alloy Releases',
        paragraphs: [
          'Always install and update @alloy applications strictly through the official store links listed on this website. Never install repackaged binaries from unofficial mirror sites.',
          'Our sole official Telegram channel for release announcements, security advisories, and verified download links is https://t.me/alloy_v1 (@alloy_v1). Any other social account or channel claiming to represent @alloy is unofficial.',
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
