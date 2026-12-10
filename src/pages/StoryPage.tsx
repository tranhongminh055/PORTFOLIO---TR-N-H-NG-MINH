import { useState } from 'react';
import { ArrowUpRight, Award, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { AnimatedStat, Reveal } from '../components/Reveal';

export function StoryPage() {
  const { lang, t } = useLanguage();
  const [activeValueIdx, setActiveValueIdx] = useState<number>(1);
  const [momentFilter, setMomentFilter] = useState<'all' | 'workspace' | 'milestones'>('all');

  const traitWords =
    lang === 'en'
      ? ['CURIOSITY', 'EXPERIMENTATION', 'CREATIVITY', 'PERSISTENCE']
      : ['TÒ MÒ', 'THỬ NGHIỆM', 'SÁNG TẠO', 'KIÊN TRÌ'];

  const chapters =
    lang === 'en'
      ? [
        {
          num: '01',
          year: '2023',
          active: true,
          title: 'Starting with curiosity & MIS foundations',
          desc: 'Entered Duy Tan University majoring in Management Information Systems and joined the IT Club — learning how databases, logic, and web fundamentals connect.',
        },
        {
          num: '02',
          year: '2024 – 2025',
          active: true,
          title: 'Stepping into Full-Stack Web Engineering',
          desc: 'Shifted from static pages to real web applications like VIBIO Movie Streaming and ThaoVyStore using React, TypeScript, Node.js, MySQL, SQL Server & Firebase.',
        },
        {
          num: '03',
          year: 'Dec 2025 – Feb 2026',
          active: false,
          title: 'Expanding into Desktop Software & Applied AI',
          desc: 'Combined C#/.NET with Python OpenCV in Elearning Software and engineered White Queen Attendance & Decision Retail Studio to solve practical real-world workflows.',
        },
        {
          num: '04',
          year: '2026 – Present',
          active: false,
          title: 'Architecting scalable, secure systems',
          desc: 'Shipping EduTrack with role-based access control & CI/CD, researching SmartRec AI Speech-to-Text, and completing the 5-course Google AI Essentials specialization.',
        },
      ]
      : [
        {
          num: '01',
          year: '2023',
          active: true,
          title: 'Khởi đầu từ sự tò mò & nền tảng MIS',
          desc: 'Bắt đầu hành trình ngành Hệ thống Thông tin Quản lý tại Đại học Duy Tân và tham gia CLB CNTT — làm quen với cơ sở dữ liệu, thuật toán và phát triển web.',
        },
        {
          num: '02',
          year: '2024 – 2025',
          active: true,
          title: 'Dấn thân vào lập trình Web Full-Stack',
          desc: 'Chuyển từ các giao diện tĩnh sang phát triển ứng dụng web hoàn chỉnh như VIBIO và ThaoVyStore với React, TypeScript, Node.js, MySQL, SQL Server & Firebase.',
        },
        {
          num: '03',
          year: '12/2025 – 02/2026',
          active: false,
          title: 'Mở rộng biên giới: Phần mềm & AI ứng dụng',
          desc: 'Kết hợp C#/.NET cùng Python OpenCV cho Elearning Software, đồng thời xây dựng White Queen Attendance và Decision Retail Studio phục vụ bài toán thực tế.',
        },
        {
          num: '04',
          year: '2026 – Nay',
          active: false,
          title: 'Định hình tư duy kiến trúc hệ thống',
          desc: 'Triển khai EduTrack chuẩn phân quyền RBAC & CI/CD, nghiên cứu khoa học SmartRec AI và hoàn thành chứng chỉ Google AI Essentials trên Coursera.',
        },
      ];

  const storySkills = [
    'Full-Stack Web',
    'System Thinking',
    'React & TypeScript',
    'Ruby & Firebase',
    'C# / .NET',
    'Applied AI',
  ];

  const values =
    lang === 'en'
      ? [
        {
          num: '01',
          title: 'Curiosity without limits',
          desc: 'Everything starts with asking "Why?" and "How can this work smoother?" — exploring deeper into every technical layer.',
        },
        {
          num: '02',
          title: 'Craft slowly to build reliably',
          desc: 'Careful architecture, clean types, and security details at every stage so the final product stands up in production.',
        },
        {
          num: '03',
          title: 'Share & learn continuously',
          desc: 'Growing through university research, IT Club peer code reviews, and staying ahead with practical AI workflows.',
        },
        {
          num: '04',
          title: 'True ownership with the team',
          desc: 'Not just writing isolated code — taking responsibility for user outcomes, maintainability, and shared team success.',
        },
      ]
      : [
        {
          num: '01',
          title: 'Tò mò không ngừng',
          desc: 'Mọi thứ bắt đầu bằng câu hỏi "Tại sao?" và "Làm sao để tối ưu hơn?" — đào sâu bản chất công nghệ trong từng tính năng.',
        },
        {
          num: '02',
          title: 'Làm kỹ để chạy bền',
          desc: 'Tỉ mỉ từ cấu trúc dữ liệu, bảo mật phân quyền đến trải nghiệm giao diện để sản phẩm vận hành ổn định lâu dài.',
        },
        {
          num: '03',
          title: 'Không ngừng học hỏi & chia sẻ',
          desc: 'Rèn luyện liên tục qua nghiên cứu khoa học tại trường, sinh hoạt CLB CNTT và cập nhật công cụ AI mới nhất.',
        },
        {
          num: '04',
          title: 'Đồng hành cùng đội ngũ',
          desc: 'Chủ động trách nhiệm từ lúc nhận bài toán đến khi triển khai thành công, đặt mục tiêu chung của sản phẩm lên hàng đầu.',
        },
      ];

  const heroStats =
    lang === 'en'
      ? [
        { value: '9+', label: 'Completed Projects' },
        { value: '05', label: 'Google AI Courses' },
        { value: '04', label: 'Years MIS Journey' },
      ]
      : [
        { value: '9+', label: 'Dự án hoàn thiện' },
        { value: '05', label: 'Khóa học Google AI' },
        { value: '04', label: 'Năm hành trình MIS' },
      ];

  const googleCert = t.skillsPage.certificates[0];

  return (
    <div className="flex w-full flex-col">
      {/* ================================================================
          1. HERO SECTION (Matching Figma 8:394)
         ================================================================ */}
      <section className="relative mx-auto flex w-full max-w-[1440px] flex-col items-center overflow-hidden px-5 pb-20 pt-14 sm:px-8 lg:px-20 lg:pt-24">
        <div className="grid w-full max-w-[1280px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Hero Story Copy */}
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <span className="animate-hero-title font-mono-tech text-[12px] uppercase tracking-[1.6px] text-[#f5f3ee]/45">
              {lang === 'en' ? 'Personal Journey' : 'Giới thiệu bản thân'}
            </span>

            <h1 className="animate-hero-title font-display text-[44px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#f5f3ee] sm:text-[62px] xl:text-[72px]">
              {lang === 'en' ? (
                <>
                  My story is a journey from{' '}
                  <span className="font-editorial font-bold italic text-[#c6ff3d]">
                    curiosity
                  </span>{' '}
                  to{' '}
                  <span className="font-editorial font-bold italic text-[#c6ff3d]">
                    creation
                  </span>
                </>
              ) : (
                <>
                  Câu chuyện của mình là hành trình từ{' '}
                  <span className="font-editorial font-bold italic text-[#c6ff3d]">
                    tò mò
                  </span>{' '}
                  đến{' '}
                  <span className="font-editorial font-bold italic text-[#c6ff3d]">
                    sáng tạo
                  </span>
                </>
              )}
            </h1>

            <p className="animate-hero-subtitle max-w-[576px] pt-1 text-[17px] font-light leading-[1.65] text-[#f5f3ee]/60 sm:text-[18px]">
              {lang === 'en'
                ? 'Starting from endless curiosity about how websites and software actually work behind the screen, I have spent my years in Da Nang turning ideas into responsive full-stack products with real purpose.'
                : 'Bắt đầu từ sự tò mò với cách những trang web và phần mềm vận hành phía sau màn hình, mình đã dành những năm tháng tại Đà Nẵng để biến ý tưởng thành những sản phẩm số sống động và có giá trị thực tế.'}
            </p>

            <div className="animate-hero-cta flex flex-wrap items-center gap-4 pt-4">
              <Link
                to="/projects"
                className="btn-shimmer inline-flex items-center justify-center rounded-full border border-white/25 px-8 py-4 text-[16px] font-bold text-[#f5f3ee] transition-all hover:border-[#c6ff3d] hover:text-[#c6ff3d]"
              >
                {lang === 'en' ? 'Explore my projects' : 'Xem các dự án'}
              </Link>
            </div>

            {/* 3 Hero Metrics */}
            <div className="flex flex-wrap items-start gap-10 pt-10 sm:gap-16">
              {heroStats.map((st) => (
                <div key={st.label} className="flex flex-col gap-1">
                  <div className="font-display text-[36px] font-bold leading-none text-[#f5f3ee]">
                    <AnimatedStat value={st.value} />
                  </div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.8px] text-[#f5f3ee]/45">
                    {st.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Portrait Glass Card (Matching Figma 8:432 with Minh's real photo) */}
          <div className="animate-hero-visual relative flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-[450px]">
              <div
                className="pointer-events-none absolute -inset-4 rounded-[40px] blur-[40px]"
                style={{
                  backgroundImage:
                    'linear-gradient(50deg, rgba(147, 51, 234, 0.25) 0%, rgba(198, 255, 61, 0.14) 100%)',
                }}
              />
              <div className="relative h-[500px] w-full overflow-hidden rounded-[32px] border border-white/15 bg-white/[0.03] backdrop-blur-md sm:h-[550px]">
                <img
                  src="/hero-minh.jpg"
                  alt={t.profile.name}
                  className="size-full object-cover object-[center_42%]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0b]/85 via-transparent to-transparent" />

                {/* Bottom Frosted Caption Box matching 8:437 */}
                <div className="absolute inset-x-6 bottom-6 flex items-center justify-between rounded-[16px] border border-white/15 bg-[#0a0a0b]/60 p-5 backdrop-blur-xl">
                  <div>
                    <h3 className="font-display text-[18px] font-bold text-[#f5f3ee]">
                      {t.profile.name}
                    </h3>
                    <p className="text-[14px] text-[#f5f3ee]/60">
                      {t.profile.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          2. KINETIC TRAIT MARQUEE (Matching Figma 8:297)
         ================================================================ */}
      <section
        aria-label="Traits Marquee"
        className="w-full overflow-hidden border-y border-white/10 bg-white/[0.02] py-9"
      >
        <div className="animate-marquee items-center">
          {[0, 1, 2, 3].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {traitWords.map((word, idx) => (
                <div key={`${dup}-${idx}`} className="flex items-center">
                  <span
                    className={`whitespace-nowrap px-6 font-display text-[36px] font-extrabold uppercase tracking-[0.05em] sm:px-10 sm:text-[48px] ${idx % 2 === 0 ? 'text-[#f5f3ee]/20' : 'text-[#f5f3ee]'
                      }`}
                  >
                    {word}
                  </span>
                  <span className="select-none text-[24px] text-[#c6ff3d]">
                    ✦
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================
          3. VERTICAL CHAPTERS TIMELINE (Matching Figma 8:447)
         ================================================================ */}
      <section
        id="chapters"
        className="mx-auto flex w-full max-w-[1280px] flex-col gap-16 px-5 py-24 sm:px-8 lg:px-20 lg:py-32"
      >
        <Reveal>
          <div className="flex flex-col gap-4">
            <span className="font-mono-tech text-[12px] uppercase tracking-[1.6px] text-[#f5f3ee]/45">
              {lang === 'en' ? 'Development Journey' : 'Hành trình phát triển'}
            </span>
            <h2 className="font-display text-[40px] font-bold leading-tight text-[#f5f3ee] sm:text-[48px]">
              {lang === 'en' ? (
                <>
                  The{' '}
                  <span className="font-editorial font-bold italic text-[#c6ff3d]">
                    chapters
                  </span>{' '}
                  so far
                </>
              ) : (
                <>
                  Những{' '}
                  <span className="font-editorial font-bold italic text-[#c6ff3d]">
                    chương
                  </span>{' '}
                  đã qua
                </>
              )}
            </h2>
          </div>
        </Reveal>

        <div className="relative pl-10 sm:pl-12">
          {/* Vertical Track + Full Neon Gradient Progress Glow */}
          <div className="absolute bottom-0 left-0 top-0 w-[2px] bg-white/10">
            <div className="h-full w-[2px] bg-gradient-to-b from-[#c6ff3d] via-[#8b5cf6] to-[#c6ff3d] shadow-[0_0_16px_rgba(198,255,61,0.45)]" />
          </div>

          <div className="flex flex-col gap-16">
            {chapters.map((ch, idx) => (
              <Reveal key={ch.num} delayMs={idx * 75} className="relative">
                {/* Timeline Dot */}
                <span className="absolute -left-[47px] top-2 size-4 rounded-full border-4 border-[#0a0a0b] bg-[#c6ff3d] shadow-[0_0_12px_#c6ff3d] sm:-left-[55px]" />

                <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-4">
                    <span className="font-display text-[54px] font-extrabold leading-none text-[#f5f3ee]/20 sm:text-[64px]">
                      {ch.num}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2 md:col-span-8">
                    <span className="font-mono-tech text-[14px] font-bold text-[#c6ff3d]">
                      {ch.year}
                    </span>
                    <h3 className="font-display text-[22px] font-bold text-[#f5f3ee] sm:text-[24px]">
                      {ch.title}
                    </h3>
                    <p className="max-w-[672px] pt-1 text-[16px] font-light leading-[1.65] text-[#f5f3ee]/75">
                      {ch.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          4. STORYTELLING SPLIT (Matching Figma 8:507)
         ================================================================ */}
      <section className="w-full bg-white/[0.02] px-5 py-24 sm:px-8 lg:px-20 lg:py-32">
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-20">
          {/* Left Portrait Frame */}
          <Reveal className="lg:col-span-6">
            <div className="relative mx-auto aspect-square w-full max-w-[500px]">
              <div
                className="pointer-events-none absolute inset-12 rounded-[40px] blur-[64px]"
                style={{
                  backgroundImage:
                    'linear-gradient(135deg, rgba(168, 85, 247, 0.32) 0%, rgba(198, 255, 61, 0.22) 100%)',
                }}
              />
              <div className="relative size-full overflow-hidden rounded-[40px] border border-white/10 bg-[#0f0f14]">
                <img
                  src="/profile-minh.png"
                  alt={t.profile.name}
                  className="size-full object-cover object-center"
                />
              </div>
            </div>
          </Reveal>

          {/* Right Narrative + Pill Tags matching 8:513 */}
          <Reveal delayMs={110} className="flex flex-col gap-7 lg:col-span-6">
            <h2 className="font-display text-[36px] font-bold leading-[1.2] text-[#f5f3ee] sm:text-[48px]">
              {lang === 'en' ? (
                <>
                  I&apos;m{' '}
                  <span className="font-editorial font-bold italic text-[#c6ff3d]">
                    {t.profile.name}
                  </span>
                  , building stories through code
                </>
              ) : (
                <>
                  Mình là{' '}
                  <span className="font-editorial font-bold italic text-[#c6ff3d]">
                    {t.profile.name}
                  </span>
                  , kể chuyện bằng sản phẩm số
                </>
              )}
            </h2>

            <p className="text-[17px] font-light leading-[1.7] text-[#f5f3ee]/65 sm:text-[18px]">
              {lang === 'en'
                ? 'For me, every component, API endpoint, and database rule exists for a reason. I don’t just ship pages — I engineer dependable digital experiences where users feel clarity, speed, and trust.'
                : 'Với mình, mỗi dòng code, API hay cấu trúc dữ liệu đều mang một lý do rõ ràng. Mình không chỉ tạo ra một trang web — mình xây dựng những trải nghiệm số mượt mà, an toàn và giải quyết đúng nhu cầu người dùng.'}
            </p>

            <div className="flex flex-wrap gap-3">
              {storySkills.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/[0.05] px-5 py-2 text-[14px] font-medium text-[#f5f3ee]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          5. PULL QUOTE SECTION (Matching Figma 8:318)
         ================================================================ */}
      <section className="mx-auto flex w-full max-w-[960px] flex-col items-center gap-6 px-5 py-24 text-center sm:px-8 lg:py-32">
        <Reveal>
          <span className="font-editorial block text-[64px] leading-none text-[#c6ff3d]/55">
            “
          </span>
          <blockquote className="mt-4 font-editorial text-[32px] italic leading-[1.48] text-[#f5f3ee]/90 sm:text-[44px] lg:text-[48px]">
            {lang === 'en'
              ? '“Software isn’t only about how the interface looks on day one. Great software is how reliably it runs, scales, and feels to the people using it every day.”'
              : '“Sản phẩm công nghệ không chỉ dừng lại ở vẻ bề ngoài. Giá trị thật sự nằm ở cách nó vận hành ổn định, bảo mật và mang lại sự thuận tiện cho người dùng mỗi ngày.”'}
          </blockquote>
        </Reveal>
      </section>

      {/* ================================================================
          6. CORE VALUES INTERACTIVE ACCORDION CARDS (Matching Figma 8:323)
         ================================================================ */}
      <section className="mx-auto flex w-full max-w-[1280px] flex-col gap-16 px-5 py-20 sm:px-8 lg:px-20">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="flex flex-col gap-4">
              <span className="font-mono-tech text-[12px] uppercase tracking-[1.6px] text-[#f5f3ee]/45">
                {lang === 'en' ? 'North Star' : 'Kim chỉ nam'}
              </span>
              <h2 className="font-display text-[38px] font-bold leading-none text-[#f5f3ee] sm:text-[48px]">
                {lang === 'en' ? (
                  <>
                    Values I{' '}
                    <span className="font-editorial font-bold italic text-[#c6ff3d]">
                      pursue
                    </span>
                  </>
                ) : (
                  <>
                    Giá trị mình{' '}
                    <span className="font-editorial font-bold italic text-[#c6ff3d]">
                      theo đuổi
                    </span>
                  </>
                )}
              </h2>
            </div>

            <p className="max-w-[340px] text-[14px] leading-relaxed text-[#f5f3ee]/45">
              {lang === 'en'
                ? 'Behind every shipped product are four principles I uphold across design, backend logic, and teamwork.'
                : 'Đằng sau mỗi dự án hoàn thiện là bốn nguyên tắc cốt lõi mà mình luôn giữ vững.'}
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col gap-4">
          {values.map((val, idx) => {
            const isActive = activeValueIdx === idx;
            return (
              <Reveal key={val.num} delayMs={idx * 60}>
                <button
                  type="button"
                  onClick={() => setActiveValueIdx(idx)}
                  onMouseEnter={() => setActiveValueIdx(idx)}
                  className={`flex w-full cursor-pointer flex-col justify-between gap-6 rounded-[32px] border p-7 text-left transition-all duration-300 sm:flex-row sm:items-center sm:p-10 ${isActive
                      ? 'border-[#c6ff3d] bg-[#c6ff3d] text-[#0a0a0b] shadow-[0_0_28px_rgba(198,255,61,0.18)]'
                      : 'border-white/10 bg-white/[0.03] text-[#f5f3ee] hover:border-white/25'
                    }`}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-12">
                    <span
                      className={`font-display text-[20px] font-bold ${isActive ? 'text-[#0a0a0b]/45' : 'text-[#f5f3ee]/25'
                        }`}
                    >
                      {val.num}
                    </span>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-display text-[22px] font-bold sm:text-[24px]">
                        {val.title}
                      </h3>
                      <p
                        className={`max-w-[600px] text-[15px] sm:text-[16px] ${isActive ? 'text-[#0a0a0b]/70' : 'text-[#f5f3ee]/50'
                          }`}
                      >
                        {val.desc}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`flex size-12 shrink-0 items-center justify-center rounded-full border transition-transform duration-300 ${isActive
                        ? 'border-black/15 bg-[#0a0a0b] text-[#f5f3ee]'
                        : 'border-white/15 text-[#f5f3ee]/70'
                      }`}
                  >
                    <ArrowUpRight className="size-4" />
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ================================================================
          7. MEMORABLE MOMENTS GALLERY (Matching Figma 8:534)
         ================================================================ */}
      <section className="mx-auto flex w-full max-w-[1280px] flex-col gap-14 px-5 py-24 sm:px-8 lg:px-20">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <h2 className="font-display text-[38px] font-bold leading-tight text-[#f5f3ee] sm:text-[48px]">
            {lang === 'en' ? (
              <>
                Memorable{' '}
                <span className="font-editorial font-bold italic text-[#c6ff3d]">
                  moments
                </span>
              </>
            ) : (
              <>
                Những{' '}
                <span className="font-editorial font-bold italic text-[#c6ff3d]">
                  khoảnh khắc
                </span>{' '}
                đáng nhớ
              </>
            )}
          </h2>

          <div className="flex flex-wrap gap-3">
            {[
              { id: 'all' as const, label: lang === 'en' ? 'All' : 'Tất cả' },
              {
                id: 'workspace' as const,
                label: lang === 'en' ? 'Personal' : 'Đời thường',
              },
              {
                id: 'milestones' as const,
                label: lang === 'en' ? 'Memories' : 'Kỷ niệm',
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMomentFilter(tab.id)}
                className={`cursor-pointer rounded-full border px-5 py-2 text-[14px] transition-colors ${momentFilter === tab.id
                    ? 'border-[#c6ff3d] bg-[#c6ff3d] font-semibold text-[#0a0a0b]'
                    : 'border-white/20 text-[#f5f3ee] hover:border-white/40'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Personal Portraits Top Grid + Wide Classroom Memory Banner */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {(momentFilter === 'all' || momentFilter === 'workspace') && (
            <>
              <div className="group relative aspect-[3/4] overflow-hidden rounded-[32px] border border-white/10 bg-[#0f0f14] lg:col-span-4">
                <img
                  src="/moments/moment-cafe-thinking.jpg"
                  alt={t.profile.name}
                  className="size-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute right-5 top-5 rounded-full border border-white/20 bg-[#0a0a0b]/60 px-4 py-1.5 font-mono-tech text-[11px] font-bold text-[#f5f3ee] backdrop-blur-md">
                  2025
                </span>
              </div>

              <div className="group relative aspect-[3/4] overflow-hidden rounded-[32px] border border-white/10 bg-[#0f0f14] lg:col-span-4">
                <img
                  src="/moments/moment-portrait-drink.jpg"
                  alt={t.profile.name}
                  className="size-full object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>

              <div className="group relative aspect-[3/4] overflow-hidden rounded-[32px] border border-white/10 bg-[#0f0f14] lg:col-span-4">
                <img
                  src="/moments/moment-glasses.jpg"
                  alt={t.profile.name}
                  className="size-full object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
            </>
          )}

          {(momentFilter === 'all' || momentFilter === 'milestones') && (
            <div className="group relative h-[320px] overflow-hidden rounded-[32px] border border-white/10 bg-[#0f0f14] sm:h-[440px] lg:col-span-12">
              <img
                src="/moments/moment-dtu-class.jpg"
                alt="Duy Tan University Class Memory"
                className="size-full object-cover object-[center_35%] transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0b]/90 via-[#0a0a0b]/20 to-transparent" />
              <div className="absolute inset-x-8 bottom-8 flex flex-wrap items-end justify-between gap-4 sm:inset-x-12">
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono-tech text-[12px] font-bold uppercase tracking-[1.4px] text-[#c6ff3d]">
                    {lang === 'en' ? 'University Memories' : 'Kỷ niệm đại học'}
                  </span>
                  <h3 className="font-display text-[22px] font-bold text-[#f5f3ee] sm:text-[28px]">
                    {lang === 'en'
                      ? 'Growing together with lecturers & classmates at Duy Tan University'
                      : 'Khoảnh khắc gắn bó cùng giảng viên & tập thể lớp tại ĐH Duy Tân'}
                  </h3>
                </div>
                <span className="rounded-full border border-white/20 bg-[#0a0a0b]/60 px-4 py-2 font-mono-tech text-[12px] font-bold text-[#f5f3ee] backdrop-blur-md">
                  {t.profile.location}
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ================================================================
          8. CREDENTIALS & COMMUNITY HIGHLIGHTS (Matching Figma 8:568 with Verified Facts)
         ================================================================ */}
      <section className="w-full bg-white/[0.02] px-5 py-24 sm:px-8 lg:px-20">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-14">
          <div className="flex items-center gap-4">
            <span className="h-px w-12 bg-white/25" />
            <span className="font-mono-tech text-[13px] uppercase tracking-[1.4px] text-[#f5f3ee]/45">
              {lang === 'en' ? 'Key Milestones & Research' : 'Dấu ấn học thuật & cộng đồng'}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Card 1: SmartRec AI & DTU */}
            <Reveal>
              <div className="relative flex h-full flex-col justify-between gap-10 rounded-[40px] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-md sm:p-12">
                <p className="font-editorial text-[20px] italic leading-[1.6] text-[#f5f3ee]/85">
                  “{t.skillsPage.activities[0]?.description}”
                </p>

                <div className="flex items-center gap-4">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#c6ff3d] to-[#8b5cf6] text-[#0a0a0b]">
                    <GraduationCap className="size-6" />
                  </div>
                  <div>
                    <h4 className="font-display text-[16px] font-bold text-[#f5f3ee]">
                      {t.skillsPage.activities[0]?.title}
                    </h4>
                    <p className="font-mono-tech text-[11px] uppercase tracking-[0.8px] text-[#f5f3ee]/45">
                      {t.profile.university} · {t.skillsPage.activities[0]?.period}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Card 2: Google AI Essentials */}
            <Reveal delayMs={90}>
              <div className="relative flex h-full flex-col justify-between gap-10 rounded-[40px] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-md sm:p-12">
                <p className="font-editorial text-[20px] italic leading-[1.6] text-[#f5f3ee]/85">
                  “{googleCert?.summary}”
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#c6ff3d] text-[#0a0a0b]">
                      <Award className="size-6" />
                    </div>
                    <div>
                      <h4 className="font-display text-[16px] font-bold text-[#f5f3ee]">
                        {googleCert?.title}
                      </h4>
                      <p className="font-mono-tech text-[11px] uppercase tracking-[0.8px] text-[#f5f3ee]/45">
                        {googleCert?.issuer} · {googleCert?.date}
                      </p>
                    </div>
                  </div>

                  {googleCert?.credentialUrl && (
                    <a
                      href={googleCert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-[#c6ff3d]/45 bg-[#c6ff3d]/10 px-4 py-1.5 font-mono-tech text-[11px] uppercase text-[#c6ff3d] transition-colors hover:bg-[#c6ff3d] hover:text-[#0a0a0b]"
                    >
                      {t.skillsPage.certVerifyLabel} ↗
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================================================================
          9. STORY ENDING CTA (Matching Figma 8:599)
         ================================================================ */}
      <section className="relative mx-auto flex w-full max-w-[1440px] flex-col items-center overflow-hidden px-5 py-28 text-center sm:px-8 lg:py-40">
        <div className="pointer-events-none absolute -bottom-64 -right-24 size-[680px] rounded-full bg-[#581c87]/30 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 size-[520px] rounded-full bg-[#c6ff3d]/10 blur-[120px]" />

        <Reveal className="relative z-10 flex max-w-[896px] flex-col items-center gap-10">
          <h2 className="font-display text-[44px] font-extrabold leading-[1.12] text-[#f5f3ee] sm:text-[64px] lg:text-[72px]">
            {lang === 'en' ? (
              <>
                Shall we write the next{' '}
                <span className="font-editorial font-bold italic text-[#c6ff3d] underline decoration-white/25 underline-offset-8">
                  chapter
                </span>{' '}
                together?
              </>
            ) : (
              <>
                Cùng viết tiếp{' '}
                <span className="font-editorial font-bold italic text-[#c6ff3d] underline decoration-white/25 underline-offset-8">
                  câu chuyện
                </span>{' '}
                này nhé?
              </>
            )}
          </h2>
        </Reveal>
      </section>
    </div>
  );
}

