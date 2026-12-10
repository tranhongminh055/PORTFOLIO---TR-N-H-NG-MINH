import {
  ArrowUp,
  ArrowUpRight,
  FileText,
  Github,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useCv } from '../context/CvContext';
import { getGmailComposeUrl } from '../utils/email';

export function Footer() {
  const { lang, t } = useLanguage();
  const { openCv } = useCv();
  const gmailUrl = getGmailComposeUrl(t.profile.email, lang);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 w-full overflow-hidden border-t border-white/10 bg-[#0a0a0b]/80 backdrop-blur-md">
      {/* Ambient Cosmic Glows */}
      <div className="pointer-events-none absolute -bottom-44 left-1/2 h-[380px] w-[820px] -translate-x-1/2 rounded-full bg-[#8b5cf6]/25 blur-[160px]" />
      <div className="pointer-events-none absolute -top-24 right-[8%] h-[240px] w-[320px] rounded-full bg-[#c6ff3d]/10 blur-[140px]" />

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-12 px-5 pb-10 pt-16 sm:px-8 lg:px-12 lg:pt-24">
        {/* Top Glassmorphic Callout Card */}
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03] p-7 shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:p-10 lg:p-14">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#c6ff3d]/60 to-transparent" />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono-tech text-[12px] uppercase tracking-[3px] text-[#f5f3ee]/60">
              {lang === 'en' ? '( Get in touch )' : '( Liên hệ )'}
            </span>
          </div>

          <h2 className="mt-6 font-display text-[40px] font-bold leading-[1.02] tracking-[-0.04em] text-[#f5f3ee] sm:text-[64px] lg:text-[88px]">
            {lang === 'en' ? (
              <>
                Let&apos;s build something{' '}
                <span className="font-editorial gradient-lime-violet pr-2 italic font-normal">
                  remarkable
                </span>
                ?
              </>
            ) : (
              <>
                Cùng làm điều gì đó{' '}
                <span className="font-editorial gradient-lime-violet pr-2 italic font-normal">
                  tuyệt vời
                </span>
                ?
              </>
            )}
          </h2>

          <div className="mt-8 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <a
              href={gmailUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-shimmer group inline-flex items-center gap-4 rounded-full bg-[#c6ff3d] py-2 pl-6 pr-2 text-[15px] font-semibold text-[#0a0a0b] shadow-[0_0_38px_rgba(198,255,61,0.3)] transition-all duration-300 hover:scale-[1.02] hover:bg-[#d4ff6a] sm:pl-8 sm:text-[17px]"
            >
              <span>{t.profile.email}</span>
              <span className="flex size-10 items-center justify-center rounded-full bg-[#0a0a0b] text-[#f5f3ee] transition-transform duration-300 group-hover:rotate-45 sm:size-11">
                <ArrowUpRight className="size-4 sm:size-5" />
              </span>
            </a>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={t.profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-[14px] font-medium text-[#f5f3ee] transition-all hover:border-[#c6ff3d]/60 hover:text-[#c6ff3d]"
              >
                <Github className="size-4" />
                <span>GitHub</span>
              </a>

              <button
                type="button"
                onClick={openCv}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-[14px] font-medium text-[#f5f3ee] transition-all hover:border-[#c6ff3d]/60 hover:text-[#c6ff3d]"
              >
                <FileText className="size-4" />
                <span>{lang === 'en' ? 'View CV' : 'Xem CV'}</span>
              </button>

              <a
                href={`tel:${t.profile.phone}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-[14px] font-medium text-[#f5f3ee] transition-all hover:border-[#c6ff3d]/60 hover:text-[#c6ff3d]"
              >
                <Phone className="size-4" />
                <span>{t.profile.phone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Middle Structured Columns */}
        <div className="grid grid-cols-1 gap-10 border-t border-white/10 pt-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="flex flex-col gap-4 md:col-span-5">
            <Link
              to="/"
              className="inline-flex w-fit items-baseline gap-0.5 whitespace-nowrap font-display text-[22px] font-bold tracking-[-0.5px] text-[#f5f3ee] sm:text-[24px]"
            >
              <span>{t.profile.name}</span>
              <span className="font-mono-tech text-[11px] font-bold text-[#c6ff3d]">
                ®
              </span>
            </Link>
            <p className="max-w-[400px] text-[14px] font-light leading-relaxed text-[#f5f3ee]/65">
              {t.footer.tagline}
            </p>
            <div className="inline-flex items-center gap-2 text-[13px] text-[#f5f3ee]/60">
              <MapPin className="size-4 text-[#c6ff3d]" />
              <span>{t.profile.location}</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="flex flex-col gap-3 md:col-span-3">
            <p className="text-[12px] font-semibold uppercase tracking-[1.6px] text-[#f5f3ee]/45">
              {t.footer.navTitle}
            </p>
            <nav className="grid grid-cols-2 gap-y-2.5 text-[14px] text-[#f5f3ee]/75">
              <Link to="/" className="transition-colors hover:text-[#c6ff3d]">
                {t.nav.home}
              </Link>
              <Link to="/story" className="transition-colors hover:text-[#c6ff3d]">
                {t.nav.story}
              </Link>
              <Link to="/projects" className="transition-colors hover:text-[#c6ff3d]">
                {t.nav.projects}
              </Link>
              <Link to="/about" className="transition-colors hover:text-[#c6ff3d]">
                {t.nav.about}
              </Link>
              <Link to="/skills" className="transition-colors hover:text-[#c6ff3d]">
                {t.nav.skills}
              </Link>
              <Link to="/contact" className="transition-colors hover:text-[#c6ff3d]">
                {t.nav.contact}
              </Link>
              <button
                type="button"
                onClick={openCv}
                className="w-fit cursor-pointer text-left transition-colors hover:text-[#c6ff3d]"
              >
                {lang === 'en' ? 'Resume / CV' : 'Xem CV'}
              </button>
            </nav>
          </div>

          {/* Direct Links Column */}
          <div className="flex flex-col gap-3 md:col-span-4">
            <p className="text-[12px] font-semibold uppercase tracking-[1.6px] text-[#f5f3ee]/45">
              {t.footer.connectTitle}
            </p>
            <div className="flex flex-col gap-2.5 text-[14px] text-[#f5f3ee]/75">
              <a
                href={gmailUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex w-fit items-center gap-2 transition-colors hover:text-[#c6ff3d]"
              >
                <Mail className="size-4 text-[#8b5cf6] transition-colors group-hover:text-[#c6ff3d]" />
                <span>{t.profile.email}</span>
              </a>
              <a
                href={t.profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex w-fit items-center gap-2 transition-colors hover:text-[#c6ff3d]"
              >
                <Github className="size-4 text-[#8b5cf6] transition-colors group-hover:text-[#c6ff3d]" />
                <span>github.com/{t.profile.githubHandle}</span>
              </a>
              <a
                href={`tel:${t.profile.phone}`}
                className="group inline-flex w-fit items-center gap-2 transition-colors hover:text-[#c6ff3d]"
              >
                <Phone className="size-4 text-[#8b5cf6] transition-colors group-hover:text-[#c6ff3d]" />
                <span>{t.profile.phone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Smooth Back-to-Top Row */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-[13px] text-[#f5f3ee]/55 md:flex-row md:items-center">
          <p>{t.footer.copyright}</p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-[13px] font-medium text-[#f5f3ee]/80 transition-all hover:border-[#c6ff3d]/60 hover:text-[#c6ff3d]"
          >
            <span>{lang === 'en' ? 'Back to top' : 'Lên đầu trang'}</span>
            <ArrowUp className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
