"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { speakText, stopSpeaking, supportsSpeechSynthesis } from "@/lib/audio";
import { cn } from "@/lib/utils";

export function ListeningPlayer({
  title,
  transcript,
  accent = "American English",
  allowReplay = false,
  showTranscript = true,
  compact = false,
  initialPlayed = false,
  onFirstPlay,
}: {
  title: string;
  transcript: string;
  accent?: string;
  allowReplay?: boolean;
  showTranscript?: boolean;
  compact?: boolean;
  initialPlayed?: boolean;
  onFirstPlay?: () => void;
}) {
  const [playing, setPlaying] = useState(false);
  const [played, setPlayed] = useState(initialPlayed);
  const [transcriptOpen, setTranscriptOpen] = useState(false);
  const [supported, setSupported] = useState(true);
  const language = accent.toLowerCase().includes("british") ? "en-GB" : "en-US";

  useEffect(() => {
    setSupported(supportsSpeechSynthesis());
    return () => stopSpeaking();
  }, []);

  useEffect(() => {
    if (initialPlayed) setPlayed(true);
  }, [initialPlayed]);

  const handlePlay = () => {
    if (!supported) return;
    if (played && !allowReplay) return;
    setPlayed(true);
    setPlaying(true);
    const ok = speakText(transcript, language, {
      onEnd: () => setPlaying(false),
      onError: () => setPlaying(false),
    });
    if (!ok) setPlaying(false);
    onFirstPlay?.();
  };

  const handleStop = () => {
    stopSpeaking();
    setPlaying(false);
  };

  return (
    <div
      className={cn(
        "rounded-2xl border bg-ink-950 p-4 text-white",
        compact && "p-3",
      )}
    >
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={playing ? handleStop : handlePlay}
          disabled={!supported || (played && !allowReplay && !playing)}
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition",
            playing
              ? "bg-white text-ink-900 hover:bg-white/90"
              : "bg-brand-500 text-white hover:bg-brand-400",
            (!supported || (played && !allowReplay && !playing)) &&
              "cursor-not-allowed bg-white/10 text-white/40 hover:bg-white/10",
          )}
          aria-label={playing ? "Hentikan audio" : "Putar audio"}
        >
          <Icon name={playing ? "square" : "play"} className="h-4 w-4" />
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-semibold text-white/90">{title}</p>
          <div className="mt-1 flex items-center gap-2 text-[10px] text-white/45">
            <Icon name="headphones" className="h-3 w-3" />
            {accent}
            <span>·</span>
            <span>
              {played
                ? allowReplay
                  ? "Boleh diputar ulang"
                  : "Audio sudah diputar"
                : "Putar satu kali"}
            </span>
          </div>
        </div>
        {playing && (
          <div className="flex h-6 items-end gap-0.5">
            {[0, 1, 2, 3, 4].map((bar) => (
              <span
                key={bar}
                className="w-1 animate-pulse-soft rounded-full bg-emerald-400"
                style={{
                  height: `${8 + ((bar * 7) % 16)}px`,
                  animationDelay: `${bar * 120}ms`,
                }}
              />
            ))}
          </div>
        )}
        {played && !playing && (
          <span className="rounded-full bg-white/10 px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-white/50">
            Played
          </span>
        )}
      </div>

      {!supported && (
        <p className="mt-3 rounded-lg bg-amber-400/10 px-3 py-2 text-[11px] text-amber-200">
          Browser ini tidak mendukung text-to-speech. Gunakan Chrome/Edge terbaru, atau tampilkan
          transkrip untuk membaca.
        </p>
      )}

      {showTranscript && (
        <div className="mt-3 border-t border-white/10 pt-2">
          <button
            type="button"
            onClick={() => setTranscriptOpen((value) => !value)}
            className="flex items-center gap-1.5 text-[10px] font-semibold text-white/45 hover:text-white/70"
          >
            <Icon name={transcriptOpen ? "chevron-up" : "chevron-down"} className="h-3 w-3" />
            {transcriptOpen ? "Sembunyikan transkrip" : "Tampilkan transkrip"}
          </button>
          {transcriptOpen && (
            <p className="mt-2 max-h-48 overflow-y-auto whitespace-pre-line text-[11px] leading-5 text-white/65">
              {transcript}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
