import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useCv } from '../context/CvContext';
import { AnimatedStat, Reveal } from '../components/Reveal';
import { getGmailComposeUrl } from '../utils/email';

export function AboutPage() {
  const { lang, t } = useLanguage();
  const { openCv } = useCv();
  const [timelineFilter, setTimelineFilter] = useState<'all' | 'projects' | 'academic'>('all');

  const gmailUrl = getGmailComposeUrl(t.profile.email, lang);
  const cert = t.skillsPage.certificates[0];

  const keyFacts =
    lang === 'en'
      ? [
          { label: 'Role Focus', value: 'Full-Stack Developer', icon: Briefcase },
          { label: 'Education', value: "DTU · MIS ('23–'27)", icon: GraduationCap },
          { label: 'Location', value: 'Da Nang, Vietnam', icon: MapPin },
          { label: 'Core Languages', value: 'TypeScript · Ruby · C#', icon: Code2 },
        ]
      : [
          { label: 'Định hướng', value: 'Lập trình viên Full-Stack', icon: Briefcase },
          { label: 'Học vấn', value: "ĐH Duy Tân · MIS ('23–'27)", icon: GraduationCap },
          { label: 'Địa điểm', value: 'Đà Nẵng, Việt Nam', icon: MapPin },
          { label: 'Ngôn ngữ chính', value: 'TypeScript · Ruby · C#', icon: Code2 },
        ];

  const recruiterHighlights =
    lang === 'en'
      ? [
          {
            title: 'End-to-End Ownership',
            desc: 'Able to take a product from Figma design and relational/Firestore schema design through React/TypeScript frontend, backend APIs, and automated Firebase/Netlify CI/CD.',
            icon: Layers,
          },
          {
            title: 'Security & Clean Architecture',
            desc: 'Implemented strict RBAC, 5-attempt login lockout flows, password hashing, and role-based approval pipelines across real portals like EduTrack & Elearning.',
            icon: ShieldCheck,
          },
          {
            title: 'Applied AI Integration',
            desc: 'Hands-on experience pairing OpenCV attendance tracking, Speech-to-Text pipelines (SmartRec AI), and Google AI Essentials workflows into usable interfaces.',
            icon: Sparkles,
          },
          {
            title: 'Team-Ready Workflow',
            desc: 'Daily Git/GitHub workflow, GitHub Actions CI/CD, API validation with Postman, and clear bilingual English/Vietnamese documentation.',
            icon: Cpu,
          },
        ]
      : [
          {
            title: 'Làm chủ toàn bộ quy trình',
            desc: 'Có khả năng tự triển khai sản phẩm từ giao diện Figma, thiết kế CSDL SQL/Firestore, lập trình React/TypeScript, API backend đến CI/CD lên Firebase/Netlify.',
            icon: Layers,
          },
          {
            title: 'Tư duy Bảo mật & Hệ thống',
            desc: 'Đã triển khai phân quyền RBAC nhiều vai trò, khóa tài khoản sau 5 lần sai mật khẩu, mã hóa mật khẩu và luồng duyệt dữ liệu trên EduTrack & Elearning.',
            icon: ShieldCheck,
          },
          {
            title: 'Ứng dụng AI thực tế',
            desc: 'Kinh nghiệm tích hợp Python OpenCV điểm danh tự động, nghiên cứu Speech-to-Text (SmartRec AI) và tối ưu quy trình phát triển với Google AI.',
            icon: Sparkles,
          },
          {
            title: 'Tác phong làm việc chuẩn đội ngũ',
            desc: 'Sử dụng thành thạo Git/GitHub, GitHub Actions CI/CD, kiểm thử API với Postman và viết tài liệu song ngữ Anh/Việt rõ ràng.',
            icon: Cpu,
          },
        ];

  const filteredTimeline = t.about.timeline.filter((item) => {
    if (timelineFilter === 'all') return true;
    const isProject =
      item.type.toLowerCase().includes('project') ||
      item.type.toLowerCase().includes('dự án') ||
      item.type.toLowerCase().includes('ai') ||
      item.type.toLowerCase().includes('web') ||
      item.type.toLowerCase().includes('desktop');
    return timelineFilter === 'projects' ? isProject : !isProject;
  });

  return (
    <div className="flex w-full flex-col">
      {/* ================================================================
          1. RECRUITER-FIRST HERO & KEY FACTS
         ================================================================ */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 px-5 pb-16 pt-12 sm:px-8 lg:px-12 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <span className="animate-hero-title font-mono-tech text-[12px] uppercase tracking-[3px] text-[#f5f3ee]/60">
              {lang === 'en'
                ? `( ${t.about.tagline} · PORTFOLIO DOSSIER )`
                : `( ${t.about.tagline} · HỒ SƠ NĂNG LỰC )`}
            </span>

            <h1 className="animate-hero-title font-display text-[42px] font-bold leading-[0.98] tracking-[-0.04em] text-[#f5f3ee] sm:text-[62px] xl:text-[76px]">
              {lang === 'en' ? (
                <>
                  Turning ideas into{' '}
                  <span className="font-editorial gradient-lime-violet pr-2 italic font-normal">
                    production
                  </span>{' '}
                  full-stack software
                </>
              ) : (
                <>
                  Biến ý tưởng thành{' '}
                  <span className="font-editorial gradient-lime-violet pr-2 italic font-normal">
                    phần mềm thực tế
                  </span>{' '}
                  bền vững
                </>
              )}
            </h1>

            <p className="animate-hero-subtitle max-w-[600px] text-[16px] font-light leading-[1.72] text-[#f5f3ee]/70 sm:text-[18px]">
              {t.about.subtitle}
            </p>

            {/* Quick Recruiter Snapshot Cards */}
            <div className="grid w-full grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
              {keyFacts.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div
                    key={fact.label}
                    className="flex items-center gap-3.5 rounded-[18px] border border-white/10 bg-white/[0.03] px-4 py-3"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#c6ff3d]/12 text-[#c6ff3d]">
                      <Icon className="size-4" />
                    </span>
                    <div>
                      <p className="font-mono-tech text-[10px] uppercase tracking-[1px] text-[#f5f3ee]/50">
                        {fact.label}
                      </p>
                      <p className="text-[14px] font-semibold text-[#f5f3ee]">
                        {fact.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="animate-hero-cta flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={openCv}
                className="btn-shimmer inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#c6ff3d] py-2 pl-6 pr-2 text-[15px] font-semibold text-[#0a0a0b] shadow-[0_0_32px_rgba(198,255,61,0.28)] transition-transform hover:scale-[1.02]"
              >
                <span>{lang === 'en' ? 'View Full CV' : 'Xem CV đầy đủ'}</span>
                <span className="flex size-9 items-center justify-center rounded-full bg-[#0a0a0b] text-[#f5f3ee]">
                  <FileText className="size-4" />
                </span>
              </button>

              <a
                href={gmailUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-[15px] font-medium text-[#f5f3ee] transition-colors hover:border-[#c6ff3d]/60 hover:text-[#c6ff3d]"
              >
                <Mail className="size-4" />
                <span>{lang === 'en' ? 'Contact via Gmail' : 'Liên hệ qua Gmail'}</span>
              </a>

              <a
                href={t.profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-[14px] text-[#f5f3ee]/85 transition-colors hover:border-[#c6ff3d]/60 hover:text-[#c6ff3d]"
              >
                <Github className="size-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="animate-hero-visual flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative aspect-square w-full max-w-[440px] overflow-hidden rounded-[36px] border border-white/15 bg-[#121218] shadow-2xl">
              <img
                src="/profile-minh.png"
                alt={t.profile.name}
                className="size-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-transparent to-transparent" />
              <div className="absolute inset-x-6 bottom-6 flex items-end justify-between">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[1px] text-[#c6ff3d]">
                    {t.profile.role}
                  </p>
                  <p className="font-bricolage text-[24px] font-bold text-[#f5f3ee]">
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

        {/* Verified Metrics Strip */}
        <div className="grid grid-cols-2 gap-6 rounded-[28px] border border-white/10 bg-white/[0.03] p-6 sm:p-8 lg:grid-cols-4">
          {t.home.stats.map((st, i) => (
            <div
              key={st.label}
              className={`flex flex-col gap-1.5 ${
                i > 0 ? 'lg:border-l lg:border-white/10 lg:pl-6' : ''
              }`}
            >
              <div className="font-display text-[36px] font-bold leading-none text-[#c6ff3d] sm:text-[44px]">
                <AnimatedStat value={st.value} />
              </div>
              <p className="font-bricolage text-[15px] font-semibold text-[#f5f3ee]">
                {st.label}
              </p>
              <p className="text-[12px] font-light text-[#f5f3ee]/55">
                {st.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================
          2. FULL STORY, SUIT PORTRAIT & RECRUITER VALUE PROPS
         ================================================================ */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-14 border-t border-white/10 px-5 py-20 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Sticky Full-Torso Portrait */}
          <Reveal className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="mx-auto aspect-[3/4] w-full max-w-[460px] overflow-hidden rounded-[32px] border border-white/15 bg-[#0f0f14] shadow-2xl">
              <img
                src="/hero-minh.jpg"
                alt={t.profile.name}
                className="size-full object-cover object-[center_42%]"
              />
            </div>
          </Reveal>

          {/* Right Narrative + Education + Value Grid */}
          <Reveal delayMs={100} className="flex flex-col gap-8 lg:col-span-7">
            <div>
              <span className="font-mono-tech text-[12px] uppercase tracking-[3px] text-[#f5f3ee]/60">
                {t.about.educationTagline}
              </span>
              <h2 className="mt-3 font-bricolage text-[34px] font-bold leading-tight text-[#f5f3ee] sm:text-[48px]">
                {t.about.bioTitle}
              </h2>
            </div>

            <div className="space-y-4 text-[16px] font-light leading-[1.75] text-[#f5f3ee]/75">
              {t.about.bioParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {/* 4 Key Value-Adds for Engineering Teams */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {recruiterHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex flex-col gap-2.5 rounded-[22px] border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-[#c6ff3d]/40"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-8 items-center justify-center rounded-lg bg-[#8b5cf6]/20 text-[#c6ff3d]">
                        <Icon className="size-4" />
                      </span>
                      <h3 className="font-bricolage text-[17px] font-bold text-[#f5f3ee]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-[13px] font-light leading-relaxed text-[#f5f3ee]/65">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Education Card */}
            <div className="rounded-[24px] border border-[#c6ff3d]/35 bg-[#c6ff3d]/[0.04] p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <GraduationCap className="size-6 text-[#c6ff3d]" />
                  <div>
                    <p className="font-bricolage text-[20px] font-bold text-[#f5f3ee]">
                      {t.profile.university}
                    </p>
                    <p className="text-[14px] text-[#f5f3ee]/75">
                      {t.profile.major}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-[#c6ff3d]/40 bg-[#c6ff3d]/10 px-3.5 py-1 font-mono-tech text-[11px] uppercase tracking-[1px] text-[#c6ff3d]">
                  {t.profile.gradPeriod}
                </span>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="mb-2.5 font-mono-tech text-[10px] uppercase tracking-[1.2px] text-[#f5f3ee]/55">
                  {t.about.courseworkLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {t.about.coursework.map((cw) => (
                    <span
                      key={cw}
                      className="rounded-full border border-white/15 bg-[#0a0a0b]/70 px-3.5 py-1 font-mono-tech text-[11px] text-[#f5f3ee]/85"
                    >
                      {cw}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          3. FULL TECHNICAL CAPABILITY MATRIX
         ================================================================ */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 border-t border-white/10 px-5 py-20 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-tech text-[12px] uppercase tracking-[3px] text-[#f5f3ee]/60">
              {t.skillsPage.stackTagline}
            </span>
            <h2 className="mt-3 font-bricolage text-[36px] font-bold leading-tight text-[#f5f3ee] sm:text-[52px]">
              {t.skillsPage.stackTitle}
            </h2>
          </div>
          <p className="max-w-[460px] text-[15px] font-light text-[#f5f3ee]/60">
            {t.skillsPage.stackSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {t.skillsPage.skillGroups.map((group, idx) => (
            <Reveal key={group.id} delayMs={idx * 65}>
              <div className="flex h-full flex-col justify-between gap-5 rounded-[24px] border border-white/10 bg-white/[0.03] p-7 transition-colors hover:border-[#c6ff3d]/40">
                <div>
                  <span className="font-mono-tech text-[12px] text-[#c6ff3d]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-bricolage text-[24px] font-bold text-[#f5f3ee]">
                    {group.name}
                  </h3>
                  <p className="mt-1.5 text-[14px] font-light text-[#f5f3ee]/65">
                    {group.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0a0a0b]/75 px-3.5 py-2.5"
                    >
                      <span className="size-1.5 shrink-0 rounded-full bg-[#c6ff3d]" />
                      <span className="text-[13px] font-medium text-[#f5f3ee]">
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

      {/* ================================================================
          4. FILTERABLE CHRONOLOGICAL MILESTONES & EXPERIENCE TIMELINE
         ================================================================ */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 border-t border-white/10 px-5 py-20 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-tech text-[12px] uppercase tracking-[3px] text-[#f5f3ee]/60">
              {t.about.timelineTagline}
            </span>
            <h2 className="mt-3 font-bricolage text-[36px] font-bold leading-tight text-[#f5f3ee] sm:text-[52px]">
              {t.about.timelineTitle}
            </h2>
            <p className="mt-2 max-w-[560px] text-[15px] font-light text-[#f5f3ee]/60">
              {t.about.timelineSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all' as const, label: lang === 'en' ? 'All Milestones' : 'Tất cả cột mốc' },
              { id: 'projects' as const, label: lang === 'en' ? 'Projects & AI' : 'Dự án & AI' },
              { id: 'academic' as const, label: lang === 'en' ? 'Education & Certs' : 'Học vấn & Chứng chỉ' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTimelineFilter(tab.id)}
                className={`cursor-pointer rounded-full border px-4 py-2 font-mono-tech text-[11px] uppercase tracking-[1px] transition-all ${
                  timelineFilter === tab.id
                    ? 'border-[#c6ff3d] bg-[#c6ff3d] font-semibold text-[#0a0a0b]'
                    : 'border-white/15 bg-white/[0.03] text-[#f5f3ee]/70 hover:border-white/35'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredTimeline.map((entry, idx) => (
            <Reveal key={`${entry.title}-${entry.period}`} delayMs={Math.min(idx * 55, 250)}>
              <div className="flex h-full flex-col justify-between gap-5 rounded-[24px] border border-white/10 bg-white/[0.03] p-7 transition-colors hover:border-[#c6ff3d]/40">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono-tech text-[11px] uppercase tracking-[1px]">
                    <span className="text-[#c6ff3d]">{entry.period}</span>
                    <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-[10px] text-[#f5f3ee]/60">
                      {entry.type}
                    </span>
                  </div>
                  <h3 className="mt-4 font-bricolage text-[22px] font-bold leading-snug text-[#f5f3ee]">
                    {entry.title}
                  </h3>
                  <p className="mt-1 font-mono-tech text-[12px] text-[#8b5cf6]">
                    {entry.organization}
                  </p>
                  <p className="mt-3 text-[14px] font-light leading-relaxed text-[#f5f3ee]/65">
                    {entry.description}
                  </p>
                </div>

                <ul className="space-y-2 border-t border-white/10 pt-4 text-[13px] text-[#f5f3ee]/75">
                  {entry.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#c6ff3d]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================================================================
          5. VERIFIED CREDENTIALS & SCIENTIFIC RESEARCH
         ================================================================ */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 border-t border-white/10 px-5 py-20 sm:px-8 lg:px-12">
        {cert && (
          <Reveal>
            <div className="relative overflow-hidden rounded-[28px] border border-[#c6ff3d]/40 bg-white/[0.04] p-8 sm:p-10">
              <div className="pointer-events-none absolute -right-24 -top-24 size-[300px] rounded-full bg-[#c6ff3d]/15 blur-[110px]" />
              <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-[780px] space-y-4">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#c6ff3d]/40 bg-[#c6ff3d]/10 px-4 py-1.5 font-mono-tech text-[11px] uppercase tracking-[1px] text-[#c6ff3d]">
                    <Award className="size-3.5" />
                    <span>
                      {cert.issuer} · {cert.date}
                    </span>
                  </span>
                  <h2 className="font-bricolage text-[30px] font-bold text-[#f5f3ee] sm:text-[38px]">
                    {cert.title}
                  </h2>
                  <p className="text-[15px] font-light leading-relaxed text-[#f5f3ee]/70">
                    {cert.summary}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {cert.courses.map((course) => (
                      <span
                        key={course}
                        className="rounded-full border border-white/15 bg-[#0a0a0b]/60 px-3 py-1 font-mono-tech text-[10px] text-[#f5f3ee]/80"
                      >
                        ✓ {course}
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
            <Reveal key={act.title} delayMs={idx * 70}>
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
                      className="rounded-full border border-white/15 px-3 py-1 font-mono-tech text-[10px] text-[#f5f3ee]/80"
                    >
                      ✦ {hl}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================================================================
          6. CORE STRENGTHS, VERIFIABLE LINKS & CONVERSION STRIP
         ================================================================ */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 border-t border-white/10 px-5 py-20 sm:px-8 lg:px-12">
        <div>
          <span className="font-mono-tech text-[12px] uppercase tracking-[3px] text-[#f5f3ee]/60">
            {t.about.strengthsTagline}
          </span>
          <h2 className="mt-3 font-bricolage text-[34px] font-bold leading-tight text-[#f5f3ee] sm:text-[48px]">
            {t.about.strengthsTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.about.strengths.map((s, idx) => (
            <Reveal key={s.title} delayMs={idx * 65}>
              <div className="h-full rounded-[24px] border border-white/10 bg-white/[0.03] p-7">
                <span className="font-mono-tech text-[12px] text-[#c6ff3d]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-bricolage text-[22px] font-bold text-[#f5f3ee]">
                  {s.title}
                </h3>
                <p className="mt-2 text-[14px] font-light leading-relaxed text-[#f5f3ee]/65">
                  {s.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Direct Project Proof Quick-Bar */}
        <div className="flex flex-col justify-between gap-6 rounded-[26px] border border-white/10 bg-white/[0.03] p-7 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <p className="font-mono-tech text-[11px] uppercase tracking-[2px] text-[#c6ff3d]">
              {lang === 'en' ? 'Verify Real Production Work' : 'Kiểm chứng sản phẩm thực tế'}
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {t.projects.slice(0, 5).map((p) => {
                const href = p.liveUrl || p.repoUrl || t.profile.githubUrl;
                return (
                  <a
                    key={p.id}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0a0a0b]/70 px-3.5 py-1.5 text-[12px] font-medium text-[#f5f3ee]/85 transition-colors hover:border-[#c6ff3d] hover:text-[#c6ff3d]"
                  >
                    <span>{p.title.split('–')[0].trim()}</span>
                    <ExternalLink className="size-3" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openCv}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-[14px] font-medium text-[#f5f3ee] transition-colors hover:border-[#c6ff3d] hover:text-[#c6ff3d]"
            >
              <FileText className="size-4" />
              <span>{lang === 'en' ? 'Open CV' : 'Mở CV'}</span>
            </button>

            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#c6ff3d] px-6 py-3 text-[14px] font-semibold text-[#0a0a0b] transition-transform hover:scale-[1.02]"
            >
              <span>{lang === 'en' ? 'Explore All 9 Projects' : 'Xem cả 9 dự án'}</span>
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="mr-2 font-mono-tech text-[11px] uppercase tracking-[2px] text-[#f5f3ee]/50">
            {t.about.interestsTitle}:
          </span>
          {t.about.interests.map((interest) => (
            <span
              key={interest}
              className="rounded-full border border-white/15 px-3.5 py-1.5 font-mono-tech text-[11px] text-[#f5f3ee]/80"
            >
              ✦ {interest}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
