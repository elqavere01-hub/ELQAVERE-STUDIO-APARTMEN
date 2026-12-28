import { useEffect, useRef, useState } from 'react';
import { ASSETS, MATERIAL_SAMPLES } from '../data/elqavereData';
import { ArchitecturalImage } from './ArchitecturalImage';

export function PenthouseMaterials() {
  const [selectedId, setSelectedId] = useState(MATERIAL_SAMPLES[0].id);
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const active = MATERIAL_SAMPLES.find((m) => m.id === selectedId) ?? MATERIAL_SAMPLES[0];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    let rafId = 0;

    const frame = () => {
      const el = sectionRef.current;
      const bg = bgRef.current;
      if (el && bg) {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
        const yShift = (progress - 0.5) * -90;
        const scale = 1.12 + (1 - Math.abs(progress - 0.5) * 2) * 0.04;
        bg.style.transform = `translate3d(0, ${yShift.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      }
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Penthouse Interiors and Material Palette"
      className="relative w-full min-h-[86vh] flex flex-col justify-between bg-[#0B0B0A] text-[#F5F2EB] overflow-hidden"
    >
      {/* Full-bleed twilight penthouse photography with continuous scroll parallax */}
      <div ref={bgRef} className="absolute inset-[-10%] will-change-transform">
        <ArchitecturalImage
          src={ASSETS.penthouseTwilight}
          alt="ELQAVERE Penthouse open kitchen and living suite in dark walnut and pale travertine"
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/92 via-[#0B0B0A]/42 to-[#0B0B0A]/35"
      />

      {/* Upper editorial header */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-10 pt-20 md:pt-24">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F5F2EB]/20 pb-4 text-[11px] font-mono uppercase tracking-[0.14em] text-[#F5F2EB]/75">
          <span>Penthouse Collection · Floors 22–24</span>
          <span>Material Study</span>
        </div>
      </div>

      {/* Bottom headline + interactive material switcher */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-10 pb-14 md:pb-20 pt-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-6">
            <h2 className="font-wide-heavy font-extrabold leading-[0.92] tracking-[-0.03em] text-[clamp(2.5rem,5.4vw,4.8rem)] text-[#F5F2EB]">
              DARK WOOD,
              <span className="block font-editorial-italic font-normal text-[#F5F2EB]/92 mt-1">
                pale stone.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-6">
            {/* Material tabs */}
            <div
              className="flex flex-wrap items-center gap-2 mb-5"
              role="tablist"
              aria-label="Material palette"
            >
              {MATERIAL_SAMPLES.map((sample) => {
                const isSelected = sample.id === selectedId;
                return (
                  <button
                    key={sample.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(sample.id)}
                    className={`flex items-center gap-2.5 px-3.5 py-2 text-[12px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'border-[#F5F2EB] bg-[#F5F2EB] text-[#111110]'
                        : 'border-[#F5F2EB]/25 bg-[#0B0B0A]/50 text-[#F5F2EB]/80 backdrop-blur-sm hover:border-[#F5F2EB]/60'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-3 w-3 shrink-0 border border-black/15"
                      style={{ background: sample.swatchStyle }}
                    />
                    <span>{sample.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Active material card */}
            <div className="flex flex-col sm:flex-row gap-5 items-stretch bg-[#0B0B0A]/70 backdrop-blur-md border border-[#F5F2EB]/15 p-5">
              <div
                aria-hidden="true"
                className="h-20 sm:h-auto sm:w-28 shrink-0 border border-[#F5F2EB]/15"
                style={{ background: active.swatchStyle }}
              />
              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-[0.1em] text-[#C9B28B]">
                    <span>{active.origin}</span>
                    <span aria-hidden="true">·</span>
                    <span>{active.finish}</span>
                  </div>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#F5F2EB]/85">
                    {active.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
