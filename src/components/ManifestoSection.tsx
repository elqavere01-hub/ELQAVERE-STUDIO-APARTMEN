import { useEffect, useRef } from 'react';

const MANIFESTO_TEXT =
  'ELQAVERE is a private residential tower shaped by stillness and horizon: 48 private homes over 24 floors, rising calmly above the palms of the boulevard. A seam of pale travertine cuts through the bronze glass and holds the loggias. Every home has an outdoor room of its own, deep and sheltered, facing the evening sky.';

const WORDS = MANIFESTO_TEXT.split(' ');

const ARCHITECTURAL_FIGURES = [
  {
    id: 'homes',
    metric: '48',
    label: 'Private Homes',
    detail: 'Two residences per floor for quiet privacy',
    svg: (
      <svg viewBox="0 0 120 68" className="h-14 w-auto text-[#141413]" fill="none" stroke="currentColor" strokeWidth="1.25">
        <rect x="26" y="10" width="68" height="48" />
        <line x1="60" y1="10" x2="60" y2="58" />
        <line x1="26" y1="22" x2="94" y2="22" />
        <line x1="26" y1="34" x2="94" y2="34" />
        <line x1="26" y1="46" x2="94" y2="46" />
        <rect x="52" y="10" width="16" height="48" fill="#141413" fillOpacity="0.08" />
      </svg>
    ),
  },
  {
    id: 'floors',
    metric: '24',
    label: 'Elevated Floors',
    detail: 'Stepped setbacks above the canopy line',
    svg: (
      <svg viewBox="0 0 120 68" className="h-14 w-auto text-[#141413]" fill="none" stroke="currentColor" strokeWidth="1.25">
        <path d="M22 58V40H40V22H58V10H82V58H22Z" fill="#141413" fillOpacity="0.06" />
        <line x1="16" y1="58" x2="104" y2="58" />
        <line x1="64" y1="10" x2="64" y2="58" />
        <line x1="40" y1="28" x2="82" y2="28" />
        <line x1="40" y1="40" x2="82" y2="40" />
        <line x1="22" y1="50" x2="82" y2="50" />
      </svg>
    ),
  },
  {
    id: 'loggias',
    metric: '11 ft',
    label: 'Loggia Depth',
    detail: 'Recessed outdoor rooms sheltered from wind',
    svg: (
      <svg viewBox="0 0 120 68" className="h-14 w-auto text-[#141413]" fill="none" stroke="currentColor" strokeWidth="1.25">
        <rect x="18" y="16" width="84" height="42" />
        <rect x="18" y="16" width="38" height="42" fill="#141413" fillOpacity="0.08" />
        <line x1="56" y1="16" x2="56" y2="58" strokeDasharray="3 3" />
        <path d="M18 37H56" strokeWidth="1" />
        <path d="M22 33L18 37L22 41" strokeWidth="1" />
        <path d="M52 33L56 37L52 41" strokeWidth="1" />
      </svg>
    ),
  },
  {
    id: 'stone',
    metric: '420 mm',
    label: 'Travertine Seam',
    detail: 'Deep monolithic stone relief along the axis',
    svg: (
      <svg viewBox="0 0 120 68" className="h-14 w-auto text-[#141413]" fill="none" stroke="currentColor" strokeWidth="1.25">
        <rect x="16" y="14" width="34" height="44" fill="#141413" fillOpacity="0.05" />
        <rect x="70" y="14" width="34" height="44" fill="#141413" fillOpacity="0.05" />
        <path d="M50 14L60 22L70 14V58L60 50L50 58V14Z" fill="#141413" fillOpacity="0.14" />
        <line x1="60" y1="14" x2="60" y2="58" />
      </svg>
    ),
  },
];

export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const figureRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let dampedRead = 0;

    const frame = () => {
      const el = sectionRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const start = vh * 0.88;
        const end = vh * 0.08;
        const target = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
        dampedRead += (target - dampedRead) * (prefersReduced ? 1 : 0.11);

        const total = WORDS.length;
        for (let i = 0; i < total; i++) {
          const span = wordRefs.current[i];
          if (!span) continue;
          const wordStart = (i / total) * 0.86;
          const wordEnd = wordStart + 0.16;
          const p = Math.max(0, Math.min(1, (dampedRead - wordStart) / (wordEnd - wordStart)));
          const opacity = 0.18 + p * 0.82;
          span.style.opacity = opacity.toFixed(3);
          if (!prefersReduced) {
            span.style.transform = `translate3d(0, ${((1 - p) * 10).toFixed(2)}px, 0)`;
          }
        }

        // Staggered elevation diagrams rising smoothly into view
        const figBase = Math.max(0, Math.min(1, (dampedRead - 0.52) / 0.42));
        for (let i = 0; i < figureRefs.current.length; i++) {
          const fig = figureRefs.current[i];
          if (!fig) continue;
          const local = Math.max(0, Math.min(1, (figBase - i * 0.12) / 0.62));
          fig.style.opacity = (0.15 + local * 0.85).toFixed(3);
          if (!prefersReduced) {
            fig.style.transform = `translate3d(0, ${((1 - local) * 26).toFixed(2)}px, 0)`;
          }
        }
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative bg-[#F3EFE6] text-[#141413] py-24 md:py-36 px-6 md:px-10"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="max-w-5xl">
          <p className="font-wide font-semibold leading-[1.12] tracking-[-0.025em] text-[clamp(1.65rem,3.6vw,3.2rem)] text-balance">
            {WORDS.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                ref={(el) => {
                  wordRefs.current[idx] = el;
                }}
                className="inline-block mr-[0.26em] will-change-transform"
                style={{ opacity: 0.18 }}
              >
                {word}
              </span>
            ))}
          </p>
        </div>

        {/* Architectural Elevation Strip */}
        <div className="mt-20 md:mt-28 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#141413]/15">
          {ARCHITECTURAL_FIGURES.map((item, idx) => (
            <div
              key={item.id}
              ref={(el) => {
                figureRefs.current[idx] = el;
              }}
              className={`py-8 md:py-10 flex flex-col justify-between gap-6 will-change-transform ${
                idx < 3 ? 'lg:border-r lg:border-[#141413]/15' : ''
              } ${idx % 2 === 0 ? 'sm:pr-8' : 'sm:pl-8'} lg:px-8 first:lg:pl-0 last:lg:pr-0 border-b border-[#141413]/15 lg:border-b-0`}
            >
              <div className="opacity-85">{item.svg}</div>
              <div>
                <div className="font-mono text-2xl md:text-3xl font-medium tracking-[-0.02em] tabular-nums text-[#141413]">
                  {item.metric}
                </div>
                <div className="mt-1.5 text-sm font-semibold text-[#141413]">
                  {item.label}
                </div>
                <p className="mt-1 text-[13px] leading-relaxed text-[#141413]/65">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
