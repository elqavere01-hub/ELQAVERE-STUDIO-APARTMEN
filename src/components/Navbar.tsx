import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate?: (selector: string) => void;
}

const NAV_LINKS = [
  { href: '#project', label: 'Project' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#residences', label: 'Residences' },
  { href: '#location', label: 'Location' },
];

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [isLightSurface, setIsLightSurface] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateTone = () => {
      const y = window.scrollY;
      setHasScrolled(y > 40);
      const isLight = activeSection === 'manifesto' || activeSection === 'architecture';
      setIsLightSurface(isLight);
    };

    updateTone();
    window.addEventListener('scroll', updateTone, { passive: true });
    return () => window.removeEventListener('scroll', updateTone);
  }, [activeSection]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(href);
      return;
    }
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isLightSurface
          ? 'bg-[#F3EFE6]/90 text-[#141413] border-b border-[#141413]/10 backdrop-blur-md'
          : hasScrolled
            ? 'bg-[#0B0B0A]/75 text-[#F5F2EB] border-b border-[#F5F2EB]/10 backdrop-blur-md'
            : 'bg-transparent text-[#F5F2EB] border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#project"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#project');
          }}
          className="font-wide-heavy text-sm font-extrabold tracking-[0.18em] whitespace-nowrap shrink-0 transition-opacity hover:opacity-75"
        >
          ELQAVERE
        </a>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-[0.02em]"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              (link.href === '#project' &&
                (activeSection === 'project' || activeSection === 'manifesto')) ||
              activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-opacity ${
                  isActive ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-px transition-transform duration-200 origin-left ${
                    isLightSurface ? 'bg-[#141413]' : 'bg-[#F5F2EB]'
                  } ${isActive ? 'w-full scale-x-100' : 'w-full scale-x-0'}`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#book"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#book');
            }}
            className={`hidden sm:inline-flex items-center justify-center rounded-full px-5 py-2 text-[12px] font-semibold tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
              isLightSurface
                ? 'bg-[#141413] text-[#F5F2EB] hover:bg-[#2E2D2A]'
                : 'bg-[#F5F2EB] text-[#111110] hover:bg-[#C9B28B]'
            }`}
          >
            Book a Viewing
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border md:hidden transition-colors ${
              isLightSurface
                ? 'border-[#141413]/20 text-[#141413]'
                : 'border-[#F5F2EB]/25 text-[#F5F2EB]'
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      {mobileOpen && (
        <div
          className={`md:hidden border-t px-6 py-5 ${
            isLightSurface
              ? 'border-[#141413]/10 bg-[#F3EFE6] text-[#141413]'
              : 'border-[#F5F2EB]/10 bg-[#0B0B0A] text-[#F5F2EB]'
          }`}
        >
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="text-base font-medium py-1 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#book"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#book');
              }}
              className={`mt-2 inline-flex min-h-[44px] items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold ${
                isLightSurface
                  ? 'bg-[#141413] text-[#F5F2EB]'
                  : 'bg-[#F5F2EB] text-[#111110]'
              }`}
            >
              Book a Viewing
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
