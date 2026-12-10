import { useState } from 'react';
import { ArrowUpRight, ExternalLink, FileText, Layers } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCv } from '../context/CvContext';
import type { ProjectCategory } from '../data/types';
import { Reveal } from '../components/Reveal';
import { getGmailComposeUrl } from '../utils/email';

export function ProjectsPage() {
  const { lang, t } = useLanguage();
  const { openCv } = useCv();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const filtered =
    activeCategory === 'all'
      ? t.projects
      : t.projects.filter((p) => p.category === activeCategory);

  return (
    <div className="flex w-full flex-col">
      {/* 1. Cosmic Projects Hero */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 px-5 pb-16 pt-12 sm:px-8 lg:flex-row lg:items-center lg:gap-14 lg:px-12 lg:pt-20">
        <div className="flex flex-1 flex-col items-start gap-7">
          <span className="animate-hero-title font-mono-tech text-[12px] uppercase tracking-[3px] text-[#f5f3ee]/60">
            {t.projectsPage.tagline}
          </span>

          <h1 className="animate-hero-title font-display text-[44px] font-bold leading-[0.98] tracking-[-0.04em] text-[#f5f3ee] sm:text-[64px] xl:text-[78px]">
            {t.projectsPage.title}
          </h1>

          <p className="animate-hero-subtitle max-w-[560px] text-[16px] font-light leading-[1.7] text-[#f5f3ee]/65 sm:text-[18px]">
            {t.projectsPage.subtitle}
          </p>

          <div className="animate-hero-cta flex flex-wrap items-center gap-4">
            <a
              href="#case-studies"
              className="btn-shimmer group inline-flex items-center gap-3 rounded-full bg-[#c6ff3d] py-2 pl-6 pr-2 text-[15px] font-semibold text-[#0a0a0b] shadow-[0_0_32px_rgba(198,255,61,0.28)] transition-all hover:scale-[1.02]"
            >
              <span>{t.projectsPage.primaryCta}</span>
              <span className="flex size-9 items-center justify-center rounded-full bg-[#0a0a0b] text-[#f5f3ee]">
                <Layers className="size-4" />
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
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0b]/70 via-transparent to-transparent" />
          </div>
          <div className="animate-float-slow absolute right-0 top-10 size-[170px] overflow-hidden rounded-[26px] border border-[#c6ff3d]/35 bg-[#0a0a0b] shadow-2xl sm:size-[230px] xl:size-[270px]">
            <img
              src="/profile-minh.png"
              alt={t.profile.name}
              className="size-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* 2. Filter Bar + All 9 Projects Showcase */}
      <section
        id="case-studies"
        className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
      >
        <div className="flex flex-col justify-between gap-6 border-t border-white/10 pt-12 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-3">
            <span className="font-mono-tech text-[12px] uppercase tracking-[3px] text-[#f5f3ee]/60">
              {t.projectsPage.featuredTagline}
            </span>
            <h2 className="font-bricolage text-[36px] font-bold leading-tight tracking-[-0.03em] text-[#f5f3ee] sm:text-[56px]">
              {t.projectsPage.featuredTitle}{' '}
              <sup className="font-mono-tech text-[15px] font-normal text-[#c6ff3d]">
                ({String(filtered.length).padStart(2, '0')})
              </sup>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {t.projectsPage.categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`cursor-pointer rounded-full border px-4 py-2 font-mono-tech text-[11px] uppercase tracking-[1px] transition-all ${
                    active
                      ? 'border-[#c6ff3d] bg-[#c6ff3d] font-semibold text-[#0a0a0b]'
                      : 'border-white/15 bg-white/[0.03] text-[#f5f3ee]/70 hover:border-white/35 hover:text-[#f5f3ee]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => {
            const targetUrl = project.liveUrl || project.repoUrl || t.profile.githubUrl;
            const isWeb = Boolean(project.liveUrl);

            return (
              <Reveal key={project.id} delayMs={Math.min(idx * 55, 250)}>
                <a
                  href={targetUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#c6ff3d]/55 hover:shadow-[0_24px_60px_rgba(198,255,61,0.08)]"
                >
                  <div>
                    <div className="relative h-[230px] w-full overflow-hidden bg-[#121218]">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0b]/80 via-transparent to-transparent" />
                      <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-[#0a0a0b]/75 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[1px] text-[#f5f3ee] backdrop-blur-md">
                        {project.categoryLabel}
                      </span>
                      <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full border border-white/20 bg-[#0a0a0b]/75 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[1px] text-[#c6ff3d] backdrop-blur-md">
                        <ExternalLink className="size-3" />
                        <span>{isWeb ? 'Live' : 'GitHub'}</span>
                      </span>
                    </div>

                    <div className="flex flex-col gap-3 p-6">
                      <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[1px] text-[#f5f3ee]/45">
                        <span>{String(idx + 1).padStart(2, '0')}</span>
                        <span>{project.period}</span>
                      </div>

                      <h3 className="font-display text-[22px] font-bold leading-snug text-[#f5f3ee] transition-colors group-hover:text-[#c6ff3d]">
                        {project.title}
                      </h3>

                      <p className="text-[14px] font-light leading-relaxed text-[#f5f3ee]/65">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-white/10 px-6 py-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 3).map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/15 px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.8px] text-[#f5f3ee]/70"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-[#f5f3ee] transition-all duration-300 group-hover:rotate-45 group-hover:border-[#c6ff3d] group-hover:bg-[#c6ff3d] group-hover:text-[#0a0a0b]">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 3. Engineering Approach Grid */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 border-t border-white/10 px-5 py-20 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-tech text-[12px] uppercase tracking-[3px] text-[#f5f3ee]/60">
              {lang === 'en' ? '( Engineering Principles )' : '( Phương pháp triển khai )'}
            </span>
            <h2 className="mt-3 font-bricolage text-[36px] font-bold leading-tight text-[#f5f3ee] sm:text-[52px]">
              {t.projectsPage.approachTitle}
            </h2>
          </div>
          <p className="max-w-[460px] text-[15px] font-light text-[#f5f3ee]/60">
            {t.projectsPage.approachSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {t.projectsPage.approaches.map((ap, i) => (
            <Reveal key={ap.title} delayMs={i * 60}>
              <div className="flex h-full flex-col justify-between gap-4 rounded-[24px] border border-white/10 bg-white/[0.03] p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[1.2px] text-[#c6ff3d]">
                    {ap.projectRef}
                  </span>
                  <span className="font-mono-tech text-[12px] text-[#f5f3ee]/40">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-bricolage text-[24px] font-bold text-[#f5f3ee]">
                  {ap.title}
                </h3>
                <p className="text-[15px] font-light leading-relaxed text-[#f5f3ee]/65">
                  {ap.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="flex justify-center pt-4">
          <a
            href={getGmailComposeUrl(t.profile.email, lang)}
            target="_blank"
            rel="noreferrer"
            className="btn-shimmer inline-flex items-center gap-3 rounded-full bg-[#c6ff3d] px-7 py-3.5 text-[15px] font-semibold text-[#0a0a0b] shadow-[0_0_32px_rgba(198,255,61,0.28)] transition-transform hover:scale-[1.02]"
          >
            <span>{lang === 'en' ? 'Discuss a project via Gmail' : 'Trao đổi dự án qua Gmail'}</span>
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
