import { useEffect, useRef } from 'react';
import { LOCATION_POINTS } from '../data/elqavereData';

export function LocationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const towerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    let rafId = 0;

    const frame = () => {
      const el = sectionRef.current;
      const tower = towerRef.current;
      if (el && tower) {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
        const shiftY = (0.5 - progress) * 84;
        tower.style.transform = `translate3d(0, ${shiftY.toFixed(2)}px, 0)`;
      }
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section
      id="location"
      ref={sectionRef}
      className="relative bg-[#586B82] text-[#F5F2EB] py-24 md:py-32 px-6 md:px-10 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          <div className="lg:col-span-6">
            <p className="text-[12px] font-medium tracking-[0.14em] uppercase text-[#F5F2EB]/70">
              Location & Horizon
            </p>
            <h2 className="mt-4 leading-[0.94] tracking-[-0.03em]">
              <span className="block font-wide-heavy font-extrabold text-[clamp(2.4rem,5.2vw,4.6rem)]">
                ABOVE THE CITY,
              </span>
              <span className="block font-editorial-italic font-normal text-[clamp(2.6rem,5.4vw,4.8rem)] text-[#F5F2EB]/92">
                within it.
              </span>
            </h2>

            <p className="mt-7 max-w-lg text-[15px] leading-[1.68] text-[#F5F2EB]/82">
              Positioned along a quiet tree-lined rise between the botanical conservatory and the cultural avenue. Far enough above street rhythm for unbroken silence, close enough to walk to evening galleries.
            </p>

            {/* Unboxed proximity index */}
            <div className="mt-12 border-t border-[#F5F2EB]/25 divide-y divide-[#F5F2EB]/18">
              {LOCATION_POINTS.map((point) => (
                <div
                  key={point.label}
                  className="py-4 flex items-center justify-between gap-6"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-sm font-medium tabular-nums text-[#E9DFCE] w-14 shrink-0">
                      {point.minutes} min
                    </span>
                    <span className="text-[15px] font-medium text-[#F5F2EB]">
                      {point.label}
                    </span>
                  </div>
                  <span className="hidden sm:inline text-[12px] text-[#F5F2EB]/65">
                    {point.category}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Architectural Elevation Cutout Study with rising scroll parallax */}
          <div className="lg:col-span-6 flex items-end justify-center lg:justify-end">
            <div
              ref={towerRef}
              className="w-full max-w-md border border-[#F5F2EB]/20 bg-[#4A5C71]/60 p-8 md:p-10 will-change-transform"
            >
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.12em] text-[#F5F2EB]/70 mb-6">
                <span>South-West Elevation</span>
                <span>24 Levels</span>
              </div>

              <svg
                viewBox="0 0 280 340"
                className="w-full h-auto text-[#F5F2EB]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              >
                {/* Horizon line */}
                <line x1="12" y1="312" x2="268" y2="312" strokeOpacity="0.6" />
                {/* Tower mass */}
                <rect x="76" y="34" width="128" height="278" fill="#F5F2EB" fillOpacity="0.08" strokeOpacity="0.85" strokeWidth="1.2" />
                {/* Tapered stone seam */}
                <path d="M132 34L148 34L140 312L126 312L132 34Z" fill="#F3EFE6" fillOpacity="0.82" stroke="none" />
                {/* Stepped terrace levels */}
                <rect x="64" y="96" width="12" height="216" fill="#F5F2EB" fillOpacity="0.16" />
                <rect x="204" y="148" width="14" height="164" fill="#F5F2EB" fillOpacity="0.14" />
                {/* Floor datum lines */}
                {Array.from({ length: 16 }).map((_, i) => {
                  const y = 52 + i * 16;
                  return (
                    <line
                      key={y}
                      x1="76"
                      y1={y}
                      x2="204"
                      y2={y}
                      strokeOpacity="0.28"
                      strokeWidth="0.75"
                    />
                  );
                })}
                {/* Crown loggia frame */}
                <rect x="76" y="20" width="128" height="14" strokeOpacity="0.7" />
                {/* Altitude annotation */}
                <line x1="234" y1="20" x2="234" y2="312" strokeOpacity="0.4" strokeDasharray="3 4" />
                <text x="242" y="170" fill="#F5F2EB" fillOpacity="0.75" stroke="none" fontSize="9" fontFamily="IBM Plex Mono, monospace">
                  96 m
                </text>
              </svg>

              <div className="mt-6 flex items-center justify-between border-t border-[#F5F2EB]/18 pt-4 text-[12px] text-[#F5F2EB]/75">
                <span>Private Conservatory Entry</span>
                <span className="font-mono tabular-nums">34.06° N</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
