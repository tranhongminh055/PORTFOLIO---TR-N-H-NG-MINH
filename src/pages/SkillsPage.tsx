import { ArrowUpRight, Award, Code2, Cpu, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useCv } from '../context/CvContext';
import { Reveal } from '../components/Reveal';
import { getGmailComposeUrl } from '../utils/email';

export function SkillsPage() {
  const { lang, t } = useLanguage();
  const { openCv } = useCv();
  const cert = t.skillsPage.certificates[0];

  return (
    <div className="flex w-full flex-col">
      {/* 1. Space Skills Hero */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 px-5 pb-16 pt-12 sm:px-8 lg:flex-row lg:items-center lg:gap-14 lg:px-12 lg:pt-20">
        <div className="flex flex-1 flex-col items-start gap-7">
          <span className="animate-hero-title font-mono-tech text-[12px] uppercase tracking-[3px] text-[#f5f3ee]/60">
            {t.skillsPage.tagline}
          </span>
          <h1 className="animate-hero-title font-display text-[44px] font-bold leading-[0.98] tracking-[-0.04em] text-[#f5f3ee] sm:text-[64px] xl:text-[78px]">
            {t.skillsPage.title}
          </h1>
          <p className="animate-hero-subtitle max-w-[560px] text-[16px] font-light leading-[1.7] text-[#f5f3ee]/65 sm:text-[18px]">
            {t.skillsPage.subtitle}
          </p>

          <div className="animate-hero-cta flex flex-wrap items-center gap-4">
            <a
              href="#stack"
              className="btn-shimmer inline-flex items-center gap-3 rounded-full bg-[#c6ff3d] py-2 pl-6 pr-2 text-[15px] font-semibold text-[#0a0a0b] shadow-[0_0_32px_rgba(198,255,61,0.28)] transition-transform hover:scale-[1.02]"
            >
              <span>{lang === 'en' ? 'Tech Stack' : 'Công nghệ'}</span>
              <span className="flex size-9 items-center justify-center rounded-full bg-[#0a0a0b] text-[#f5f3ee]">
                <Code2 className="size-4" />
              </span>
            </a>

            <button
              type="button"
              onClick={openCv}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-[15px] font-medium text-[#f5f3ee] transition-colors hover:border-[#c6ff3d]/60 hover:text-[#c6ff3d]"
            >
              <FileText className="size-4" />
              <span>{lang === 'en' ? 'View CV' : 'Xem CV'}</span>
            </button>
          </div>
        </div>

        {/* Right Layered Portrait Cards */}
        <div className="animate-hero-visual relative h-[380px] w-full flex-1 sm:h-[480px] lg:h-[540px]">
          <div className="group absolute inset-[0_18%_0_0] overflow-hidden rounded-[32px] border border-white/15 bg-[#0f0f14] shadow-2xl">
            <img
              src="/hero-minh.jpg"
              alt={t.profile.name}
              className="size-full object-cover object-[center_42%] transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </div>
          <div className="animate-float-slow absolute right-0 top-10 size-[170px] overflow-hidden rounded-[26px] border border-[#8b5cf6]/45 bg-[#0a0a0b] shadow-2xl sm:size-[230px] xl:size-[270px]">
            <img
              src="/profile-minh.png"
              alt={t.profile.name}
              className="size-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* 2. Skill Groups Grid */}
      <section
        id="stack"
        className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 border-t border-white/10 px-5 py-20 sm:px-8 lg:px-12"
      >
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-tech text-[12px] uppercase tracking-[3px] text-[#f5f3ee]/60">
              {t.skillsPage.stackTagline}
            </span>
            <h2 className="mt-3 font-bricolage text-[36px] font-bold leading-tight text-[#f5f3ee] sm:text-[52px]">
              {t.skillsPage.stackTitle}
            </h2>
          </div>
          <p className="max-w-[440px] text-[15px] font-light text-[#f5f3ee]/60">
            {t.skillsPage.stackSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {t.skillsPage.skillGroups.map((group, idx) => (
            <Reveal key={group.id} delayMs={idx * 65}>
              <div className="flex h-full flex-col justify-between gap-6 rounded-[24px] border border-white/10 bg-white/[0.03] p-8 transition-colors hover:border-[#c6ff3d]/40">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[12px] text-[#c6ff3d]">
                      0{idx + 1}
                    </span>
                    <Cpu className="size-4 text-[#8b5cf6]" />
                  </div>
                  <h3 className="mt-3 font-bricolage text-[26px] font-bold text-[#f5f3ee]">
                    {group.name}
                  </h3>
                  <p className="mt-2 text-[14px] font-light leading-relaxed text-[#f5f3ee]/65">
                    {group.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0a0a0b]/70 px-4 py-2.5"
                    >
                      <span className="size-1.5 shrink-0 rounded-full bg-[#c6ff3d]" />
                      <span className="text-[14px] font-medium text-[#f5f3ee]">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Coursera Certificate & Activities */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 border-t border-white/10 px-5 py-20 sm:px-8 lg:px-12">
        {cert && (
          <Reveal>
            <div className="relative overflow-hidden rounded-[28px] border border-[#c6ff3d]/40 bg-white/[0.04] p-8 sm:p-12">
              <div className="pointer-events-none absolute -right-24 -top-24 size-[300px] rounded-full bg-[#c6ff3d]/15 blur-[110px]" />
              <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-[740px] space-y-4">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#c6ff3d]/40 bg-[#c6ff3d]/10 px-4 py-1.5 font-mono-tech text-[11px] uppercase tracking-[1px] text-[#c6ff3d]">
                    <Award className="size-3.5" />
                    <span>
                      {cert.issuer} · {cert.date}
                    </span>
                  </span>
                  <h2 className="font-bricolage text-[32px] font-bold text-[#f5f3ee] sm:text-[42px]">
                    {cert.title}
                  </h2>
                  <p className="text-[16px] font-light leading-relaxed text-[#f5f3ee]/70">
                    {cert.summary}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {cert.courses.map((course) => (
                      <span
                        key={course}
                        className="rounded-full border border-white/15 bg-[#0a0a0b]/60 px-3 py-1 font-mono-tech text-[10px] text-[#f5f3ee]/75"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-[#c6ff3d] px-6 py-3.5 text-[14px] font-semibold text-[#0a0a0b] transition-transform hover:scale-[1.03]"
                >
                  <span>{t.skillsPage.certVerifyLabel}</span>
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </div>
          </Reveal>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {t.skillsPage.activities.map((act, idx) => (
            <Reveal key={act.title} delayMs={idx * 75}>
              <div className="flex h-full flex-col justify-between gap-4 rounded-[24px] border border-white/10 bg-white/[0.03] p-7">
                <div>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[1px] text-[#8b5cf6]">
                    {act.period}
                  </span>
                  <h3 className="mt-2 font-bricolage text-[24px] font-bold text-[#f5f3ee]">
                    {act.title}
                  </h3>
                  <p className="mt-1 font-mono-tech text-[12px] text-[#c6ff3d]">
                    {act.role}
                  </p>
                  <p className="mt-3 text-[14px] font-light leading-relaxed text-[#f5f3ee]/65">
                    {act.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
                  {act.highlights.map((hl) => (
                    <span
                      key={hl}
                      className="rounded-full border border-white/15 px-3 py-1 font-mono-tech text-[10px] text-[#f5f3ee]/75"
                    >
                      ✦ {hl}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-[15px] text-[#f5f3ee] transition-colors hover:border-[#c6ff3d] hover:text-[#c6ff3d]"
          >
            <span>{lang === 'en' ? 'View Projects' : 'Xem dự án'}</span>
            <ArrowUpRight className="size-4" />
          </Link>
          <a
            href={getGmailComposeUrl(t.profile.email, lang)}
            target="_blank"
            rel="noreferrer"
            className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#c6ff3d] px-6 py-3 text-[15px] font-semibold text-[#0a0a0b] transition-transform hover:scale-[1.02]"
          >
            <span>{lang === 'en' ? 'Email via Gmail' : 'Liên hệ qua Gmail'}</span>
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
