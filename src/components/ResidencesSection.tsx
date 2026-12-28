import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { RESIDENCE_PLANS, ResidencePlan } from '../data/elqavereData';
import { ArchitecturalImage } from './ArchitecturalImage';

interface ResidencesSectionProps {
  onSelectResidenceForViewing: (residenceName: string) => void;
}

function FloorplanSchematic({ type }: { type: ResidencePlan['schematicType'] }) {
  if (type === 'loggia') {
    return (
      <svg viewBox="0 0 360 220" className="w-full h-auto text-[#F5F2EB]" fill="none" stroke="currentColor">
        {/* Outer perimeter */}
        <rect x="20" y="20" width="320" height="180" strokeWidth="1.5" />
        {/* Recessed Loggia */}
        <rect x="20" y="20" width="84" height="180" fill="#C9B28B" fillOpacity="0.14" stroke="#C9B28B" strokeWidth="1.25" />
        <text x="62" y="112" textAnchor="middle" fill="#C9B28B" stroke="none" fontSize="9" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.4">
          LOGGIA
        </text>
        <text x="62" y="126" textAnchor="middle" fill="#C9B28B" stroke="none" fontSize="8" fontFamily="IBM Plex Mono, monospace">
          340 SQ FT
        </text>
        {/* Sliding glass seam */}
        <line x1="104" y1="36" x2="104" y2="184" stroke="#C9B28B" strokeWidth="2" strokeDasharray="6 4" />
        {/* Living & Kitchen */}
        <line x1="104" y1="126" x2="340" y2="126" strokeWidth="0.9" strokeOpacity="0.45" />
        <rect x="195" y="150" width="54" height="22" strokeWidth="1" strokeOpacity="0.8" />
        <text x="155" y="75" fill="#F5F2EB" fillOpacity="0.7" stroke="none" fontSize="9" fontFamily="IBM Plex Mono, monospace">
          SALON
        </text>
        <text x="202" y="164" fill="#F5F2EB" fillOpacity="0.6" stroke="none" fontSize="7" fontFamily="IBM Plex Mono, monospace">
          ISLAND
        </text>
        {/* Bedrooms */}
        <line x1="252" y1="20" x2="252" y2="126" strokeWidth="0.9" strokeOpacity="0.45" />
        <text x="296" y="75" textAnchor="middle" fill="#F5F2EB" fillOpacity="0.65" stroke="none" fontSize="8" fontFamily="IBM Plex Mono, monospace">
          PRIMARY
        </text>
        <text x="296" y="168" textAnchor="middle" fill="#F5F2EB" fillOpacity="0.55" stroke="none" fontSize="8" fontFamily="IBM Plex Mono, monospace">
          SUITE 02
        </text>
        <line x1="268" y1="126" x2="268" y2="200" strokeWidth="0.9" strokeOpacity="0.45" />
      </svg>
    );
  }

  if (type === 'corner') {
    return (
      <svg viewBox="0 0 360 220" className="w-full h-auto text-[#F5F2EB]" fill="none" stroke="currentColor">
        <path d="M20 20H340V200H100V128H20V20Z" strokeWidth="1.5" />
        {/* Corner wraparound loggia */}
        <path d="M20 20H210V64H82V128H20V20Z" fill="#C9B28B" fillOpacity="0.14" stroke="#C9B28B" strokeWidth="1.25" />
        <text x="115" y="45" textAnchor="middle" fill="#C9B28B" stroke="none" fontSize="9" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.4">
          CORNER LOGGIA · 510 SQ FT
        </text>
        {/* Internal partitions */}
        <line x1="210" y1="20" x2="210" y2="200" strokeWidth="0.9" strokeOpacity="0.45" />
        <line x1="210" y1="110" x2="340" y2="110" strokeWidth="0.9" strokeOpacity="0.45" />
        <line x1="100" y1="128" x2="210" y2="128" strokeWidth="0.9" strokeOpacity="0.45" />
        <rect x="122" y="152" width="60" height="20" strokeWidth="1" strokeOpacity="0.8" />
        <text x="145" y="99" textAnchor="middle" fill="#F5F2EB" fillOpacity="0.72" stroke="none" fontSize="9" fontFamily="IBM Plex Mono, monospace">
          CORNER SALON
        </text>
        <text x="275" y="68" textAnchor="middle" fill="#F5F2EB" fillOpacity="0.65" stroke="none" fontSize="8" fontFamily="IBM Plex Mono, monospace">
          PRIMARY SUITE
        </text>
        <text x="275" y="158" textAnchor="middle" fill="#F5F2EB" fillOpacity="0.55" stroke="none" fontSize="8" fontFamily="IBM Plex Mono, monospace">
          BEDROOMS 02–03
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 220" className="w-full h-auto text-[#F5F2EB]" fill="none" stroke="currentColor">
      <rect x="16" y="18" width="328" height="184" strokeWidth="1.5" />
      {/* Wraparound Sky Loggia */}
      <rect x="16" y="18" width="328" height="44" fill="#C9B28B" fillOpacity="0.14" stroke="#C9B28B" strokeWidth="1.25" />
      <rect x="16" y="62" width="54" height="140" fill="#C9B28B" fillOpacity="0.14" stroke="#C9B28B" strokeWidth="1.25" />
      <text x="195" y="43" textAnchor="middle" fill="#C9B28B" stroke="none" fontSize="9" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.4">
        SKY LOGGIA · 1,120 SQ FT
      </text>
      {/* Floorplan grid */}
      <line x1="226" y1="62" x2="226" y2="202" strokeWidth="0.9" strokeOpacity="0.45" />
      <line x1="70" y1="138" x2="226" y2="138" strokeWidth="0.9" strokeOpacity="0.45" />
      <line x1="226" y1="132" x2="344" y2="132" strokeWidth="0.9" strokeOpacity="0.45" />
      <rect x="112" y="158" width="76" height="22" strokeWidth="1" strokeOpacity="0.85" />
      <text x="148" y="104" textAnchor="middle" fill="#F5F2EB" fillOpacity="0.8" stroke="none" fontSize="9" fontFamily="IBM Plex Mono, monospace">
        GRAND SALON
      </text>
      <text x="150" y="172" textAnchor="middle" fill="#F5F2EB" fillOpacity="0.6" stroke="none" fontSize="7" fontFamily="IBM Plex Mono, monospace">
        TRAVERTINE ISLAND
      </text>
      <text x="285" y="100" textAnchor="middle" fill="#F5F2EB" fillOpacity="0.7" stroke="none" fontSize="8" fontFamily="IBM Plex Mono, monospace">
        PRIMARY WING
      </text>
      <text x="285" y="170" textAnchor="middle" fill="#F5F2EB" fillOpacity="0.55" stroke="none" fontSize="8" fontFamily="IBM Plex Mono, monospace">
        STUDY & SUITES
      </text>
    </svg>
  );
}

export function ResidencesSection({ onSelectResidenceForViewing }: ResidencesSectionProps) {
  const [hoveredId, setHoveredId] = useState<string>(RESIDENCE_PLANS[0].id);
  const [selectedPlan, setSelectedPlan] = useState<ResidencePlan | null>(null);

  const activePreview =
    RESIDENCE_PLANS.find((plan) => plan.id === hoveredId) ?? RESIDENCE_PLANS[0];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPlan(null);
    };
    if (selectedPlan) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedPlan]);

  return (
    <section
      id="residences"
      className="relative bg-[#111110] text-[#F5F2EB] py-24 md:py-32 px-6 md:px-10"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-14 border-b border-[#F5F2EB]/15">
          <h2 className="leading-[0.94] tracking-[-0.03em] text-[#F5F2EB]">
            <span className="block font-wide-heavy font-extrabold text-[clamp(2.4rem,5.4vw,4.8rem)]">
              EVERY PLAN BEGINS
            </span>
            <span className="block font-editorial-italic text-[clamp(2.6rem,5.6vw,5rem)] text-[#F5F2EB]/90">
              with the loggia.
            </span>
          </h2>
          <p className="max-w-sm text-[14px] leading-relaxed text-[#F5F2EB]/65">
            Select a residence typology to inspect proportions, floorplate orientation, and private outdoor dimensions.
          </p>
        </div>

        {/* Interactive residence list + live preview image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-6 items-start">
          <div className="lg:col-span-7 divide-y divide-[#F5F2EB]/15 border-b border-[#F5F2EB]/15">
            {RESIDENCE_PLANS.map((plan) => {
              const isHighlighted = hoveredId === plan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onMouseEnter={() => setHoveredId(plan.id)}
                  onFocus={() => setHoveredId(plan.id)}
                  onClick={() => setSelectedPlan(plan)}
                  className="group w-full py-8 md:py-10 flex flex-col gap-3 text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-6">
                    <div
                      className={`flex items-baseline gap-4 md:gap-6 transition-transform duration-300 ease-out ${
                        isHighlighted ? 'translate-x-2 md:translate-x-4' : 'translate-x-0'
                      }`}
                    >
                      <span
                        className={`font-mono text-xs tabular-nums transition-colors ${
                          isHighlighted ? 'text-[#C9B28B]' : 'text-[#F5F2EB]/40'
                        }`}
                      >
                        {plan.number}
                      </span>
                      <span
                        className={`font-wide-heavy font-extrabold text-[clamp(1.7rem,3.6vw,3.1rem)] leading-none tracking-[-0.025em] transition-colors ${
                          isHighlighted
                            ? 'text-[#F5F2EB]'
                            : 'text-[#F5F2EB]/45 group-hover:text-[#F5F2EB]'
                        }`}
                      >
                        {plan.name}
                      </span>
                    </div>

                    <span
                      className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isHighlighted
                          ? 'border-[#C9B28B] bg-[#C9B28B] text-[#111110] rotate-45'
                          : 'border-[#F5F2EB]/20 text-[#F5F2EB]/60'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="pl-8 md:pl-11 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-[#F5F2EB]/60 tabular-nums">
                    <span>{plan.bedrooms}</span>
                    <span aria-hidden="true">·</span>
                    <span>{plan.interiorSqFt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{plan.loggiaSqFt} loggia</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#C9B28B]">{plan.priceGuide}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live crossfade preview frame */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#1B1B19]">
              {RESIDENCE_PLANS.map((plan) => (
                <ArchitecturalImage
                  key={plan.id}
                  src={plan.image}
                  alt={plan.imageAlt}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ${
                    hoveredId === plan.id
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-105 pointer-events-none'
                  }`}
                />
              ))}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/80 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#C9B28B]">
                    {activePreview.floors} · {activePreview.availability}
                  </div>
                  <div className="mt-1 text-base font-medium text-[#F5F2EB]">
                    {activePreview.exposure}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPlan(activePreview)}
                  className="text-[12px] font-medium tracking-[0.06em] uppercase text-[#F5F2EB] border-b border-[#F5F2EB]/60 pb-0.5 hover:text-[#C9B28B] hover:border-[#C9B28B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Inspect Plan
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floorplan & Residence Details Modal */}
      {selectedPlan && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0A]/85 p-4 md:p-8 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="residence-modal-title"
          onClick={() => setSelectedPlan(null)}
        >
          <div
            data-lenis-prevent
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#151513] border border-[#F5F2EB]/15 text-[#F5F2EB]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-6 bg-[#151513]/95 px-6 md:px-10 py-5 border-b border-[#F5F2EB]/12 backdrop-blur-sm">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-[#C9B28B] tabular-nums">
                  {selectedPlan.number}
                </span>
                <h3
                  id="residence-modal-title"
                  className="font-wide-heavy text-lg md:text-2xl font-extrabold tracking-[-0.01em]"
                >
                  {selectedPlan.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPlan(null)}
                aria-label="Close floorplan details"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F2EB]/20 text-[#F5F2EB] hover:bg-[#F5F2EB] hover:text-[#111110] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 md:p-10 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-7 bg-[#0E0E0D] border border-[#F5F2EB]/10 p-6">
                  <div className="mb-3 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.12em] text-[#F5F2EB]/55">
                    <span>Schematic Floorplate</span>
                    <span>Not to scale</span>
                  </div>
                  <FloorplanSchematic type={selectedPlan.schematicType} />
                </div>

                <div className="md:col-span-5 space-y-6">
                  <p className="text-[14px] leading-relaxed text-[#F5F2EB]/80">
                    {selectedPlan.summary}
                  </p>

                  <dl className="grid grid-cols-2 gap-y-4 gap-x-6 border-t border-[#F5F2EB]/12 pt-5 text-[13px] tabular-nums">
                    <div>
                      <dt className="text-[#F5F2EB]/45 text-[11px] uppercase tracking-[0.08em]">Interior</dt>
                      <dd className="mt-1 font-medium text-[#F5F2EB]">{selectedPlan.interiorSqFt}</dd>
                    </div>
                    <div>
                      <dt className="text-[#F5F2EB]/45 text-[11px] uppercase tracking-[0.08em]">Loggia</dt>
                      <dd className="mt-1 font-medium text-[#C9B28B]">{selectedPlan.loggiaSqFt}</dd>
                    </div>
                    <div>
                      <dt className="text-[#F5F2EB]/45 text-[11px] uppercase tracking-[0.08em]">Configuration</dt>
                      <dd className="mt-1 font-medium text-[#F5F2EB]">
                        {selectedPlan.bedrooms} · {selectedPlan.bathrooms.split(' ')[0]} BA
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#F5F2EB]/45 text-[11px] uppercase tracking-[0.08em]">Guidance</dt>
                      <dd className="mt-1 font-medium text-[#F5F2EB]">{selectedPlan.priceGuide}</dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="border-t border-[#F5F2EB]/12 pt-6">
                <h4 className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#F5F2EB]/55 mb-4">
                  Key Specifications
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-[14px] text-[#F5F2EB]/85">
                  {selectedPlan.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-2 h-1 w-1 rounded-full bg-[#C9B28B] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[#F5F2EB]/12 pt-6">
                <span className="text-[13px] text-[#F5F2EB]/55">
                  {selectedPlan.floors} · {selectedPlan.exposure}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const name = selectedPlan.shortName;
                    setSelectedPlan(null);
                    onSelectResidenceForViewing(name);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F2EB] px-6 py-3 text-[12px] font-semibold tracking-[0.06em] uppercase text-[#111110] hover:bg-[#C9B28B] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Request Viewing for {selectedPlan.shortName}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
