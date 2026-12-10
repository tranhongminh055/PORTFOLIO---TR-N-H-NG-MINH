import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useCv } from '../context/CvContext';
import { AnimatedStat, Reveal } from '../components/Reveal';
import { ProjectCategory } from '../data/types';

export function HomePage() {
  const { lang, t } = useLanguage();
  const { openCv } = useCv();
  const [selectedCat, setSelectedCat] = useState<ProjectCategory>('all');
  const [activeServiceIdx, setActiveServiceIdx] = useState<number>(1);

  const filterOptions = t.projectsPage.categories.map((cat) => ({
    key: cat.id,
    label: cat.label,
  }));

  const filteredProjects =
    selectedCat === 'all'
      ? t.projects
      : t.projects.filter((p) => p.category === selectedCat);

  const marqueeItems =
    lang === 'en'
      ? [
          { text: 'TypeScript', style: 'outline' },
          { text: 'React & Next.js', style: 'solid' },
          { text: 'Ruby & Firebase', style: 'outline' },
          { text: 'Full-Stack', style: 'serif' },
        ]
      : [
          { text: 'TypeScript', style: 'outline' },
          { text: 'React & Next.js', style: 'solid' },
          { text: 'Ruby & Firebase', style: 'outline' },
          { text: 'Full-Stack', style: 'serif' },
        ];

  const capabilities =
    lang === 'en'
      ? [
          {
            num: '01',
            title: 'Frontend Engineering',
            italic: '',
            desc: 'Crafting responsive, accessible React, Next.js & TypeScript interfaces with clean component architecture and crisp motion.',
            tags: ['ReactJS', 'TypeScript'],
            to: '/skills',
          },
          {
            num: '02',
            title: 'Full-Stack',
            italic: '& API',
            desc: 'Building scalable backend services, authentication, real-time databases & cloud hosting using Ruby, Node.js, and Firebase.',
            tags: ['Ruby', 'Firebase'],
            to: '/projects',
          },
          {
            num: '03',
            title: 'Desktop & AI Systems',
            italic: '',
            desc: 'Developing Windows C#/.NET applications, OpenCV automation pipelines, and SQL/Firestore data-driven platforms.',
            tags: ['C# / .NET', 'Python'],
            to: '/projects',
          },
          {
            num: '04',
            title: 'UI Systems & CI/CD',
            italic: '',
            desc: 'Translating Figma design systems directly into production code with GitHub Actions & automated Firebase Hosting deploys.',
            tags: ['Figma', 'CI/CD'],
            to: '/skills',
          },
        ]
      : [
          {
            num: '01',
            title: 'Kỹ thuật Frontend',
            italic: '',
            desc: 'Xây dựng giao diện React, Next.js & TypeScript mượt mà, phản hồi nhanh trên mọi thiết bị với chuyển động tinh tế.',
            tags: ['ReactJS', 'TypeScript'],
            to: '/skills',
          },
          {
            num: '02',
            title: 'Full-Stack',
            italic: '& Backend',
            desc: 'Phát triển API, xác thực người dùng, cơ sở dữ liệu thời gian thực và triển khai cloud bằng Ruby, Node.js & Firebase.',
            tags: ['Ruby', 'Firebase'],
            to: '/projects',
          },
          {
            num: '03',
            title: 'Phần mềm & AI',
            italic: '',
            desc: 'Phát triển phần mềm Windows C#/.NET, xử lý thị giác máy tính Python OpenCV và hệ thống dữ liệu SQL/Firestore.',
            tags: ['C# / .NET', 'Python'],
            to: '/projects',
          },
          {
            num: '04',
            title: 'UI System & CI/CD',
            italic: '',
            desc: 'Chuyển hóa thiết kế Figma thành mã nguồn sạch cùng quy trình GitHub Actions & Firebase Hosting tự động.',
            tags: ['Figma', 'CI/CD'],
            to: '/skills',
          },
        ];

  const processSteps =
    lang === 'en'
      ? [
          {
            num: '01',
            color: 'text-[#c6ff3d]',
            dotColor: 'bg-[#c6ff3d]',
            phase: 'Phase 01',
            title: 'Discover',
            desc: 'Clarify system requirements, user roles, data entities, and performance targets before writing code.',
          },
          {
            num: '02',
            color: 'text-[#b3d94a]',
            dotColor: 'bg-[#a7b94d]',
            phase: 'Phase 02',
            title: 'Architect',
            desc: 'Design UI flows in Figma, structure TypeScript types, Ruby YAML schemas, and database rules.',
          },
          {
            num: '03',
            color: 'text-[#8b5cf6]',
            dotColor: 'bg-[#8b5cf6]',
            phase: 'Phase 03',
            title: 'Engineer',
            desc: 'Implement clean frontend components, APIs, desktop modules, and real-time security lockouts.',
          },
          {
            num: '04',
            color: 'text-[#9d75ff]',
            dotColor: 'bg-[#7c6cf6]',
            phase: 'Phase 04',
            title: 'Launch',
            desc: 'Verify builds, optimize assets, set up CI/CD workflows, and ship reliably to Firebase & Netlify.',
          },
        ]
      : [
          {
            num: '01',
            color: 'text-[#c6ff3d]',
            dotColor: 'bg-[#c6ff3d]',
            phase: 'Bước 01',
            title: 'Khám phá',
            desc: 'Phân tích bài toán, phân quyền người dùng, luồng dữ liệu và mục tiêu hiệu năng ngay từ đầu.',
          },
          {
            num: '02',
            color: 'text-[#b3d94a]',
            dotColor: 'bg-[#a7b94d]',
            phase: 'Bước 02',
            title: 'Kiến trúc',
            desc: 'Thiết kế giao diện theo Figma, chuẩn hóa cấu trúc TypeScript, Ruby YAML và mô hình dữ liệu.',
          },
          {
            num: '03',
            color: 'text-[#8b5cf6]',
            dotColor: 'bg-[#8b5cf6]',
            phase: 'Bước 03',
            title: 'Phát triển',
            desc: 'Lập trình giao diện tương tác, kết nối API, phần mềm C#/.NET và các tính năng thời gian thực.',
          },
          {
            num: '04',
            color: 'text-[#9d75ff]',
            dotColor: 'bg-[#7c6cf6]',
            phase: 'Bước 04',
            title: 'Triển khai',
            desc: 'Kiểm thử build, tối ưu tài nguyên, cấu hình CI/CD và phát hành ổn định trên Firebase & Netlify.',
          },
        ];

  const heroStats =
    lang === 'en'
      ? [
          { value: '9+', label: 'Shipped Web & Software Projects', accent: true },
          { value: '2', label: 'Core Stacks · Ruby & TypeScript', accent: false },
          { value: '4th', label: 'Year MIS · Duy Tan University', accent: true },
        ]
      : [
          { value: '9+', label: 'Dự án Web & Phần mềm đã triển khai', accent: true },
          { value: '2', label: 'Ngôn ngữ chủ lực · Ruby & TypeScript', accent: false },
          { value: '2027', label: 'Cử nhân MIS · ĐH Duy Tân', accent: true },
        ];

  const toolChips = [
    { name: 'TypeScript', dot: 'text-[#c6ff3d]' },
    { name: 'React & Next.js', dot: 'text-[#8b5cf6]' },
    { name: 'Ruby', dot: 'text-[#c6ff3d]' },
    { name: 'Firebase', dot: 'text-[#8b5cf6]' },
    { name: 'ASP.NET Core', dot: 'text-[#c6ff3d]' },
    { name: 'Node & MySQL', dot: 'text-[#8b5cf6]' },
  ];

  const aboutTags = [
    'React & TypeScript',
    'Ruby',
    'ASP.NET Core',
    'Firebase',
    'Node.js & SQL',
  ];

  const googleCert = t.skillsPage.certificates[0];

  return (
    <div className="flex w-full flex-col">
      {/* ================================================================
          1. HERO SECTION (Matching Figma 1:47)
         ================================================================ */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 px-5 pb-12 pt-10 sm:px-8 sm:pt-14 lg:gap-16 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Hero Column */}
          <div className="flex flex-col items-start gap-7 lg:col-span-7">
            <span className="animate-hero-title font-mono-tech text-[12px] uppercase tracking-[3px] text-[#f5f3ee]/60">
              {lang === 'en'
                ? '( PORTFOLIO · FULL-STACK DEVELOPER )'
                : '( PORTFOLIO · LẬP TRÌNH VIÊN FULL-STACK )'}
            </span>

            <h1 className="animate-hero-title font-display text-[44px] font-bold leading-[0.96] tracking-[-0.04em] text-[#f5f3ee] sm:text-[64px] xl:text-[84px]">
              {lang === 'en' ? (
                <>
                  <span className="block">Crafting</span>
                  <span className="block">scalable</span>
                  <span className="mt-1 flex flex-wrap items-center gap-3 sm:gap-5">
                    <span>web</span>
                    <span
                      className="relative inline-flex h-[48px] w-[108px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/20 sm:h-[68px] sm:w-[144px]"
                      style={{
                        backgroundImage:
                          'linear-gradient(120deg, #8b5cf6 0%, #c6ff3d 100%)',
                      }}
                    >
                      <img
                        src="/figma-v2/ribbon-pill.png"
                        alt=""
                        className="absolute inset-0 size-full object-cover opacity-80 mix-blend-luminosity"
                      />
                    </span>
                    <span className="font-editorial gradient-lime-violet pr-2 text-[52px] font-normal italic leading-none tracking-[-0.02em] sm:text-[76px] xl:text-[98px]">
                      products
                    </span>
                  </span>
                  <span className="block">&amp; interfaces.</span>
                </>
              ) : (
                <>
                  <span className="block">Xây dựng những</span>
                  <span className="block">trải nghiệm</span>
                  <span className="mt-1 flex flex-wrap items-center gap-3 sm:gap-5">
                    <span>số</span>
                    <span
                      className="relative inline-flex h-[48px] w-[108px] shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/20 sm:h-[68px] sm:w-[144px]"
                      style={{
                        backgroundImage:
                          'linear-gradient(120deg, #8b5cf6 0%, #c6ff3d 100%)',
                      }}
                    >
                      <img
                        src="/figma-v2/ribbon-pill.png"
                        alt=""
                        className="absolute inset-0 size-full object-cover opacity-80 mix-blend-luminosity"
                      />
                    </span>
                    <span className="font-editorial gradient-lime-violet pr-2 text-[52px] font-normal italic leading-none tracking-[-0.02em] sm:text-[76px] xl:text-[98px]">
                      đáng nhớ
                    </span>
                  </span>
                  <span className="block">&amp; bền vững.</span>
                </>
              )}
            </h1>

            <p className="animate-hero-subtitle max-w-[520px] text-[16px] font-light leading-[1.68] text-[#f5f3ee]/65 sm:text-[17px]">
              {lang === 'en' ? (
                <>
                  I&apos;m{' '}
                  <span className="font-medium text-[#f5f3ee]">
                    {t.profile.name}
                  </span>{' '}
                  — Full-Stack Developer in {t.profile.location}, building modern
                  websites, desktop software, and Firebase cloud apps with
                  TypeScript, React, Ruby, and ASP.NET Core.
                </>
              ) : (
                <>
                  Mình là{' '}
                  <span className="font-medium text-[#f5f3ee]">
                    {t.profile.name}
                  </span>{' '}
                  — Lập trình viên Full-Stack tại {t.profile.location}, kết hợp
                  tư duy hệ thống và code TypeScript, React, Ruby, Firebase để
                  tạo nên sản phẩm web &amp; phần mềm tinh tế, mượt mà.
                </>
              )}
            </p>

            {/* Single Hero CTA Button (Prompt #27: 1 "View CV / Xem CV" button opening slow-reveal CV) */}
            <div className="animate-hero-cta flex items-center pt-1">
              <button
                type="button"
                onClick={openCv}
                className="btn-shimmer group inline-flex cursor-pointer items-center gap-4 rounded-full bg-[#c6ff3d] py-2 pl-7 pr-2 text-[15px] font-semibold text-[#0a0a0b] shadow-[0_0_36px_rgba(198,255,61,0.3)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#d4ff6a]"
              >
                <span>{lang === 'en' ? 'View CV' : 'Xem CV'}</span>
                <span className="flex size-10 items-center justify-center rounded-full bg-[#0a0a0b] text-[#f5f3ee] transition-transform duration-300 group-hover:scale-105">
                  <FileText className="size-4" />
                </span>
              </button>
            </div>
          </div>

          {/* Right Hero Portrait Card (Matching Figma 1:81) */}
          <div className="animate-hero-visual relative flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-[440px]">
              <div className="relative h-[500px] w-full overflow-hidden rounded-[40px] border border-white/10 bg-[#0a0a0b] shadow-[0_28px_80px_rgba(0,0,0,0.65)] sm:h-[600px]">
                {/* Ambient Cosmic Ribbons Backdrop */}
                <img
                  src="/figma-v2/hero-ribbons.png"
                  alt=""
                  className="pointer-events-none absolute inset-0 size-full object-cover opacity-55 mix-blend-screen"
                />

                {/* User's Real Portrait Photo */}
                <img
                  src="/hero-minh.jpg"
                  alt={t.profile.name}
                  className="relative z-[1] size-full object-cover object-[center_42%] transition-transform duration-700 hover:scale-[1.03]"
                />

                {/* Gradient Scrim */}
                <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#0a0a0b] via-[#0a0a0b]/20 to-transparent" />

                {/* Bottom Card Caption */}
                <div className="absolute inset-x-6 bottom-6 z-[3] flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[1px] text-[#f5f3ee]/65">
                      {t.profile.role}
                    </p>
                    <p className="mt-1 font-display text-[24px] font-bold leading-tight text-[#f5f3ee]">
                      {t.profile.name}
                    </p>
                  </div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[1px] text-[#f5f3ee]/65">
                    Da Nang, VN
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 3-Column Metrics Strip + Scroll Cue (Matching Figma 1:119) */}
        <div className="grid grid-cols-1 items-end gap-8 border-t border-white/10 pt-8 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-9">
            {heroStats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`flex flex-col gap-2 ${
                  idx > 0 ? 'sm:border-l sm:border-white/10 sm:pl-8' : ''
                }`}
              >
                <div className="font-display text-[48px] font-bold leading-none tracking-[-1.5px] text-[#f5f3ee] sm:text-[58px]">
                  <AnimatedStat value={stat.value} />
                </div>
                <p className="font-mono-tech text-[11px] uppercase tracking-[1.1px] text-[#f5f3ee]/55">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <a
            href="#selected-works"
            className="hidden items-center justify-end gap-4 lg:col-span-3 lg:flex"
          >
            <span className="font-mono-tech text-[11px] uppercase tracking-[1.1px] text-[#f5f3ee]/55 transition-colors hover:text-[#c6ff3d]">
              {lang === 'en' ? 'Scroll down' : 'Cuộn xuống'}
            </span>
            <span className="relative h-14 w-px overflow-hidden bg-white/15">
              <span className="animate-scroll-drop absolute inset-x-0 top-0 h-6 w-px bg-[#c6ff3d]" />
            </span>
          </a>
        </div>
      </section>

      {/* ================================================================
          2. KINETIC MARQUEE RIBBON (Matching Figma 1:142)
         ================================================================ */}
      <section
        aria-label="Tech Ribbon"
        className="w-full overflow-hidden border-y border-white/10 bg-[#0a0a0b]/55 py-6 sm:py-8"
      >
        <div className="animate-marquee items-center">
          {[0, 1, 2, 3].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {marqueeItems.map((item, idx) => (
                <div key={`${dup}-${idx}`} className="flex items-center">
                  <span
                    className={`whitespace-nowrap px-6 sm:px-10 ${
                      item.style === 'outline'
                        ? 'text-stroke-cosmic font-display text-[44px] font-bold tracking-[-2px] sm:text-[76px]'
                        : item.style === 'serif'
                        ? 'font-editorial gradient-lime-violet pr-2 text-[50px] italic leading-none sm:text-[84px]'
                        : 'font-display text-[44px] font-bold tracking-[-2px] text-[#f5f3ee] sm:text-[76px]'
                    }`}
                  >
                    {item.text}
                  </span>
                  <span
                    className={`select-none text-[28px] sm:text-[42px] ${
                      idx % 2 === 0 ? 'text-[#c6ff3d]' : 'text-[#8b5cf6]'
                    }`}
                  >
                    ✦
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================
          3. SELECTED WORKS / FEATURED PROJECTS (Matching Figma 1:159)
         ================================================================ */}
      <section
        id="selected-works"
        className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 px-5 pb-20 pt-24 sm:px-8 lg:gap-16 lg:px-12 lg:pt-32"
      >
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="flex flex-col gap-4">
              <span className="font-mono-tech text-[12px] uppercase tracking-[3px] text-[#f5f3ee]/60">
                {lang === 'en' ? '( Selected Works )' : '( Dự án tiêu biểu )'}
              </span>
              <h2 className="flex flex-wrap items-baseline gap-3 font-display text-[44px] font-bold leading-none tracking-[-0.04em] text-[#f5f3ee] sm:text-[68px]">
                <span>{lang === 'en' ? 'Featured' : 'Dự án'}</span>
                <span className="font-editorial gradient-lime-violet pr-1 font-normal italic">
                  {lang === 'en' ? 'projects' : 'nổi bật'}
                </span>
                <sup className="font-mono-tech text-[15px] font-normal tracking-[1.6px] text-[#f5f3ee]/50">
                  ({String(t.projects.length).padStart(2, '0')})
                </sup>
              </h2>
            </div>

            <Link
              to="/projects"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-[14px] text-[#f5f3ee] transition-all hover:border-[#c6ff3d]/60 hover:bg-white/[0.04] hover:text-[#c6ff3d]"
            >
              <span>{lang === 'en' ? 'View all projects' : 'Xem tất cả'}</span>
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </Reveal>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2.5">
          {filterOptions.map((opt) => {
            const active = selectedCat === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setSelectedCat(opt.key)}
                className={`cursor-pointer rounded-full border px-4 py-2 font-mono-tech text-[11px] uppercase tracking-[1px] transition-all ${
                  active
                    ? 'border-[#c6ff3d] bg-[#c6ff3d] font-semibold text-[#0a0a0b] shadow-[0_0_24px_rgba(198,255,61,0.25)]'
                    : 'border-white/15 bg-white/[0.03] text-[#f5f3ee]/70 hover:border-white/35 hover:text-[#f5f3ee]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* 2-Column Editorial Space Project Cards (Click -> Live Website or GitHub Repo directly) */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
          {filteredProjects.map((project, idx) => {
            const targetUrl = project.liveUrl || project.repoUrl || t.profile.githubUrl;
            const isWeb = Boolean(project.liveUrl);

            return (
              <Reveal key={project.id} delayMs={Math.min(idx * 65, 280)}>
                <a
                  href={targetUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col gap-5"
                >
                  {/* Card Visual Frame (Matching Figma 1:175 Border & Image showcase) */}
                  <div className="relative h-[300px] w-full overflow-hidden rounded-[30px] border border-white/10 bg-[#0f0f14] transition-all duration-500 group-hover:-translate-y-1.5 group-hover:border-[#c6ff3d]/60 group-hover:shadow-[0_24px_64px_rgba(198,255,61,0.1)] sm:h-[400px]">
                    {/* Project Screenshot / Visual */}
                    <img
                      src={project.image}
                      alt={project.title}
                      className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />

                    {/* Subtle Cosmic Gradient Scrim */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0b]/85 via-[#0a0a0b]/15 to-transparent" />

                    {/* Index Pill (01, 02...) */}
                    <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-[#0a0a0b]/70 px-4 py-1.5 font-mono-tech text-[11px] uppercase tracking-[1.1px] text-[#f5f3ee] backdrop-blur-md">
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    {/* Destination Pill (Website vs GitHub) */}
                    <span className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0a0a0b]/70 px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[1px] text-[#c6ff3d] backdrop-blur-md">
                      <ExternalLink className="size-3" />
                      <span>
                        {isWeb
                          ? lang === 'en'
                            ? 'Live Site'
                            : 'Mở Web'
                          : 'GitHub'}
                      </span>
                    </span>

                    {/* Center Hover Lime Circle CTA (Matching Figma Aurora Studio hover orb) */}
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="inline-flex size-20 items-center justify-center gap-1 rounded-full bg-[#c6ff3d] font-display text-[13px] font-bold text-[#0a0a0b] shadow-[0_0_40px_rgba(198,255,61,0.55)]">
                        {lang === 'en' ? 'Open' : 'Xem'} ↗
                      </span>
                    </div>
                  </div>

                  {/* Card Footer Metadata */}
                  <div className="flex items-start justify-between gap-4 px-1">
                    <div className="flex flex-col gap-2.5">
                      <h3 className="font-display text-[24px] font-bold leading-tight tracking-[-0.6px] text-[#f5f3ee] transition-colors group-hover:text-[#c6ff3d] sm:text-[28px]">
                        {project.title}
                      </h3>
                      <p className="line-clamp-2 max-w-[490px] text-[14px] font-light leading-relaxed text-[#f5f3ee]/65">
                        {project.summary}
                      </p>
                      <div className="mt-1 flex flex-wrap gap-2">
                        {project.tech.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/15 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[1px] text-[#f5f3ee]/70"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3 pt-1">
                      <span className="hidden font-mono-tech text-[12px] text-[#f5f3ee]/50 sm:inline">
                        {project.period}
                      </span>
                      <span className="flex size-11 items-center justify-center rounded-full border border-white/20 text-[#f5f3ee] transition-all duration-300 group-hover:rotate-45 group-hover:border-[#c6ff3d] group-hover:bg-[#c6ff3d] group-hover:text-[#0a0a0b]">
                        <ArrowUpRight className="size-4" />
                      </span>
                    </div>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ================================================================
          4. ABOUT / INTRODUCTION SECTION (Matching Figma 1:577)
         ================================================================ */}
      <section className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-14 px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Narrative */}
          <Reveal className="flex flex-col items-start gap-7 lg:col-span-7">
            <span className="font-mono-tech text-[12px] uppercase tracking-[3px] text-[#f5f3ee]/60">
              {lang === 'en' ? '( About Me )' : '( Giới thiệu )'}
            </span>

            <h2 className="font-bricolage text-[40px] font-bold leading-[1.02] tracking-[-0.04em] text-[#f5f3ee] sm:text-[64px]">
              {lang === 'en' ? (
                <>
                  I&apos;m {t.profile.name},{' '}
                  <span className="block">Full-Stack Developer</span>
                  <span className="font-editorial block font-normal italic text-[#c6ff3d]">
                    building for impact.
                  </span>
                </>
              ) : (
                <>
                  Mình là Trần Hồng Minh,{' '}
                  <span className="block">Full-Stack Developer</span>
                  <span className="font-editorial block font-normal italic text-[#c6ff3d]">
                    tại Đà Nẵng.
                  </span>
                </>
              )}
            </h2>

            <div className="max-w-[580px] space-y-3 text-[16px] font-light leading-[1.7] text-[#f5f3ee]/70 sm:text-[17px]">
              {t.about.bioParagraphs.slice(0, 2).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {aboutTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono-tech text-[11px] uppercase tracking-[1.1px] text-[#f5f3ee]/80"
                >
                  {tag}
                </span>
              ))}
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#c6ff3d]/45 bg-[#c6ff3d]/10 px-4 py-2 font-mono-tech text-[11px] uppercase tracking-[1.1px] text-[#c6ff3d] transition-colors hover:bg-[#c6ff3d] hover:text-[#0a0a0b]"
              >
                <span>{lang === 'en' ? 'Read full bio ↗' : 'Xem chi tiết ↗'}</span>
              </Link>
            </div>
          </Reveal>

          {/* Right Portrait Showcase (Minh's real headshot /profile-minh.png) */}
          <Reveal delayMs={120} className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative aspect-square w-full max-w-[480px] overflow-hidden rounded-[32px] border border-white/10 bg-[#120e1e] shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
              <img
                src="/profile-minh.png"
                alt={t.profile.name}
                className="size-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a0a0b]/25 via-transparent to-[#0a0a0b]/90" />

              {/* Bottom Overlay Metadata */}
              <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[1px] text-[#f5f3ee]/65">
                    {t.profile.major}
                  </p>
                  <p className="mt-1 font-bricolage text-[28px] font-bold leading-tight text-[#f5f3ee] sm:text-[32px]">
                    {t.profile.name}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom Tools Strip matching 1:634 */}
        <div className="flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-10 lg:flex-row lg:items-center">
          <span className="font-mono-tech text-[12px] uppercase tracking-[3px] text-[#f5f3ee]/60">
            {lang === 'en' ? '( Core Stack )' : '( Công cụ )'}
          </span>

          <div className="flex flex-wrap gap-3">
            {toolChips.map((chip) => (
              <div
                key={chip.name}
                className="inline-flex items-center gap-3 rounded-[20px] border border-white/10 bg-white/[0.04] px-6 py-3.5 transition-colors hover:border-[#c6ff3d]/45"
              >
                <span className={`text-[14px] ${chip.dot}`}>✦</span>
                <span className="font-bricolage text-[16px] font-medium text-[#f5f3ee] sm:text-[18px]">
                  {chip.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          5. CAPABILITIES / SERVICES SECTION (Matching Figma 1:668)
         ================================================================ */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="flex flex-col gap-4">
              <span className="font-mono-tech text-[12px] uppercase tracking-[3px] text-[#f5f3ee]/60">
                {lang === 'en' ? '( Capabilities )' : '( Chuyên môn )'}
              </span>
              <h2 className="font-bricolage text-[40px] font-bold leading-none tracking-[-0.04em] text-[#f5f3ee] sm:text-[66px]">
                {lang === 'en' ? (
                  <>
                    What I can{' '}
                    <span className="font-editorial font-normal italic text-[#8b5cf6]">
                      deliver
                    </span>{' '}
                    for teams
                  </>
                ) : (
                  <>
                    Mình có thể{' '}
                    <span className="font-editorial font-normal italic text-[#8b5cf6]">
                      giúp gì
                    </span>{' '}
                    cho bạn
                  </>
                )}
              </h2>
            </div>

            <p className="max-w-[400px] text-[15px] font-light leading-[1.65] text-[#f5f3ee]/60">
              {lang === 'en'
                ? 'Four engineering pillars I bring to full-stack product teams — from UI architecture to reliable deployment.'
                : 'Bốn mảng kỹ thuật cốt lõi mình đảm nhiệm trong các sản phẩm web, phần mềm và hệ thống dữ liệu.'}
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col gap-4">
          {capabilities.map((cap, idx) => {
            const isHighlighted = activeServiceIdx === idx;
            return (
              <Reveal key={cap.num} delayMs={idx * 65}>
                <Link
                  to={cap.to}
                  onMouseEnter={() => setActiveServiceIdx(idx)}
                  className={`group flex flex-col justify-between gap-6 rounded-[24px] border p-6 transition-all duration-300 sm:px-10 sm:py-8 lg:flex-row lg:items-center ${
                    isHighlighted
                      ? 'border-[#c6ff3d]/45 bg-[#c6ff3d]/[0.06] shadow-[0_0_40px_rgba(198,255,61,0.06)]'
                      : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                  }`}
                >
                  <span
                    className={`w-16 font-mono-tech text-[14px] tracking-[2px] ${
                      isHighlighted ? 'text-[#c6ff3d]' : 'text-[#f5f3ee]/50'
                    }`}
                  >
                    {cap.num}
                  </span>

                  <div className="min-w-[260px] lg:w-[360px]">
                    <h3 className="font-bricolage text-[28px] font-bold leading-tight tracking-[-0.02em] text-[#f5f3ee] sm:text-[40px]">
                      {cap.title}{' '}
                      {cap.italic && (
                        <span className="font-editorial font-normal italic text-[#c6ff3d]">
                          {cap.italic}
                        </span>
                      )}
                    </h3>
                  </div>

                  <p className="flex-1 text-[15px] font-light leading-[1.6] text-[#f5f3ee]/65 lg:max-w-[380px]">
                    {cap.desc}
                  </p>

                  <div className="flex items-center justify-between gap-4 lg:justify-end">
                    <div className="flex gap-2">
                      {cap.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-full border px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[1px] ${
                            isHighlighted
                              ? 'border-[#c6ff3d]/45 text-[#c6ff3d]'
                              : 'border-white/15 text-[#f5f3ee]/70'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span
                      className={`flex size-12 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isHighlighted
                          ? 'border-[#c6ff3d] bg-[#c6ff3d] text-[#0a0a0b] rotate-[-45deg]'
                          : 'border-white/20 text-[#f5f3ee] group-hover:border-[#c6ff3d] group-hover:text-[#c6ff3d]'
                      }`}
                    >
                      →
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ================================================================
          6. PROCESS / WORKFLOW SECTION (Matching Figma 1:743)
         ================================================================ */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-16 px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <Reveal>
          <div className="flex flex-col items-center gap-5 text-center">
            <span className="font-mono-tech text-[12px] uppercase tracking-[3px] text-[#f5f3ee]/60">
              {lang === 'en' ? '( Workflow )' : '( Quy trình )'}
            </span>

            <h2 className="flex flex-wrap items-center justify-center gap-3 font-bricolage text-[40px] font-bold leading-none tracking-[-0.04em] text-[#f5f3ee] sm:gap-5 sm:text-[68px]">
              <span>{lang === 'en' ? 'From concept' : 'Từ ý tưởng'}</span>
              <span
                className="relative inline-flex h-[48px] w-[112px] shrink-0 overflow-hidden rounded-full border border-white/20 sm:h-[68px] sm:w-[148px]"
                style={{
                  backgroundImage:
                    'linear-gradient(40deg, #8b5cf6 0%, #c6ff3d 100%)',
                }}
              >
                <img
                  src="/figma-v2/ribbon-pill.png"
                  alt=""
                  className="size-full object-cover opacity-80"
                />
              </span>
              <span className="font-editorial text-[48px] font-normal italic text-[#c6ff3d] sm:text-[86px]">
                {lang === 'en' ? 'to production' : 'đến thực tế'}
              </span>
            </h2>

            <p className="max-w-[540px] text-[15px] font-light leading-[1.65] text-[#f5f3ee]/60 sm:text-[16px]">
              {lang === 'en'
                ? 'Four clear engineering stages from planning and UI prototyping to automated CI/CD deployment.'
                : 'Bốn bước phát triển rõ ràng, kỷ luật — đảm bảo mỗi tính năng đều sạch sẽ, dễ bảo trì và sẵn sàng vận hành.'}
            </p>
          </div>
        </Reveal>

        <div className="relative">
          {/* Gradient Line Behind Timeline Dots */}
          <div className="pointer-events-none absolute inset-x-6 top-[11px] hidden h-[2px] bg-gradient-to-r from-[#c6ff3d] to-[#8b5cf6] opacity-60 lg:block" />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, idx) => (
              <Reveal key={step.num} delayMs={idx * 75} className="flex flex-col gap-7">
                <div className="hidden items-center lg:flex">
                  <span
                    className={`relative z-10 size-6 rounded-full border-[5px] border-[#0a0a0b] ${step.dotColor}`}
                  />
                </div>

                <div className="flex h-full flex-col gap-5 rounded-[24px] border border-white/10 bg-white/[0.03] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#c6ff3d]/40">
                  <span
                    className={`font-bricolage text-[80px] font-bold leading-none tracking-[-3px] sm:text-[96px] ${step.color}`}
                  >
                    {step.num}
                  </span>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[1.1px] text-[#f5f3ee]/50">
                    {step.phase}
                  </span>
                  <h3 className="font-bricolage text-[28px] font-bold leading-tight text-[#f5f3ee]">
                    {step.title}
                  </h3>
                  <p className="text-[15px] font-light leading-[1.65] text-[#f5f3ee]/65">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          7. CREDENTIALS & EDUCATION BENTO (Matching Figma 1:808 Layout with Real Facts)
         ================================================================ */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 px-5 pb-24 pt-16 sm:px-8 lg:px-12 lg:pb-32">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="flex flex-col gap-4">
              <span className="font-mono-tech text-[12px] uppercase tracking-[3px] text-[#f5f3ee]/60">
                {lang === 'en'
                  ? '( Education & Credentials )'
                  : '( Học vấn & Chứng chỉ )'}
              </span>
              <h2 className="font-bricolage text-[40px] font-bold leading-none tracking-[-0.04em] text-[#f5f3ee] sm:text-[68px]">
                {lang === 'en' ? (
                  <>
                    Academic{' '}
                    <span className="font-editorial font-normal italic text-[#c6ff3d]">
                      foundations
                    </span>
                  </>
                ) : (
                  <>
                    Nền tảng{' '}
                    <span className="font-editorial font-normal italic text-[#c6ff3d]">
                      chuyên môn
                    </span>
                  </>
                )}
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                <img
                  src="/profile-minh.png"
                  alt={t.profile.name}
                  className="size-11 rounded-full border-2 border-[#0a0a0b] object-cover object-top"
                />
                <img
                  src="/typing-hands.jpg"
                  alt="Engineering Setup"
                  className="size-11 rounded-full border-2 border-[#0a0a0b] object-cover"
                />
                <div className="flex size-11 items-center justify-center rounded-full border-2 border-[#0a0a0b] bg-gradient-to-br from-[#c6ff3d] to-[#8b5cf6] text-[#0a0a0b]">
                  <GraduationCap className="size-5" />
                </div>
              </div>
              <div>
                <p className="font-bricolage text-[18px] font-bold text-[#f5f3ee]">
                  {lang === 'en' ? 'DTU · Coursera · AI' : 'ĐH Duy Tân · Google AI'}
                </p>
                <p className="font-mono-tech text-[10px] uppercase tracking-[1px] text-[#f5f3ee]/55">
                  ✦ {lang === 'en' ? 'Verified Track Record' : 'Hồ sơ năng lực xác thực'}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Asymmetric 7 + 5 Grid matching Figma 1:833 */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Featured Lime Card */}
          <Reveal className="lg:col-span-7">
            <div className="relative flex h-full min-h-[440px] flex-col justify-between overflow-hidden rounded-[24px] border border-[#c6ff3d]/40 bg-white/[0.04] p-8 sm:p-12">
              <div className="pointer-events-none absolute -right-20 -top-20 size-[320px] rounded-full bg-[#c6ff3d]/15 blur-[100px]" />

              <div className="relative flex flex-col gap-4">
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#c6ff3d]/40 bg-[#c6ff3d]/10 px-3.5 py-1 font-mono-tech text-[11px] uppercase tracking-[1.1px] text-[#c6ff3d]">
                  <Award className="size-3.5" />
                  <span>{googleCert?.issuer || 'Google Career Certificates'}</span>
                </span>

                <p className="font-editorial text-[32px] italic leading-[1.25] text-[#f5f3ee] sm:text-[42px]">
                  “
                  {lang === 'en'
                    ? 'Combining Management Information Systems at Duy Tan University with practical Google AI & Full-Stack engineering across 9+ real web & desktop products.'
                    : 'Kết hợp nền tảng Hệ thống Thông tin Quản lý tại Đại học Duy Tân cùng chứng chỉ Google AI Essentials để xây dựng hơn 9 sản phẩm web & phần mềm thực tế.'}
                  ”
                </p>
              </div>

              <div className="relative mt-8 flex flex-wrap items-center justify-between gap-4 pt-6">
                <div className="flex items-center gap-4">
                  <div
                    className="rounded-full p-[2px]"
                    style={{
                      backgroundImage:
                        'linear-gradient(135deg, #c6ff3d 0%, #8b5cf6 100%)',
                    }}
                  >
                    <img
                      src="/profile-minh.png"
                      alt={t.profile.name}
                      className="size-14 rounded-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="font-bricolage text-[18px] font-bold text-[#f5f3ee]">
                      {googleCert?.title || 'Google AI Essentials'}
                    </p>
                    <p className="font-mono-tech text-[11px] uppercase tracking-[1px] text-[#f5f3ee]/55">
                      {googleCert?.date || 'Coursera Verified'}
                    </p>
                  </div>
                </div>

                {googleCert?.credentialUrl && (
                  <a
                    href={googleCert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#c6ff3d]/45 bg-[#c6ff3d]/15 px-4 py-2 font-mono-tech text-[11px] uppercase tracking-[1.1px] text-[#c6ff3d] transition-colors hover:bg-[#c6ff3d] hover:text-[#0a0a0b]"
                  >
                    <span>
                      {lang === 'en' ? '✦ Verify Certificate ↗' : '✦ Xem chứng chỉ ↗'}
                    </span>
                  </a>
                )}
              </div>
            </div>
          </Reveal>

          {/* Right Stacked Cards */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Top Right Card: Duy Tan University */}
            <Reveal delayMs={90}>
              <div className="flex flex-col justify-between gap-6 rounded-[24px] border border-white/10 bg-white/[0.03] p-8 transition-colors hover:border-white/25">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-editorial text-[36px] leading-none text-[#8b5cf6]">
                      “
                    </span>
                    <span className="font-mono-tech text-[11px] uppercase tracking-[1px] text-[#f5f3ee]/50">
                      {t.profile.gradPeriod}
                    </span>
                  </div>
                  <p className="font-editorial text-[24px] italic leading-[1.35] text-[#f5f3ee]">
                    {t.profile.major}
                  </p>
                  <p className="text-[14px] font-light leading-relaxed text-[#f5f3ee]/65">
                    {t.about.coursework.slice(0, 4).join(' · ')}
                  </p>
                </div>

                <div className="flex items-center gap-3.5">
                  <div
                    className="flex size-12 shrink-0 items-center justify-center rounded-full font-bricolage text-[15px] font-bold text-[#0a0a0b]"
                    style={{
                      backgroundImage:
                        'linear-gradient(135deg, #8b5cf6 0%, #c6ff3d 100%)',
                    }}
                  >
                    DTU
                  </div>
                  <div>
                    <p className="font-bricolage text-[16px] font-semibold text-[#f5f3ee]">
                      {t.profile.university}
                    </p>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[1px] text-[#f5f3ee]/55">
                      {t.profile.location}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Bottom Right Card: SmartRec AI & Engineering Setup */}
            <Reveal delayMs={150}>
              <div className="flex flex-col justify-between gap-6 rounded-[24px] border border-white/10 bg-white/[0.03] p-8 transition-colors hover:border-white/25">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-editorial text-[36px] leading-none text-[#c6ff3d]">
                      “
                    </span>
                    <Layers className="size-4 text-[#c6ff3d]" />
                  </div>
                  <p className="font-editorial text-[24px] italic leading-[1.35] text-[#f5f3ee]">
                    {t.skillsPage.activities[0]?.title || 'SmartRec AI & IT Club'}
                  </p>
                  <p className="text-[14px] font-light leading-relaxed text-[#f5f3ee]/65">
                    {t.skillsPage.activities[0]?.description}
                  </p>
                </div>

                <div className="flex items-center gap-3.5">
                  <img
                    src="/typing-hands.jpg"
                    alt="Developer Keyboard"
                    className="size-12 shrink-0 rounded-full border border-white/20 object-cover"
                  />
                  <div>
                    <p className="font-bricolage text-[16px] font-semibold text-[#f5f3ee]">
                      {t.skillsPage.activities[0]?.role || 'Full-Stack Developer'}
                    </p>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[1px] text-[#f5f3ee]/55">
                      {t.skillsPage.activities[0]?.period || 'Da Nang'}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
