import { useEffect, useRef } from 'react';
import { ARCHITECTURAL_GESTURES, ASSETS } from '../data/elqavereData';
import { ArchitecturalImage } from './ArchitecturalImage';

const MARQUEE_ITEMS = [
  { text: 'TRAVERTINE', outline: true },
  { text: 'BRONZE', outline: false },
  { text: 'SMOKED OAK', outline: true },
  { text: 'LOW-IRON GLASS', outline: false },
  { text: 'SILENCE', outline: true },
  { text: 'HORIZON', outline: false },
];

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

export function ArchitectureSection() {
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const introImgRef = useRef<HTMLDivElement>(null);
  const hScrollWrapperRef = useRef<HTMLDivElement>(null);
  const hTrackRef = useRef<HTMLDivElement>(null);
  const cardImgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let dampedX = 0;
    let dampedMarquee = 0;
    let lastIndex = -1;

    const frame = () => {
      // 1. Scroll-driven marquee horizontal shift
      if (marqueeTrackRef.current && !prefersReduced) {
        const targetMarquee = -(window.scrollY * 0.22);
        dampedMarquee += (targetMarquee - dampedMarquee) * 0.08;
        const wrapped = dampedMarquee % 1400;
        marqueeTrackRef.current.style.transform = `translate3d(${wrapped.toFixed(2)}px, 0, 0)`;
      }

      // 2. Subtle vertical parallax on the split intro tower image
      if (introImgRef.current && !prefersReduced) {
        const rect = introImgRef.current.getBoundingClientRect();
        const vh = window.innerHeight;
        const prog = clamp((vh - rect.top) / (vh + rect.height), 0, 1);
        const shift = (prog - 0.5) * -48;
        introImgRef.current.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0) scale(1.12)`;
      }

      // 3. Pinned horizontal scroll track for 01 THE SEAM -> 02 THE LOGGIA -> 03 THE THRESHOLD
      const wrap = hScrollWrapperRef.current;
      const track = hTrackRef.current;
      if (wrap && track) {
        const rect = wrap.getBoundingClientRect();
        const totalScrollable = rect.height - window.innerHeight;
        const rawProgress = totalScrollable > 0 ? clamp(-rect.top / totalScrollable, 0, 1) : 0;
        dampedX += (rawProgress - dampedX) * (prefersReduced ? 1 : 0.095);

        const maxShift = Math.max(0, track.scrollWidth - window.innerWidth);
        const translatePx = -dampedX * maxShift;
        track.style.transform = `translate3d(${translatePx.toFixed(2)}px, 0, 0)`;

        // Counter-parallax inside each gallery image frame as it glides sideways
        if (!prefersReduced) {
          for (let i = 0; i < cardImgRefs.current.length; i++) {
            const imgWrap = cardImgRefs.current[i];
            if (!imgWrap) continue;
            const cardCenter = i / (ARCHITECTURAL_GESTURES.length - 1);
            const delta = dampedX - cardCenter;
            imgWrap.style.transform = `translate3d(${(delta * 42).toFixed(2)}px, 0, 0) scale(1.12)`;
          }
        }

        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${Math.max(0.08, dampedX).toFixed(4)})`;
        }

        const idx = clamp(Math.round(dampedX * (ARCHITECTURAL_GESTURES.length - 1)), 0, ARCHITECTURAL_GESTURES.length - 1);
        if (idx !== lastIndex) {
          lastIndex = idx;
          if (counterRef.current) {
            counterRef.current.textContent = ARCHITECTURAL_GESTURES[idx].number;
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
      id="architecture"
      className="bg-[#F3EFE6] text-[#141413] overflow-x-clip border-t border-[#141413]/12"
    >
      {/* Scroll-scrubbed architectural typography marquee (matching 00:09 in video) */}
      <div
        aria-hidden="true"
        className="relative py-8 md:py-12 border-b border-[#141413]/12 select-none overflow-hidden"
      >
        <div
          ref={marqueeTrackRef}
          className="flex w-max items-center gap-10 pr-10 will-change-transform"
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item.text}-${idx}`} className="flex items-center gap-10 shrink-0">
              <span
                className={`font-wide-heavy text-[clamp(2.8rem,6.4vw,5.6rem)] font-extrabold tracking-[-0.03em] leading-none whitespace-nowrap ${
                  item.outline ? 'text-outline-dark' : 'text-[#141413]'
                }`}
              >
                {item.text}
              </span>
              <span className="h-2.5 w-2.5 rotate-45 bg-[#C9B28B] shrink-0" />
            </span>
          ))}
        </div>
      </div>

      {/* Three gestures editorial split */}
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-10">
            <div>
              <p className="text-[12px] font-medium tracking-[0.14em] uppercase text-[#141413]/55">
                Architectural Thesis
              </p>
              <h2 className="mt-4 leading-[0.95] tracking-[-0.03em] text-[#141413]">
                <span className="block font-wide-heavy font-extrabold text-[clamp(2.4rem,5.2vw,4.5rem)]">
                  THREE GESTURES,
                </span>
                <span className="block font-editorial-italic text-[clamp(2.6rem,5.4vw,4.7rem)] text-[#141413]/90">
                  one building.
                </span>
              </h2>
            </div>

            <p className="max-w-lg text-[15px] md:text-base leading-[1.65] text-[#141413]/75">
              Rather than layering ornament over a glass box, ELQAVERE resolves every facade, terrace, and arrival sequence through three disciplined moves carved from stone, timber, and bronze.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[320px] md:min-h-[420px] w-full overflow-hidden bg-[#E8E2D5]">
              <div ref={introImgRef} className="h-full w-full will-change-transform">
                <ArchitecturalImage
                  src={ASSETS.towerForm}
                  alt="ELQAVERE tower exterior showing the travertine facade and warm twilight glass"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pinned Horizontal Scroll Gallery: 01 THE SEAM -> 02 THE LOGGIA -> 03 THE THRESHOLD */}
      <div
        ref={hScrollWrapperRef}
        className="relative h-[300vh] w-full bg-[#F3EFE6] border-t border-[#141413]/12"
      >
        <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden pt-20 pb-8 md:pt-24 md:pb-12">
          {/* Horizontal sliding track */}
          <div className="flex-1 flex items-center overflow-hidden">
            <div
              ref={hTrackRef}
              className="flex items-stretch gap-6 md:gap-12 pl-6 pr-6 md:pl-[10vw] md:pr-[10vw] will-change-transform"
            >
              {ARCHITECTURAL_GESTURES.map((gesture, idx) => (
                <article
                  key={gesture.id}
                  className="w-[86vw] md:w-[76vw] lg:w-[68vw] max-w-[1060px] shrink-0 grid grid-cols-1 md:grid-cols-12 bg-[#EAE4D7] border border-[#141413]/10 overflow-hidden"
                >
                  <div className="md:col-span-7 relative aspect-[16/10] md:aspect-auto md:h-[58vh] min-h-[260px] overflow-hidden bg-[#1B1B19]">
                    <div
                      ref={(el) => {
                        cardImgRefs.current[idx] = el;
                      }}
                      className="h-full w-full will-change-transform"
                    >
                      <ArchitecturalImage
                        src={gesture.image}
                        alt={gesture.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                        style={{ objectPosition: gesture.objectPosition }}
                      />
                    </div>
                  </div>

                  <div className="md:col-span-5 p-7 md:p-11 flex flex-col justify-between gap-6">
                    <div>
                      <div className="font-wide-heavy text-[clamp(3.2rem,6vw,5.6rem)] font-black leading-none tracking-[-0.04em] text-[#141413]/15 tabular-nums select-none">
                        {gesture.number}
                      </div>
                      <h3 className="mt-2 font-wide-heavy text-2xl md:text-3xl font-extrabold tracking-[-0.02em] text-[#141413]">
                        {gesture.title}
                      </h3>
                      <p className="mt-1 font-editorial-italic text-xl text-[#141413]/75">
                        {gesture.subtitle}
                      </p>
                      <p className="mt-5 text-[14px] md:text-[15px] leading-[1.65] text-[#141413]/75">
                        {gesture.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#141413]/12 text-[12px] font-medium tracking-[0.02em] text-[#141413]/65">
                      {gesture.detail}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Horizontal progress rail */}
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-6 md:px-10 pt-5">
            <div className="flex items-center gap-3 text-[11px] font-mono tabular-nums tracking-[0.12em] text-[#141413]/75">
              <span ref={counterRef}>01</span>
              <span className="h-[2px] w-24 md:w-40 bg-[#141413]/15 relative overflow-hidden">
                <span
                  ref={progressRef}
                  className="absolute inset-0 bg-[#141413] origin-left will-change-transform"
                  style={{ transform: 'scaleX(0.08)' }}
                />
              </span>
              <span>0{ARCHITECTURAL_GESTURES.length}</span>
            </div>

            <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#141413]/55">
              Scroll to traverse gestures
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
