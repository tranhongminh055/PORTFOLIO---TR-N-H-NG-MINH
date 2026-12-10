import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export function PageTransition() {
  const { pathname } = useLocation();
  const { lang, t } = useLanguage();
  const isFirst = useRef(true);
  const [activeKey, setActiveKey] = useState<number>(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }

    setActiveKey((k) => k + 1);
    setVisible(true);

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 980);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  if (!visible) return null;

  const routeMeta: Record<string, { label: string; sub: string }> = {
    '/': {
      label: t.nav.home,
      sub: lang === 'en' ? 'Cosmic Portfolio' : 'Trang chủ Portfolio',
    },
    '/story': {
      label: t.nav.story,
      sub: lang === 'en' ? 'Curiosity to Creation' : 'Từ tò mò đến sáng tạo',
    },
    '/projects': {
      label: t.nav.projects,
      sub: lang === 'en' ? 'Selected Works · 09' : 'Dự án tiêu biểu · 09',
    },
    '/about': {
      label: t.nav.about,
      sub: t.profile.name,
    },
    '/skills': {
      label: t.nav.skills,
      sub: lang === 'en' ? 'Stack & Credentials' : 'Công nghệ & Chứng chỉ',
    },
    '/contact': {
      label: t.nav.contact,
      sub: t.profile.email,
    },
  };

  const current =
    routeMeta[pathname] || {
      label: t.profile.name,
      sub: 'Portfolio',
    };

  return (
    <div
      key={activeKey}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      {/* Layer 1: Electric Violet Energy Sweep */}
      <div className="animate-curtain-violet absolute inset-0 bg-gradient-to-t from-[#8b5cf6] via-[#6d28d9] to-[#8b5cf6]" />

      {/* Layer 2: Neon Lime Razor Trail */}
      <div className="animate-curtain-lime absolute inset-0 bg-gradient-to-t from-[#c6ff3d] via-[#d9ff70] to-[#c6ff3d]" />

      {/* Layer 3: Deep Obsidian Space Curtain Split (Top + Bottom Panels) */}
      <div className="animate-curtain-top absolute inset-x-0 top-0 h-1/2 border-b border-[#c6ff3d]/50 bg-[#0a0a0b] shadow-[0_20px_80px_rgba(198,255,61,0.22)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(139,92,246,0.28),transparent_65%)]" />
      </div>
      <div className="animate-curtain-bottom absolute inset-x-0 bottom-0 h-1/2 border-t border-[#8b5cf6]/50 bg-[#0a0a0b] shadow-[0_-20px_80px_rgba(139,92,246,0.28)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(198,255,61,0.18),transparent_65%)]" />
      </div>

      {/* Centered Portal Emblem & Destination Name */}
      <div className="animate-portal-badge absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
        <div className="relative flex items-center justify-center">
          <span className="animate-portal-ring absolute size-28 rounded-full border border-[#c6ff3d]/45 sm:size-36" />
          <span className="animate-portal-ring-reverse absolute size-20 rounded-full border border-dashed border-[#8b5cf6]/60 sm:size-28" />
          <span className="text-[22px] text-[#c6ff3d] drop-shadow-[0_0_16px_rgba(198,255,61,0.9)]">
            ✦
          </span>
        </div>

        <p className="mt-4 font-mono-tech text-[11px] uppercase tracking-[3.5px] text-[#c6ff3d]">
          {current.sub}
        </p>

        <h2 className="font-display text-[42px] font-bold tracking-[-0.04em] text-[#f5f3ee] sm:text-[64px]">
          <span className="font-editorial gradient-lime-violet pr-2 font-normal italic">
            {current.label}
          </span>
        </h2>
      </div>
    </div>
  );
}

