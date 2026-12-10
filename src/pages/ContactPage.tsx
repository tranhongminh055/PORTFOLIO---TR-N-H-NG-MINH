import { ArrowUpRight, Briefcase, Code2, Compass, FileText, Github, Mail, MapPin, Phone, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCv } from '../context/CvContext';
import { Reveal } from '../components/Reveal';
import { getGmailComposeUrl } from '../utils/email';

export function ContactPage() {
  const { lang, t } = useLanguage();
  const { openCv } = useCv();

  const gmailUrl = getGmailComposeUrl(t.profile.email, lang);

  const aspirations =
    lang === 'en'
      ? [
          {
            num: '01',
            icon: Briefcase,
            title: 'Target Role & Contributions',
            description:
              'Looking to contribute as a Full-Stack Developer (or Frontend / Backend Developer), directly building production web platforms, desktop tools, and scalable user workflows.',
            highlight: 'Full-Stack · Frontend · Backend',
          },
          {
            num: '02',
            icon: Compass,
            title: 'Location & Work Environment',
            description:
              'Based in Da Nang City (Duy Tan University) and available for Onsite or Hybrid teams in Da Nang as well as Remote engineering teams with clear communication.',
            highlight: 'Da Nang Onsite/Hybrid · Remote',
          },
          {
            num: '03',
            icon: Code2,
            title: 'Core Technologies to Apply',
            description:
              'Eager to work hands-on with ReactJS, NextJS, TypeScript, Ruby, ASP.NET Core (.NET), NodeJS, SQL Server/MySQL, and Firebase while maintaining clean, secure code.',
            highlight: 'TypeScript · Ruby · .NET · Firebase',
          },
          {
            num: '04',
            icon: Sparkles,
            title: 'Long-Term Growth Mindset',
            description:
              'Committed to learning deeply from senior engineers, mastering CI/CD reliability, system architecture, and applying AI tooling to bring measurable value to the team.',
            highlight: 'Continuous Learning & Delivery',
          },
        ]
      : [
          {
            num: '01',
            icon: Briefcase,
            title: 'Vị trí & Đóng góp mong muốn',
            description:
              'Mong muốn đảm nhiệm vai trò Lập trình viên Full-Stack (hoặc Frontend / Backend Developer), trực tiếp tham gia phát triển các sản phẩm web, phần mềm và hệ thống thực tế cho người dùng.',
            highlight: 'Full-Stack · Frontend · Backend',
          },
          {
            num: '02',
            icon: Compass,
            title: 'Hình thức & Môi trường làm việc',
            description:
              'Hiện sinh sống tại TP. Đà Nẵng, sẵn sàng làm việc Onsite / Hybrid tại Đà Nẵng hoặc Remote cùng các đội ngũ kỹ thuật cởi mở, có quy trình review code rõ ràng.',
            highlight: 'Đà Nẵng Onsite/Hybrid · Remote',
          },
          {
            num: '03',
            icon: Code2,
            title: 'Công nghệ muốn phát huy',
            description:
              'Mong muốn ứng dụng và trau dồi sâu bộ công nghệ ReactJS, NextJS, TypeScript, Ruby, ASP.NET Core (.NET), NodeJS, MySQL/SQL Server và Firebase vào bài toán doanh nghiệp.',
            highlight: 'TypeScript · Ruby · .NET · Firebase',
          },
          {
            num: '04',
            icon: Sparkles,
            title: 'Định hướng phát triển bản thân',
            description:
              'Chủ động học hỏi từ anh/chị đi trước, nâng cao năng lực kiến trúc hệ thống, tối ưu hiệu năng, tự động hóa CI/CD và ứng dụng AI hiệu quả trong công việc hằng ngày.',
            highlight: 'Cầu tiến · Trách nhiệm · Bền bỉ',
          },
        ];

  return (
    <div className="flex w-full flex-col">
      {/* 1. Space Contact Hero with Minh's Portraits (No Booking / No Intake Surveys) */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 px-5 pb-16 pt-12 sm:px-8 lg:flex-row lg:items-center lg:gap-14 lg:px-12 lg:pt-20">
        <div className="flex flex-1 flex-col items-start gap-7">
          <span className="animate-hero-title font-mono-tech text-[12px] uppercase tracking-[3px] text-[#f5f3ee]/60">
            {t.contactPage.tagline}
          </span>

          <h1 className="animate-hero-title font-display text-[44px] font-bold leading-[0.98] tracking-[-0.04em] text-[#f5f3ee] sm:text-[64px] xl:text-[78px]">
            {t.contactPage.title}
          </h1>

          <p className="animate-hero-subtitle max-w-[540px] text-[16px] font-light leading-[1.7] text-[#f5f3ee]/65 sm:text-[18px]">
            {t.contactPage.subtitle}
          </p>

          <div className="animate-hero-cta flex flex-wrap items-center gap-4">
            <a
              href={gmailUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-shimmer group inline-flex items-center gap-4 rounded-full bg-[#c6ff3d] py-2 pl-7 pr-2 text-[15px] font-semibold text-[#0a0a0b] shadow-[0_0_36px_rgba(198,255,61,0.3)] transition-all hover:scale-[1.02]"
            >
              <span>{lang === 'en' ? 'Send Gmail Message' : 'Nhắn tin qua Gmail'}</span>
              <span className="flex size-10 items-center justify-center rounded-full bg-[#0a0a0b] text-[#f5f3ee] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="size-4" />
              </span>
            </a>

            <button
              type="button"
              onClick={openCv}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3.5 text-[15px] font-medium text-[#f5f3ee] transition-colors hover:border-[#c6ff3d]/60 hover:text-[#c6ff3d]"
            >
              <FileText className="size-4" />
              <span>{lang === 'en' ? 'View CV' : 'Xem CV'}</span>
            </button>
          </div>
        </div>

        {/* Right Photo Mosaic (Minh's real photos + typing hands) */}
        <div className="animate-hero-visual grid flex-1 grid-cols-2 items-center gap-4">
          <div className="aspect-square overflow-hidden rounded-[28px] border border-white/15 bg-[#121218]">
            <img
              src="/profile-minh.png"
              alt={t.profile.name}
              className="size-full object-cover object-center"
            />
          </div>
          <div className="aspect-[3/4] overflow-hidden rounded-[28px] border border-white/15 bg-[#121218]">
            <img
              src="/hero-minh.jpg"
              alt={t.profile.name}
              className="size-full object-cover object-[center_42%]"
            />
          </div>
          <div className="col-span-2 overflow-hidden rounded-[28px] border border-white/15 bg-[#121218]">
            <img
              src="/typing-hands.jpg"
              alt="Workspace"
              className="h-[180px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. Direct Contact Channels */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 border-t border-white/10 px-5 py-20 sm:px-8 lg:px-12">
        <div>
          <span className="font-mono-tech text-[12px] uppercase tracking-[3px] text-[#f5f3ee]/60">
            {t.contactPage.directTagline}
          </span>
          <h2 className="mt-3 font-bricolage text-[36px] font-bold leading-tight text-[#f5f3ee] sm:text-[52px]">
            {t.contactPage.directTitle}
          </h2>
          <p className="mt-2 max-w-[540px] text-[15px] font-light text-[#f5f3ee]/60">
            {t.contactPage.directSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={gmailUrl}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col justify-between gap-6 rounded-[24px] border border-[#c6ff3d]/40 bg-[#c6ff3d]/[0.06] p-7 transition-all hover:-translate-y-1 hover:border-[#c6ff3d]"
          >
            <div className="flex items-center justify-between">
              <Mail className="size-6 text-[#c6ff3d]" />
              <ArrowUpRight className="size-4 text-[#c6ff3d] transition-transform group-hover:rotate-45" />
            </div>
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[1px] text-[#f5f3ee]/60">
                {t.contactPage.emailCardTitle}
              </p>
              <p className="mt-1.5 break-all font-bricolage text-[18px] font-bold text-[#f5f3ee]">
                {t.profile.email}
              </p>
            </div>
          </a>

          <a
            href={`tel:${t.profile.phone}`}
            className="group flex flex-col justify-between gap-6 rounded-[24px] border border-white/10 bg-white/[0.03] p-7 transition-all hover:-translate-y-1 hover:border-[#c6ff3d]/50"
          >
            <div className="flex items-center justify-between">
              <Phone className="size-6 text-[#8b5cf6]" />
              <ArrowUpRight className="size-4 text-[#f5f3ee]/50 transition-transform group-hover:rotate-45 group-hover:text-[#c6ff3d]" />
            </div>
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[1px] text-[#f5f3ee]/60">
                {t.contactPage.phoneCardTitle}
              </p>
              <p className="mt-1.5 font-bricolage text-[18px] font-bold text-[#f5f3ee]">
                {t.profile.phone}
              </p>
            </div>
          </a>

          <a
            href={t.profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col justify-between gap-6 rounded-[24px] border border-white/10 bg-white/[0.03] p-7 transition-all hover:-translate-y-1 hover:border-[#c6ff3d]/50"
          >
            <div className="flex items-center justify-between">
              <Github className="size-6 text-[#c6ff3d]" />
              <ArrowUpRight className="size-4 text-[#f5f3ee]/50 transition-transform group-hover:rotate-45 group-hover:text-[#c6ff3d]" />
            </div>
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[1px] text-[#f5f3ee]/60">
                {t.contactPage.githubCardTitle}
              </p>
              <p className="mt-1.5 font-bricolage text-[18px] font-bold text-[#f5f3ee]">
                @{t.profile.githubHandle}
              </p>
            </div>
          </a>

          <div className="flex flex-col justify-between gap-6 rounded-[24px] border border-white/10 bg-white/[0.03] p-7">
            <MapPin className="size-6 text-[#8b5cf6]" />
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[1px] text-[#f5f3ee]/60">
                {t.contactPage.locationCardTitle}
              </p>
              <p className="mt-1.5 font-bricolage text-[18px] font-bold text-[#f5f3ee]">
                {t.profile.location}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Candidate Career Aspirations & Expectations */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 border-t border-white/10 px-5 py-20 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-tech text-[12px] uppercase tracking-[3px] text-[#f5f3ee]/60">
              {lang === 'en' ? '( Career Goals )' : '( Định hướng cá nhân )'}
            </span>
            <h2 className="mt-3 font-bricolage text-[36px] font-bold leading-tight text-[#f5f3ee] sm:text-[52px]">
              {lang === 'en' ? (
                <>
                  What I&apos;m{' '}
                  <span className="font-editorial font-normal italic text-[#c6ff3d]">
                    looking for
                  </span>
                </>
              ) : (
                <>
                  Mong muốn &amp;{' '}
                  <span className="font-editorial font-normal italic text-[#c6ff3d]">
                    định hướng
                  </span>{' '}
                  của mình
                </>
              )}
            </h2>
          </div>
          <p className="max-w-[500px] text-[15px] font-light text-[#f5f3ee]/60">
            {lang === 'en'
              ? 'Clear goals on the engineering roles, work environment, and value I hope to bring to my next team.'
              : 'Chia sẻ thẳng thắn về vị trí, môi trường làm việc và giá trị kỹ thuật mình mong muốn đóng góp cho đội ngũ.'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {aspirations.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.num} delayMs={idx * 65}>
                <div className="flex h-full flex-col rounded-[24px] border border-white/10 bg-white/[0.03] p-7 transition-colors hover:border-[#c6ff3d]/45">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[12px] text-[#c6ff3d]">
                      {item.num}
                    </span>
                    <span className="flex size-9 items-center justify-center rounded-xl bg-[#8b5cf6]/20 text-[#c6ff3d]">
                      <Icon className="size-4" />
                    </span>
                  </div>
                  <h3 className="mt-4 font-bricolage text-[22px] font-bold text-[#f5f3ee]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] font-light leading-relaxed text-[#f5f3ee]/70">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
