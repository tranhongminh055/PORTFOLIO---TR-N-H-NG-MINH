import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Globe, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getGmailComposeUrl } from '../utils/email';

export function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const gmailUrl = getGmailComposeUrl(t.profile.email, lang);

  const navItems = [
    { path: '/', label: t.nav.home },
    { path: '/story', label: t.nav.story },
    { path: '/projects', label: t.nav.projects },
    { path: '/about', label: t.nav.about },
    { path: '/skills', label: t.nav.skills },
    { path: '/contact', label: t.nav.contact },
  ];

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-5 sm:px-8 lg:px-12">
      <div className="mx-auto flex w-full max-w-[1344px] items-center justify-between rounded-full border border-white/10 bg-[#0a0a0b]/70 py-2.5 pl-5 pr-3 backdrop-blur-xl shadow-[0_14px_40px_rgba(0,0,0,0.45)] sm:pl-7 sm:pr-4">
        {/* Left: Brand Name */}
        <div className="flex items-center">
          <Link
            to="/"
            className="group inline-flex shrink-0 items-baseline gap-0.5 whitespace-nowrap font-display text-[17px] font-bold tracking-[-0.5px] text-[#f5f3ee] transition-opacity hover:opacity-85 sm:text-[20px]"
            aria-label={t.profile.name}
          >
            <span>{t.profile.name}</span>
            <span className="font-mono-tech text-[10px] font-bold text-[#c6ff3d]">
              ®
            </span>
          </Link>
        </div>

        {/* Center: Primary Navigation */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`inline-flex items-center gap-2 text-[14px] font-normal transition-colors ${
                  active
                    ? 'font-medium text-[#f5f3ee]'
                    : 'text-[#f5f3ee]/55 hover:text-[#f5f3ee]'
                }`}
              >
                {active && (
                  <span className="size-1.5 rounded-full bg-[#c6ff3d] shadow-[0_0_8px_#c6ff3d]" />
                )}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Language Toggle + Gmail CTA + Mobile Trigger */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-2 font-mono-tech text-[11px] uppercase tracking-[1px] text-[#f5f3ee]/85 transition-all hover:border-[#c6ff3d]/60 hover:text-[#c6ff3d]"
            title={lang === 'en' ? 'Chuyển sang Tiếng Việt' : 'Switch to English'}
          >
            <Globe className="size-3.5 text-[#c6ff3d]" />
            <span>{lang === 'en' ? 'EN / VI' : 'VI / EN'}</span>
          </button>

          <a
            href={gmailUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-shimmer group hidden items-center gap-2.5 rounded-full bg-[#f5f3ee] py-1.5 pl-4 pr-1.5 text-[14px] font-medium text-[#0a0a0b] transition-all duration-300 hover:bg-[#c6ff3d] sm:inline-flex"
          >
            <span>{lang === 'en' ? "Let's talk" : 'Liên hệ'}</span>
            <span className="flex size-7 items-center justify-center rounded-full bg-[#0a0a0b] text-[#f5f3ee] transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="size-3.5" />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#f5f3ee] transition-colors hover:border-[#c6ff3d]/50 lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="animate-dropdown mx-auto mt-3 max-w-[1344px] rounded-[28px] border border-white/15 bg-[#0a0a0b]/95 p-5 backdrop-blur-2xl shadow-2xl lg:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] transition-colors ${
                    active
                      ? 'bg-[#c6ff3d]/12 font-semibold text-[#c6ff3d]'
                      : 'text-[#f5f3ee]/80 hover:bg-white/[0.05]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="size-2 rounded-full bg-[#c6ff3d]" />}
                </Link>
              );
            })}
            <a
              href={gmailUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-between rounded-full bg-[#c6ff3d] px-5 py-3 text-[14px] font-semibold text-[#0a0a0b]"
            >
              <span>{lang === 'en' ? 'Email via Gmail' : 'Gửi email qua Gmail'}</span>
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
