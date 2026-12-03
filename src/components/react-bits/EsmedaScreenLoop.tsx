import { useEffect, useState } from 'react';

export interface ScreenFrame {
  src: string;
  alt: string;
  label: string;
}

interface EsmedaScreenLoopProps {
  frames: ScreenFrame[];
  pauseLabel: string;
  playLabel: string;
}

export default function EsmedaScreenLoop({ frames, pauseLabel, playLabel }: EsmedaScreenLoopProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || frames.length <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % frames.length);
    }, 2400);

    return () => window.clearInterval(timer);
  }, [paused, frames.length]);

  const current = frames[active] ?? frames[0];

  return (
    <div className="overflow-hidden rounded-[15px] bg-[#0b1120]">
      <div className="flex h-10 items-center justify-between gap-3 border-b border-white/10 bg-[#0b1120] px-4">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="ml-2.5 font-mono text-[11px] text-[#cbd5e1]">{current?.label ?? 'Esmeda'}</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1 sm:flex" role="tablist" aria-label="Application screens">
            {frames.map((frame, idx) => (
              <button
                key={frame.label}
                type="button"
                role="tab"
                aria-selected={idx === active}
                aria-label={frame.label}
                onClick={() => setActive(idx)}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  idx === active ? 'w-5 bg-[#38bdf8]' : 'w-1.5 bg-white/25 hover:bg-white/50'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? playLabel : pauseLabel}
            className="inline-flex h-6 w-6 items-center justify-center rounded border border-white/15 bg-white/5 font-mono text-[10px] text-[#cbd5e1] hover:bg-white/15"
          >
            {paused ? '▶' : 'II'}
          </button>
        </div>
      </div>

      <div className="relative aspect-video w-full overflow-hidden bg-[#060913]">
        {frames.map((frame, idx) => (
          <img
            key={frame.src}
            src={frame.src}
            alt={frame.alt}
            loading={idx === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 h-full w-full object-contain transition-all duration-700 ${
              idx === active ? 'scale-100 opacity-100' : 'pointer-events-none scale-[1.01] opacity-0'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
