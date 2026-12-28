import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowUp, Check } from 'lucide-react';
import { RESIDENCE_PLANS } from '../data/elqavereData';

interface BookingFooterProps {
  preferredResidence: string;
  onScrollToTop: () => void;
}

interface BookingErrors {
  name?: string;
  email?: string;
  phone?: string;
  date?: string;
}

export function BookingFooter({ preferredResidence, onScrollToTop }: BookingFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [residence, setResidence] = useState(
    preferredResidence || RESIDENCE_PLANS[0].shortName
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('Late Afternoon · Golden Hour');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<BookingErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    let rafId = 0;

    const frame = () => {
      const h = headingRef.current;
      if (h) {
        const rect = h.getBoundingClientRect();
        const vh = window.innerHeight;
        const p = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.9)));
        const y = (1 - p) * 44;
        const skew = (1 - p) * -1.8;
        h.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) skewY(${skew.toFixed(2)}deg)`;
        h.style.opacity = (0.35 + p * 0.65).toFixed(3);
      }
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (preferredResidence) {
      setResidence(preferredResidence);
      setSubmittedRef(null);
    }
  }, [preferredResidence]);

  const validate = () => {
    const next: BookingErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (phone.trim().length < 7) {
      next.phone = 'Please provide a reachable phone number.';
    }
    if (!preferredDate) {
      next.date = 'Please choose a preferred date.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const code = `ELQ-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(code);
  };

  const scrollToTop = () => {
    onScrollToTop();
  };

  return (
    <footer id="book" className="bg-[#0B0B0A] text-[#F5F2EB] overflow-hidden">
      {/* Booking Invitation Band */}
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 pt-24 md:pt-32 pb-20">
        <div className="mb-14 md:mb-16">
          <p className="text-[12px] font-medium tracking-[0.14em] uppercase text-[#C9B28B]">
            Private Sales Gallery
          </p>
          <h2
            ref={headingRef}
            className="mt-4 font-wide-heavy font-black leading-[0.88] tracking-[-0.035em] text-[clamp(2.8rem,8.4vw,7.4rem)] text-layered-book will-change-transform origin-left"
          >
            BOOK A
            <br />
            VIEWING
          </h2>
        </div>

        <div className="border-t border-[#F5F2EB]/15 pt-12">
          {submittedRef ? (
            <div className="max-w-2xl border border-[#C9B28B]/35 bg-[#141412] p-8 md:p-10">
              <div className="flex items-center gap-3 text-[#C9B28B]">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C9B28B] text-[#111110]">
                  <Check className="h-4 w-4" />
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.14em]">
                  Appointment Request Received
                </span>
              </div>

              <h3 className="mt-5 font-wide text-2xl md:text-3xl font-bold tracking-[-0.02em]">
                Thank you, {name.trim()}.
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#F5F2EB]/75">
                Our private advisory office has logged your request for the{' '}
                <span className="text-[#F5F2EB] font-medium">{residence}</span> on{' '}
                <span className="text-[#F5F2EB] font-medium tabular-nums">{preferredDate}</span>{' '}
                ({timeSlot}). A dedicated specialist will confirm directly at{' '}
                <span className="text-[#F5F2EB] font-medium">{email.trim()}</span>.
              </p>

              <div className="mt-6 pt-5 border-t border-[#F5F2EB]/12 flex flex-wrap items-center justify-between gap-4">
                <div className="font-mono text-xs text-[#F5F2EB]/55 tabular-nums">
                  Reference: <span className="text-[#C9B28B]">{submittedRef}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setNotes('');
                  }}
                  className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#F5F2EB]/80 border-b border-[#F5F2EB]/40 pb-0.5 hover:text-[#C9B28B] hover:border-[#C9B28B] transition-colors cursor-pointer"
                >
                  Submit another request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <div className="lg:col-span-8 space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-[11px] font-mono uppercase tracking-[0.12em] text-[#F5F2EB]/60 mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Clara Lindholm"
                      className="w-full bg-transparent border-b border-[#F5F2EB]/25 py-3 text-[15px] text-[#F5F2EB] placeholder:text-[#F5F2EB]/30 focus:border-[#C9B28B] focus:outline-none transition-colors"
                    />
                    {errors.name && (
                      <p className="mt-2 text-xs text-[#E4B88F]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-[11px] font-mono uppercase tracking-[0.12em] text-[#F5F2EB]/60 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="clara@domain.com"
                      className="w-full bg-transparent border-b border-[#F5F2EB]/25 py-3 text-[15px] text-[#F5F2EB] placeholder:text-[#F5F2EB]/30 focus:border-[#C9B28B] focus:outline-none transition-colors"
                    />
                    {errors.email && (
                      <p className="mt-2 text-xs text-[#E4B88F]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-[11px] font-mono uppercase tracking-[0.12em] text-[#F5F2EB]/60 mb-2"
                    >
                      Telephone *
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="+62 812 0000 0000"
                      className="w-full bg-transparent border-b border-[#F5F2EB]/25 py-3 text-[15px] text-[#F5F2EB] placeholder:text-[#F5F2EB]/30 focus:border-[#C9B28B] focus:outline-none transition-colors tabular-nums"
                    />
                    {errors.phone && (
                      <p className="mt-2 text-xs text-[#E4B88F]">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-residence"
                      className="block text-[11px] font-mono uppercase tracking-[0.12em] text-[#F5F2EB]/60 mb-2"
                    >
                      Residence of Interest
                    </label>
                    <select
                      id="booking-residence"
                      value={residence}
                      onChange={(e) => setResidence(e.target.value)}
                      className="w-full bg-[#0B0B0A] border-b border-[#F5F2EB]/25 py-3 text-[15px] text-[#F5F2EB] focus:border-[#C9B28B] focus:outline-none transition-colors cursor-pointer"
                    >
                      {RESIDENCE_PLANS.map((plan) => (
                        <option key={plan.id} value={plan.shortName} className="bg-[#141412]">
                          {plan.shortName} ({plan.bedrooms})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-[11px] font-mono uppercase tracking-[0.12em] text-[#F5F2EB]/60 mb-2"
                    >
                      Preferred Date *
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => {
                        setPreferredDate(e.target.value);
                        if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                      }}
                      className="w-full bg-transparent border-b border-[#F5F2EB]/25 py-3 text-[15px] text-[#F5F2EB] focus:border-[#C9B28B] focus:outline-none transition-colors [color-scheme:dark] tabular-nums"
                    />
                    {errors.date && (
                      <p className="mt-2 text-xs text-[#E4B88F]">{errors.date}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="block text-[11px] font-mono uppercase tracking-[0.12em] text-[#F5F2EB]/60 mb-2"
                    >
                      Preferred Light
                    </label>
                    <select
                      id="booking-time"
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full bg-[#0B0B0A] border-b border-[#F5F2EB]/25 py-3 text-[15px] text-[#F5F2EB] focus:border-[#C9B28B] focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="Morning · 09:30–11:30" className="bg-[#141412]">
                        Morning · 09:30–11:30
                      </option>
                      <option value="Afternoon · 13:30–15:30" className="bg-[#141412]">
                        Afternoon · 13:30–15:30
                      </option>
                      <option value="Late Afternoon · Golden Hour" className="bg-[#141412]">
                        Late Afternoon · Golden Hour
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-[11px] font-mono uppercase tracking-[0.12em] text-[#F5F2EB]/60 mb-2"
                  >
                    Private Notes (Optional)
                  </label>
                  <input
                    id="booking-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Specific floor preference, advisor attendance, or viewing focus"
                    className="w-full bg-transparent border-b border-[#F5F2EB]/25 py-3 text-[15px] text-[#F5F2EB] placeholder:text-[#F5F2EB]/30 focus:border-[#C9B28B] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col justify-between gap-10">
                <div className="space-y-4 text-[14px] leading-relaxed text-[#F5F2EB]/65">
                  <p>
                    Individual gallery appointments include a private review of architectural stone samples, scale floorplates, and sunset horizon simulations.
                  </p>
                  <div className="pt-2 space-y-1 text-[13px] text-[#F5F2EB]/80">
                    <p>Sales Gallery · Tuesday to Sunday</p>
                    <p className="font-mono tabular-nums text-[#F5F2EB]/60">09:30 – 19:00</p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#F5F2EB] py-4 px-8 text-[12px] font-semibold tracking-[0.08em] uppercase text-[#111110] transition-all duration-200 hover:bg-[#C9B28B] cursor-pointer shadow-[0_0_40px_rgba(245,242,235,0.16)]"
                >
                  Request Private Tour
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Quiet Footer Links & Back to Top */}
      <div className="border-t border-[#F5F2EB]/12">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] tracking-[0.06em] uppercase text-[#F5F2EB]/60">
            <a href="#project" className="hover:text-[#F5F2EB] transition-colors">Project</a>
            <a href="#architecture" className="hover:text-[#F5F2EB] transition-colors">Architecture</a>
            <a href="#residences" className="hover:text-[#F5F2EB] transition-colors">Residences</a>
            <a href="#location" className="hover:text-[#F5F2EB] transition-colors">Location</a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 self-start md:self-auto text-[12px] font-medium tracking-[0.08em] uppercase text-[#F5F2EB]/80 hover:text-[#C9B28B] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mx-auto max-w-[1440px] px-6 md:px-10 pb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 text-[11px] text-[#F5F2EB]/42">
          <p className="max-w-xl leading-relaxed">
            Architectural visuals and schematic floorplates are presented for illustrative purposes. Specifications, layouts, and dimensions remain subject to refinement prior to completion.
          </p>
          <span className="font-mono shrink-0">© {new Date().getFullYear()} ELQAVERE</span>
        </div>
      </div>

      {/* Edge-to-edge monumental bottom wordmark matching video outro */}
      <div className="mx-auto max-w-[1440px] px-4 md:px-8 pb-4 pt-2 select-none overflow-hidden">
        <div
          aria-hidden="true"
          className="font-wide-heavy font-black leading-[0.82] tracking-[-0.045em] text-[#F5F2EB] text-[clamp(3.6rem,17.2vw,16.5rem)] text-center whitespace-nowrap"
        >
          ELQAVERE
        </div>
      </div>
    </footer>
  );
}
