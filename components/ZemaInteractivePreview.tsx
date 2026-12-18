'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Disc3,
  FileAudio,
  Film,
  Maximize2,
  Minimize2,
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Sliders,
  Smartphone,
  Tablet,
  Tag,
  WifiOff,
} from 'lucide-react';

type WorkspaceMode = 'landscape' | 'portrait';
type PreviewTab = 'player' | 'equalizer' | 'converter' | 'tagger';

interface EqPreset {
  name: string;
  bands: [number, number, number, number, number];
}

const EQ_FREQUENCIES = ['60Hz', '230Hz', '910Hz', '3.6kHz', '14kHz'] as const;

const EQ_PRESETS: EqPreset[] = [
  { name: 'Flat', bands: [0, 0, 0, 0, 0] },
  { name: 'Warm Bass', bands: [6, 4, 0, -1, 1] },
  { name: 'Acoustic', bands: [2, 3, 1, 3, 2] },
  { name: 'Studio Vocal', bands: [-2, 1, 4, 3, 1] },
  { name: 'Electronic', bands: [5, 2, -1, 3, 5] },
  { name: 'Late Night', bands: [-1, 2, 1, -1, -3] },
];

const DEMO_TRACKS = [
  {
    title: 'Midnight Analog Session',
    artist: 'Studio Master · Local Vault',
    format: 'FLAC · 24-bit / 96 kHz',
    duration: '04:18',
  },
  {
    title: 'Acoustic Lecture Recording',
    artist: 'Video Audio · Zero-Copy',
    format: 'MKV Audio Stream · No Video Decode',
    duration: '12:44',
  },
  {
    title: 'Field Tape 04 (Trimmed)',
    artist: 'Zema Vault · Extracted',
    format: 'M4A · AAC 320 kbps',
    duration: '03:52',
  },
] as const;

