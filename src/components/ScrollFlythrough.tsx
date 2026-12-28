import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { FLYTHROUGH_SCENES } from '../data/elqavereData';
import { ArchitecturalImage } from './ArchitecturalImage';

interface ScrollFlythroughProps {
  onBookViewing: () => void;
  onScrollToOffset: (top: number) => void;
}

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export function ScrollFlythrough({ onBookViewing, onScrollToOffset }: ScrollFlythroughProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const primaryTextRefs = useRef<(HTMLDivElement | null)[]>([]);
  const secondaryTextRefs = useRef<(HTMLDivElement | null)[]>([]);
  const captionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressBarRef = useRef<HTMLSpanElement>(null);
  const indexTextRef = useRef<HTMLSpanElement>(null);
  const labelTextRef = useRef<HTMLSpanElement>(null);
  const elevationRef = useRef<HTMLSpanElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const totalScenes = FLYTHROUGH_SCENES.length;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    let rafId = 0;
    let dampedProgress = 0;
    let pointerX = 0;
    let pointerY = 0;
    let dampedPX = 0;
    let dampedPY = 0;
    let lastActive = -1;

    const onPointerMove = (e: PointerEvent) => {
      if (!isFinePointer || prefersReduced) return;
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const getTargetProgress = () => {
      const el = wrapperRef.current;
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return 0;
      return clamp(-rect.top / totalScrollable, 0, 1);
    };

    // Snap immediately on first paint so initial load isn't animating from 0 if refreshed mid-page
    dampedProgress = getTargetProgress();

    const frame = () => {
      const targetProgress = getTargetProgress();
      const smoothFactor = prefersReduced ? 1 : 0.11;
      dampedProgress += (targetProgress - dampedProgress) * smoothFactor;
      if (Math.abs(targetProgress - dampedProgress) < 0.0001) {
        dampedProgress = targetProgress;
      }

      dampedPX += (pointerX - dampedPX) * 0.06;
      dampedPY += (pointerY - dampedPY) * 0.06;

      const scaled = dampedProgress * (totalScenes - 1);
      const nearest = clamp(Math.round(scaled), 0, totalScenes - 1);

      if (nearest !== lastActive) {
        lastActive = nearest;
        setActiveIndex(nearest);
        if (indexTextRef.current) {
          indexTextRef.current.textContent = FLYTHROUGH_SCENES[nearest].index;
        }
        if (labelTextRef.current) {
          labelTextRef.current.textContent = FLYTHROUGH_SCENES[nearest].label;
        }
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.06, dampedProgress).toFixed(4)})`;
      }

      if (elevationRef.current) {
        const meters = Math.round(dampedProgress * 92);
        elevationRef.current.textContent = `+${String(meters).padStart(2, '0')}m`;
      }

      for (let i = 0; i < totalScenes; i++) {
        const layer = layerRefs.current[i];
        const imgWrap = imgRefs.current[i];
        const primaryEl = primaryTextRefs.current[i];
        const secondaryEl = secondaryTextRefs.current[i];
        const captionEl = captionRefs.current[i];
        if (!layer || !imgWrap) continue;

        const delta = scaled - i; // -1 = approaching, 0 = centered, +1 = passed through
        const absDelta = Math.abs(delta);

        // Opacity: crisp hold around 0, seamless overlap across transitions
        let opacity = 0;
        if (i === 0 && delta <= 0) {
          opacity = 1;
        } else if (i === totalScenes - 1 && delta >= 0) {
          opacity = 1;
        } else if (absDelta <= 0.24) {
          opacity = 1;
        } else if (absDelta < 1.05) {
          opacity = clamp(1 - (absDelta - 0.24) / 0.81, 0, 1);
        }

        const isActiveLayer = i === nearest;
        layer.style.opacity = opacity.toFixed(4);
        layer.style.visibility = opacity > 0.004 ? 'visible' : 'hidden';
        layer.style.pointerEvents = isActiveLayer ? 'auto' : 'none';
        layer.style.zIndex = String(i + 1);

        if (opacity > 0.004) {
          if (prefersReduced) {
            imgWrap.style.transform = 'none';
            imgWrap.style.filter = 'none';
            imgWrap.style.clipPath = 'none';
          } else {
            // Deep camera push-through zoom:
            // Incoming scene expands subtly from 0.96 -> 1.08; outgoing zooms deeply past camera 1.08 -> 1.62
            const scale =
              delta < 0
                ? 0.96 + easeOutCubic(clamp(1 + delta, 0, 1)) * 0.1
                : 1.06 + Math.pow(clamp(delta, 0, 1.2), 1.45) * 0.56;

            // Gentle vertical camera glide + pointer depth parallax
            const shiftY = delta * -28 - dampedPY * 12;
            const shiftX = -dampedPX * 16;

            // Portal clip-path reveal on incoming frames (creating the "stepping through the doorway" feel)
            const inset = i === 0 ? 0 : delta < 0 ? Math.pow(clamp(-delta, 0, 1), 1.35) * 9 : 0;

            // Optical depth-of-field blur at edges of transition
            const blurPx =
              i === 0 && delta <= 0
                ? 0
                : i === totalScenes - 1 && delta >= 0
                  ? 0
                  : clamp((absDelta - 0.28) * 14, 0, 10);

            imgWrap.style.transform = `translate3d(${shiftX.toFixed(2)}px, ${shiftY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
            imgWrap.style.clipPath = inset > 0.05 ? `inset(${inset.toFixed(2)}% ${inset.toFixed(2)}% ${inset.toFixed(2)}% ${inset.toFixed(2)}%)` : 'none';
            imgWrap.style.filter = blurPx > 0.1 ? `blur(${blurPx.toFixed(2)}px)` : 'none';
          }

          // Staggered kinetic typography glide
          const textProgress = clamp(1 - Math.abs(delta) * 1.6, 0, 1);
          const slidePrimaryY = prefersReduced ? 0 : delta * -76 + (1 - textProgress) * (delta < 0 ? 44 : 0);
          const slideSecondaryY = prefersReduced ? 0 : delta * -54 + (1 - textProgress) * (delta < 0 ? 64 : 0);
          const slideCaptionY = prefersReduced ? 0 : delta * -32 + (1 - textProgress) * (delta < 0 ? 48 : 0);
          const textScale = prefersReduced ? 1 : i === 0 ? 1 + Math.max(0, delta) * 0.16 : 1 + Math.max(0, delta) * 0.05;

          const textOpacity =
            i === 0 && delta <= 0
              ? 1
              : i === totalScenes - 1 && delta >= 0
                ? 1
                : clamp(1 - Math.abs(delta) * 1.55, 0, 1);

          if (primaryEl) {
            primaryEl.style.transform = `translate3d(0, ${slidePrimaryY.toFixed(2)}px, 0) scale(${textScale.toFixed(4)})`;
            primaryEl.style.opacity = textOpacity.toFixed(4);
          }
          if (secondaryEl) {
            secondaryEl.style.transform = `translate3d(0, ${slideSecondaryY.toFixed(2)}px, 0)`;
            secondaryEl.style.opacity = textOpacity.toFixed(4);
          }
          if (captionEl) {
            captionEl.style.transform = `translate3d(0, ${slideCaptionY.toFixed(2)}px, 0)`;
            captionEl.style.opacity = clamp(textOpacity * 1.05, 0, 1).toFixed(4);
          }
        }
      }

      rafId = requestAnimationFrame(frame);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [totalScenes]);

  const jumpToScene = (index: number) => {
    const el = wrapperRef.current;
    if (!el) return;
    const totalScrollable = el.offsetHeight - window.innerHeight;
    const targetTop = el.offsetTop + (index / (totalScenes - 1)) * totalScrollable;
    onScrollToOffset(targetTop);
  };

  return (
    <section
      id="project"
      ref={wrapperRef}
      aria-label="ELQAVERE Architectural Flythrough"
      className="relative w-full h-[640vh] bg-[#0B0B0A]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#0B0B0A]">
        {/* Architectural viewfinder frame brackets (matching reference video) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-4 md:inset-7 z-20">
          <span className="absolute top-0 left-0 h-4 w-4 border-t border-l border-[#F5F2EB]/30" />
          <span className="absolute top-0 right-0 h-4 w-4 border-t border-r border-[#F5F2EB]/30" />
          <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-[#F5F2EB]/30" />
          <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-[#F5F2EB]/30" />
        </div>

        {/* Continuous GPU-composited optical dolly layers */}
        {FLYTHROUGH_SCENES.map((scene, index) => (
          <div
            key={scene.id}
            ref={(el) => {
              layerRefs.current[index] = el;
            }}
            className="absolute inset-0 will-change-cinema"
            style={{
              opacity: index === 0 ? 1 : 0,
              visibility: index === 0 ? 'visible' : 'hidden',
              zIndex: index + 1,
            }}
          >
            {/* Scaled & clipped camera layer */}
            <div
              ref={(el) => {
                imgRefs.current[index] = el;
              }}
              className="absolute inset-[-3%] will-change-cinema origin-center"
            >
              <ArchitecturalImage
                src={scene.image}
                alt={scene.imageAlt}
                loading={index <= 3 ? 'eager' : 'lazy'}
                className="h-full w-full object-cover"
                style={{ objectPosition: scene.objectPosition ?? 'center center' }}
              />
            </div>

            {/* Measured cinematic contrast scrims */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/82 via-[#0B0B0A]/18 to-[#0B0B0A]/45"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0B0B0A]/42 via-transparent to-transparent"
            />

            {/* Scene kinetic typography overlay */}
            <div className="relative z-10 flex h-full w-full flex-col justify-end px-6 pb-20 md:px-12 md:pb-24 max-w-[1440px] mx-auto">
              {scene.isBrandHero ? (
                <div className="flex flex-col items-start w-full">
                  <div
                    ref={(el) => {
                      primaryTextRefs.current[index] = el;
                    }}
                    className="w-full origin-left will-change-transform"
                  >
                    <h1 className="font-wide-heavy text-[#F5F2EB] font-black leading-[0.84] tracking-[-0.045em] text-[clamp(3.6rem,13.6vw,13rem)] w-full select-none">
                      ELQAVERE
                    </h1>
                  </div>
                  <div
                    ref={(el) => {
                      captionRefs.current[index] = el;
                    }}
                    className="mt-5 flex w-full flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-t border-[#F5F2EB]/22 pt-4 will-change-transform"
                  >
                    <p className="text-[15px] md:text-lg font-medium tracking-[0.01em] text-[#F5F2EB]/92 max-w-md">
                      {scene.caption}
                    </p>
                    <button
                      type="button"
                      onClick={() => jumpToScene(1)}
                      className="inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.08em] uppercase text-[#F5F2EB]/85 hover:text-[#C9B28B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Scroll to step inside</span>
                      <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="max-w-3xl">
                  <h2 className="text-[#F5F2EB] leading-[0.94] tracking-[-0.03em]">
                    <div
                      ref={(el) => {
                        primaryTextRefs.current[index] = el;
                      }}
                      className="origin-left will-change-transform"
                    >
                      <span className="block font-wide-heavy font-extrabold text-[clamp(2.6rem,7vw,6.2rem)]">
                        {scene.headlinePrimary}
                      </span>
                    </div>
                    <div
                      ref={(el) => {
                        secondaryTextRefs.current[index] = el;
                      }}
                      className="will-change-transform"
                    >
                      <span className="block font-editorial-italic text-[clamp(2.7rem,7vw,6.2rem)] font-normal tracking-[-0.01em] text-[#F5F2EB]/95 mt-0.5">
                        {scene.headlineItalic}
                      </span>
                    </div>
                  </h2>

                  <div
                    ref={(el) => {
                      captionRefs.current[index] = el;
                    }}
                    className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8 will-change-transform"
                  >
                    <p className="text-[14px] md:text-[15px] leading-relaxed text-[#F5F2EB]/86 max-w-md">
                      {scene.caption}
                    </p>

                    {scene.showCta && (
                      <button
                        type="button"
                        onClick={onBookViewing}
                        className="inline-flex items-center gap-2 self-start rounded-full bg-[#F5F2EB] px-6 py-3 text-[12px] font-semibold tracking-[0.06em] uppercase text-[#111110] transition-colors hover:bg-[#C9B28B] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Book a Viewing</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Bottom quiet telemetry + interactive chapter rail */}
        <div className="pointer-events-none absolute inset-x-6 bottom-6 md:inset-x-12 md:bottom-9 z-30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-[11px] font-mono tabular-nums tracking-[0.12em] text-[#F5F2EB]/80">
            <span ref={indexTextRef}>01</span>
            <span className="h-[2px] w-16 md:w-24 bg-[#F5F2EB]/25 relative overflow-hidden">
              <span
                ref={progressBarRef}
                className="absolute inset-0 bg-[#C9B28B] origin-left will-change-transform"
                style={{ transform: 'scaleX(0.06)' }}
              />
            </span>
            <span>0{totalScenes}</span>
            <span aria-hidden="true" className="text-[#F5F2EB]/35">·</span>
            <span
              ref={labelTextRef}
              className="font-display text-[11px] tracking-[0.1em] uppercase text-[#F5F2EB]/85"
            >
              Arrival
            </span>
            <span aria-hidden="true" className="hidden md:inline text-[#F5F2EB]/35">·</span>
            <span
              ref={elevationRef}
              className="hidden md:inline text-[#C9B28B]"
            >
              +00m
            </span>
          </div>

          <div
            className="hidden sm:flex items-center gap-1 pointer-events-auto"
            role="tablist"
            aria-label="Flythrough chapters"
          >
            {FLYTHROUGH_SCENES.map((scene, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={scene.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Jump to chapter ${scene.index}: ${scene.label}`}
                  onClick={() => jumpToScene(idx)}
                  className={`h-8 px-1.5 flex items-center justify-center transition-opacity cursor-pointer ${
                    isCurrent ? 'opacity-100' : 'opacity-45 hover:opacity-85'
                  }`}
                >
                  <span
                    className={`block h-[2px] transition-all duration-200 ${
                      isCurrent ? 'w-7 bg-[#C9B28B]' : 'w-3 bg-[#F5F2EB]/70'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