export default function ZemaInteractivePreview() {
  const [workspaceMode, setWorkspaceMode] = useState<WorkspaceMode>('landscape');
  const [activeTab, setActiveTab] = useState<PreviewTab>('player');
  const [isPlaying, setIsPlaying] = useState(true);
  const [trackIndex, setTrackIndex] = useState(0);
  const [orbMinimized, setOrbMinimized] = useState(false);
  const [activePreset, setActivePreset] = useState<string>('Acoustic');
  const [eqBands, setEqBands] = useState<[number, number, number, number, number]>([2, 3, 1, 3, 2]);
  const [outputFormat, setOutputFormat] = useState<'M4A 320 kbps' | 'Lossless WAV' | 'Stream Copy'>(
    'M4A 320 kbps'
  );
  const [gestureFeedback, setGestureFeedback] = useState<string>(
    'Double-tap cover thirds (-10s / Play / +10s) · Swipe horizontally to skip'
  );

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const eqBandsRef = useRef(eqBands);
  const eqSignature = eqBands.join(',');

  useEffect(() => {
    eqBandsRef.current = eqSignature
      .split(',')
      .map(Number) as [number, number, number, number, number];
  }, [eqSignature]);

  const currentTrack = DEMO_TRACKS[trackIndex];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let frameId = 0;
    let phase = 0;

    const drawFrame = () => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      const barCount = 24;
      const gap = 4;
      const barWidth = (width - gap * (barCount - 1)) / barCount;
      const bands = eqBandsRef.current;

      for (let i = 0; i < barCount; i++) {
        const eqIdx = Math.min(4, Math.floor((i / barCount) * 5));
        const eqBoost = (bands[eqIdx] + 6) / 12; // 0..1
        const wave = isPlaying
          ? 0.42 +
            0.34 * Math.sin(phase * 1.9 + i * 0.48) +
            0.18 * Math.cos(phase * 3.1 - i * 0.27)
          : 0.14;
        const normalized = Math.max(0.08, Math.min(0.95, wave * (0.65 + eqBoost * 0.55)));
        const barHeight = Math.round(normalized * (height - 8));
        const x = i * (barWidth + gap);
        const y = height - barHeight;

        ctx.fillStyle = i % 6 === 0 ? '#4C8BF5' : i > 18 ? '#34A853' : '#EAEAEA';
        ctx.globalAlpha = isPlaying ? 0.88 : 0.35;
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barHeight, 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (isPlaying && !prefersReduced) {
        phase += 0.045;
        frameId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [isPlaying, activeTab, workspaceMode]);

  const handlePresetChange = (preset: EqPreset) => {
    setActivePreset(preset.name);
    setEqBands([...preset.bands] as [number, number, number, number, number]);
  };

  const handleBandSlider = (idx: number, val: number) => {
    const next: [number, number, number, number, number] = [...eqBands];
    next[idx] = val;
    setEqBands(next);
    setActivePreset('Custom');
  };

  const handleNextTrack = () => {
    setTrackIndex((prev) => (prev + 1) % DEMO_TRACKS.length);
    setGestureFeedback('Skipped to next local track');
  };

  const handlePrevTrack = () => {
    setTrackIndex((prev) => (prev - 1 + DEMO_TRACKS.length) % DEMO_TRACKS.length);
    setGestureFeedback('Returned to previous local track');
  };

  const navItems: Array<{ id: PreviewTab; label: string; icon: typeof Music2 }> = [
    { id: 'player', label: 'Now Playing', icon: Music2 },
    { id: 'equalizer', label: '5-Band EQ', icon: Sliders },
    { id: 'converter', label: 'Converter', icon: Film },
    { id: 'tagger', label: 'Tag Editor', icon: Tag },
  ];

  const renderMainStage = () => {
    if (activeTab === 'equalizer') {
      return (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#A0A0A5]">
                Hardware Audio DSP · Preset: {activePreset}
              </p>
              <h4 className="text-sm font-semibold text-[#EAEAEA]">
                5-Band Equalizer &amp; Live 24-Band Spectrum
              </h4>
            </div>
            <span className="font-mono text-[11px] text-[#34A853]">60fps Local FFT</span>
          </div>

          <div className="rounded-xl border border-white/[0.06] bg-[#1E1E1F] p-3">
            <canvas
              ref={canvasRef}
              width={480}
              height={84}
              className="h-20 w-full"
              aria-label="Live 24-band audio spectrum visualizer demonstration"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {EQ_PRESETS.map((preset) => (
              <button
                key={preset.name}
                type="button"
                onClick={() => handlePresetChange(preset)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                  activePreset === preset.name
                    ? 'bg-[#EAEAEA] text-[#111113]'
                    : 'border border-white/[0.08] bg-[#2D2D2F] text-[#A0A0A5] hover:text-[#EAEAEA]'
                }`}
              >
                {preset.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-5 gap-2 pt-1">
            {EQ_FREQUENCIES.map((freq, idx) => (
              <div
                key={freq}
                className="flex flex-col items-center rounded-lg border border-white/[0.06] bg-[#1E1E1F] px-2 py-2.5"
              >
                <span className="font-mono text-[10px] text-[#4C8BF5]">
                  {eqBands[idx] > 0 ? `+${eqBands[idx]}` : eqBands[idx]} dB
                </span>
                <input
                  type="range"
                  min={-6}
                  max={6}
                  step={1}
                  value={eqBands[idx]}
                  onChange={(e) => handleBandSlider(idx, Number(e.target.value))}
                  aria-label={`${freq} equalizer band`}
                  className="my-2 h-1.5 w-full accent-[#EAEAEA] cursor-pointer"
                />
                <span className="font-mono text-[10px] text-[#A0A0A5]">{freq}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (activeTab === 'converter') {
      return (
        <div className="space-y-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#A0A0A5]">
              Sequential FIFO Queue · Local Zema Vault Output
            </p>
            <h4 className="text-sm font-semibold text-[#EAEAEA]">
              Video-to-Audio Converter &amp; Trim Studio
            </h4>
          </div>

          <div className="rounded-xl border border-white/[0.06] bg-[#1E1E1F] p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <Film className="h-4 w-4 text-[#4C8BF5]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#EAEAEA]">
                    Live_Acoustic_Session.mkv
                  </p>
                  <p className="font-mono text-[11px] text-[#A0A0A5]">
                    Trim: 00:12 → 04:04 · Inline Audio Preview Ready
                  </p>
                </div>
              </div>
              <span className="font-mono text-[11px] text-[#34A853]">Offline</span>
            </div>

            <div className="mt-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#A0A0A5]">
                Target Format
              </p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(['M4A 320 kbps', 'Lossless WAV', 'Stream Copy'] as const).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setOutputFormat(fmt)}
                    className={`rounded-lg px-2.5 py-2 font-mono text-[11px] transition-colors cursor-pointer ${
                      outputFormat === fmt
                        ? 'bg-[#EAEAEA] font-semibold text-[#111113]'
                        : 'border border-white/[0.08] bg-[#2D2D2F] text-[#A0A0A5] hover:text-[#EAEAEA]'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-[11px] text-[#A0A0A5]">
              <span>Destination: Zema Vault</span>
              <span className="text-[#EAEAEA]">Output: {outputFormat}</span>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === 'tagger') {
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#A0A0A5]">
                Native TagLib Engine · Atomic Staged Writes
              </p>
              <h4 className="text-sm font-semibold text-[#EAEAEA]">
                Single &amp; Batch Metadata &amp; Cover Art Editor
              </h4>
            </div>
            <span className="font-mono text-[11px] text-[#34A853]">Rollback Protected</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 rounded-xl border border-white/[0.06] bg-[#1E1E1F] p-4 font-mono text-xs">
            <div>
              <span className="text-[10px] uppercase text-[#8E8E98]">Title</span>
              <p className="mt-0.5 text-[#EAEAEA]">{currentTrack.title}</p>
            </div>
            <div>
              <span className="text-[10px] uppercase text-[#8E8E98]">Album Artist</span>
              <p className="mt-0.5 text-[#EAEAEA]">@alloy Acoustic Archive</p>
            </div>
            <div>
              <span className="text-[10px] uppercase text-[#8E8E98]">Extended Tags</span>
              <p className="mt-0.5 text-[#A0A0A5]">BPM 96 · Lyrics · ISRC</p>
            </div>
            <div>
              <span className="text-[10px] uppercase text-[#8E8E98]">Embedded Cover Art</span>
              <p className="mt-0.5 text-[#34A853]">1000×1000 Front Cover</p>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[#A0A0A5]">
            Supports MP3, FLAC, OGG, Opus, M4A, WAV, AIFF, WMA, Matroska, and DSD with staged
            verification so source files are never corrupted mid-write.
          </p>
        </div>
      );
    }

    // Default: Now Playing + Interactive Cover-Art Gesture Deck
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#A0A0A5]">
              Gapless Local Playback · Zero-Copy Video Audio
            </p>
            <h4 className="text-sm font-semibold text-[#EAEAEA]">{currentTrack.title}</h4>
          </div>
          <span className="font-mono text-[11px] text-[#A0A0A5]">{currentTrack.duration}</span>
        </div>

        {/* Cover Art Gesture Simulation Deck */}
        <div className="rounded-xl border border-white/[0.08] bg-[#1E1E1F] p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-[#252526]">
              <Disc3
                className={`h-10 w-10 text-[#EAEAEA] ${isPlaying ? 'animate-spin' : ''}`}
                style={{ animationDuration: '9s' }}
                aria-hidden="true"
              />
            </div>

            <div className="min-w-0 flex-1 space-y-2">
              <p className="truncate text-sm font-semibold text-[#EAEAEA]">{currentTrack.title}</p>
              <p className="truncate text-xs text-[#A0A0A5]">{currentTrack.artist}</p>
              <p className="font-mono text-[11px] text-[#4C8BF5]">{currentTrack.format}</p>
              <canvas
                ref={canvasRef}
                width={320}
                height={42}
                className="h-9 w-full"
                aria-label="Live track audio spectrum preview"
              />
            </div>
          </div>

          {/* Interactive Gesture Demo Buttons */}
          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/[0.06] pt-3">
            <button
              type="button"
              onClick={() => setGestureFeedback('Cover Art Left Third: Rewound −10 seconds')}
              className="rounded-lg border border-white/[0.08] bg-[#252526] px-2.5 py-1.5 font-mono text-[11px] text-[#EAEAEA] transition-colors hover:border-white/20 cursor-pointer"
            >
              −10s (Left)
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying((prev) => !prev);
                setGestureFeedback(
                  isPlaying ? 'Cover Art Center: Paused playback' : 'Cover Art Center: Resumed playback'
                );
              }}
              className="rounded-lg bg-[#EAEAEA] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#111113] transition-colors hover:bg-white cursor-pointer"
            >
              {isPlaying ? 'Pause (Center)' : 'Play (Center)'}
            </button>
            <button
              type="button"
              onClick={() => setGestureFeedback('Cover Art Right Third: Fast-forwarded +10 seconds')}
              className="rounded-lg border border-white/[0.08] bg-[#252526] px-2.5 py-1.5 font-mono text-[11px] text-[#EAEAEA] transition-colors hover:border-white/20 cursor-pointer"
            >
              +10s (Right)
            </button>
          </div>
          <p className="mt-2.5 font-mono text-[11px] text-[#A0A0A5]" aria-live="polite">
            {gestureFeedback}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="rounded-2xl border border-white/[0.1] bg-[#1E1E21] p-5 sm:p-7">
      {/* Preview Toolbar */}
      <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[#A8A8B2]">
            Adaptive Multi-Device Workspace Preview
          </p>
          <h3 className="mt-1 text-lg font-semibold tracking-tight text-[#F3F3F5]">
            Test Zema across Portrait Handheld &amp; Landscape 3-Pane Studio
          </h3>
        </div>

        <div
          className="inline-flex rounded-lg border border-white/[0.1] bg-[#161618] p-1"
          role="group"
          aria-label="Switch device orientation preview"
        >
          <button
            type="button"
            onClick={() => setWorkspaceMode('landscape')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              workspaceMode === 'landscape'
                ? 'bg-[#F3F3F5] text-[#111113]'
                : 'text-[#A8A8B2] hover:text-[#F3F3F5]'
            }`}
          >
            <Tablet className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Landscape / Foldable</span>
          </button>
          <button
            type="button"
            onClick={() => setWorkspaceMode('portrait')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              workspaceMode === 'portrait'
                ? 'bg-[#F3F3F5] text-[#111113]'
                : 'text-[#A8A8B2] hover:text-[#F3F3F5]'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Portrait Phone</span>
          </button>
        </div>
      </div>

      {/* Simulated Device Canvas */}
      <div className="mt-6">
        {workspaceMode === 'landscape' ? (
          <div className="rounded-2xl border border-white/[0.1] bg-[#252526] p-4 shadow-inner">
            {/* Top Status Header inside Zema Studio */}
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <div className="flex items-center gap-2">
                <span className="font-display text-base font-semibold tracking-wide text-[#EAEAEA]">
                  Zema
                </span>
                <span className="font-mono text-[11px] text-[#A0A0A5]">
                  · 3-Pane Foldable &amp; Tablet Desktop Workspace
                </span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#34A853]">
                <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Air-Gapped</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
              {/* Pane 1: Left Workspace Rail */}
              <div className="rounded-xl border border-white/[0.06] bg-[#1E1E1F] p-2.5 lg:col-span-3">
                <p className="px-2 pb-2 font-mono text-[10px] uppercase tracking-wider text-[#8E8E98]">
                  Workspace Rail
                </p>
                <div className="grid grid-cols-2 gap-1.5 lg:grid-cols-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const active = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveTab(item.id)}
                        className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#2D2D2F] text-[#EAEAEA]'
                            : 'text-[#A0A0A5] hover:bg-[#252526] hover:text-[#EAEAEA]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Pane 2: Center Tools & Library Stage */}
              <div className="rounded-xl border border-white/[0.06] bg-[#2D2D2F] p-4 lg:col-span-5">
                {renderMainStage()}
              </div>

              {/* Pane 3: Bottom-Right Docked Studio Player Console / Minimizable Orb */}
              <div className="flex flex-col justify-between rounded-xl border border-white/[0.06] bg-[#1E1E1F] p-4 lg:col-span-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#8E8E98]">
                    {orbMinimized ? 'Minimized Orb' : 'Studio Player Console'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setOrbMinimized((prev) => !prev)}
                    className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] px-2 py-1 font-mono text-[10px] text-[#A0A0A5] transition-colors hover:text-[#EAEAEA] cursor-pointer"
                  >
                    {orbMinimized ? (
                      <>
                        <Maximize2 className="h-3 w-3" aria-hidden="true" />
                        <span>Restore</span>
                      </>
                    ) : (
                      <>
                        <Minimize2 className="h-3 w-3" aria-hidden="true" />
                        <span>Minimize Orb</span>
                      </>
                    )}
                  </button>
                </div>

                {orbMinimized ? (
                  <div className="my-8 flex flex-col items-center justify-center gap-3 text-center">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((prev) => !prev)}
                      className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-[#2D2D2F] text-[#EAEAEA] transition-transform hover:scale-105 cursor-pointer"
                      aria-label={isPlaying ? 'Pause from minimized orb' : 'Play from minimized orb'}
                    >
                      {isPlaying ? (
                        <Pause className="h-6 w-6" aria-hidden="true" />
                      ) : (
                        <Play className="h-6 w-6" aria-hidden="true" />
                      )}
                    </button>
                    <p className="font-mono text-[11px] text-[#A0A0A5]">
                      Tap orb to play/pause · Click Restore to expand
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 space-y-4">
                    <div className="rounded-lg border border-white/[0.06] bg-[#252526] p-3">
                      <p className="truncate text-xs font-semibold text-[#EAEAEA]">
                        {currentTrack.title}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-[#A0A0A5]">
                        {currentTrack.artist}
                      </p>
                      <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/10">
                        <div className="h-full w-2/3 rounded-full bg-[#EAEAEA]" />
                      </div>
                    </div>

                    <div className="flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={handlePrevTrack}
                        className="rounded-lg border border-white/[0.08] p-2 text-[#EAEAEA] hover:bg-[#2D2D2F] cursor-pointer"
                        aria-label="Previous track"
                      >
                        <SkipBack className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsPlaying((prev) => !prev)}
                        className="rounded-full bg-[#EAEAEA] p-2.5 text-[#111113] hover:bg-white cursor-pointer"
                        aria-label={isPlaying ? 'Pause playback' : 'Start playback'}
                      >
                        {isPlaying ? (
                          <Pause className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Play className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleNextTrack}
                        className="rounded-lg border border-white/[0.08] p-2 text-[#EAEAEA] hover:bg-[#2D2D2F] cursor-pointer"
                        aria-label="Next track"
                      >
                        <SkipForward className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-[10px] text-[#8E8E98]">
                  <span className="inline-flex items-center gap-1">
                    <FileAudio className="h-3 w-3" aria-hidden="true" />
                    ReplayGain: Album
                  </span>
                  <span>1.0× Speed</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Portrait Phone Focused Flow */
          <div className="mx-auto max-w-sm rounded-3xl border border-white/[0.14] bg-[#252526] p-4">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <span className="font-display text-base font-semibold text-[#EAEAEA]">Zema</span>
              <span className="font-mono text-[11px] text-[#34A853]">Portrait Flow · Offline</span>
            </div>

            <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                    activeTab === item.id
                      ? 'bg-[#EAEAEA] text-[#111113]'
                      : 'bg-[#1E1E1F] text-[#A0A0A5] hover:text-[#EAEAEA]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="mt-3 rounded-xl border border-white/[0.06] bg-[#2D2D2F] p-3.5">
              {renderMainStage()}
            </div>

            {/* Portrait Mini-Player Bar */}
            <div className="mt-3 flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#1E1E1F] px-3.5 py-2.5">
              <div className="min-w-0 pr-3">
                <p className="truncate text-xs font-semibold text-[#EAEAEA]">
                  {currentTrack.title}
                </p>
                <p className="truncate font-mono text-[10px] text-[#A0A0A5]">
                  Mini-Player · Swipe up to expand
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  className="rounded-lg bg-[#EAEAEA] p-1.5 text-[#111113] cursor-pointer"
                  aria-label={isPlaying ? 'Pause mini player' : 'Play mini player'}
                >
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleNextTrack}
                  className="rounded-lg border border-white/[0.08] p-1.5 text-[#EAEAEA] cursor-pointer"
                  aria-label="Skip track from mini player"
                >
                  <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
