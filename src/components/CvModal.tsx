import { useEffect, useState } from 'react';
import { Award, Download, ExternalLink, FileText, Globe, Mail, MapPin, Phone, X } from 'lucide-react';
import { useCv } from '../context/CvContext';
import { useLanguage } from '../context/LanguageContext';

export function CvModal() {
  const { isCvOpen, closeCv } = useCv();
  const { lang, t } = useLanguage();
  const [viewMode, setViewMode] = useState<'pdf' | 'interactive'>('pdf');

  useEffect(() => {
    if (!isCvOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCv();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isCvOpen, closeCv]);

  if (!isCvOpen) return null;

  return (
    <div
      className="animate-cv-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Curriculum Vitae"
      onClick={closeCv}
    >
      <div
        className="animate-cv-paper relative flex h-[92vh] w-full max-w-[1040px] flex-col overflow-hidden rounded-[24px] border border-white/15 bg-[#0e0e12] text-[#f5f3ee] shadow-2xl shadow-black/80"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 bg-[#0a0a0b] px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-xl bg-[#c6ff3d]/15 text-[#c6ff3d]">
              <FileText className="size-5" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-[#f5f3ee] sm:text-base">
                {t.profile.name} — CV
              </p>
              <p className="text-xs text-[#f5f3ee]/60">
                {t.profile.role} • {t.profile.university}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Switch between Original PDF & Interactive Summary */}
            <div className="inline-flex rounded-full border border-white/15 bg-white/5 p-0.5 text-xs font-medium">
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 transition-colors ${
                  viewMode === 'pdf'
                    ? 'bg-[#c6ff3d] font-semibold text-[#0a0a0b]'
                    : 'text-[#f5f3ee]/70 hover:text-[#f5f3ee]'
                }`}
              >
                {lang === 'en' ? 'Original PDF' : 'Bản PDF gốc'}
              </button>
              <button
                type="button"
                onClick={() => setViewMode('interactive')}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 transition-colors ${
                  viewMode === 'interactive'
                    ? 'bg-[#c6ff3d] font-semibold text-[#0a0a0b]'
                    : 'text-[#f5f3ee]/70 hover:text-[#f5f3ee]'
                }`}
              >
                {lang === 'en' ? 'Interactive View' : 'Bản tương tác'}
              </button>
            </div>

            <a
              href="/Tran-Hong-Minh-CV.pdf"
              download="Tran-Hong-Minh-CV.pdf"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#f5f3ee] transition-colors hover:bg-[#c6ff3d] hover:text-[#0a0a0b]"
            >
              <Download className="size-3.5" />
              <span>{lang === 'en' ? 'Download PDF' : 'Tải PDF'}</span>
            </a>

            <a
              href="/Tran-Hong-Minh-CV.pdf"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-[#f5f3ee]/85 transition-colors hover:border-[#c6ff3d]/60 hover:text-[#c6ff3d] sm:inline-flex"
            >
              <ExternalLink className="size-3.5" />
              <span>{lang === 'en' ? 'New Tab' : 'Mở tab mới'}</span>
            </a>

            <button
              type="button"
              onClick={closeCv}
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-white/20 text-[#f5f3ee]/80 transition-colors hover:border-[#c6ff3d]/60 hover:text-[#c6ff3d]"
              aria-label="Close CV"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto bg-[#1b1814]">
          {viewMode === 'pdf' ? (
            <iframe
              src="/Tran-Hong-Minh-CV.pdf#view=FitH"
              title="Tran Hong Minh CV PDF"
              className="h-full min-h-[75vh] w-full border-0 bg-white"
            />
          ) : (
            <div className="mx-auto my-6 max-w-[860px] overflow-hidden rounded-2xl bg-white text-[#0c0801] shadow-xl">
              <div className="grid md:grid-cols-12">
                {/* Left Sidebar matching CV PDF */}
                <aside className="bg-[#1e2d3b] p-7 text-white md:col-span-4">
                  <div className="flex flex-col items-center text-center">
                    <img
                      src="/profile-minh.png"
                      alt={t.profile.name}
                      className="size-32 rounded-full border-4 border-white/20 object-cover object-top"
                    />
                    <h2 className="mt-4 font-display text-xl font-bold tracking-tight text-amber-300">
                      {t.profile.name.toUpperCase()}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-amber-200/90">
                      {t.profile.role}
                    </p>
                  </div>

                  <div className="mt-7 space-y-6 text-xs leading-relaxed">
                    <div>
                      <h3 className="border-b border-amber-400/50 pb-1.5 font-display text-sm font-bold text-amber-300">
                        {lang === 'en' ? 'Profile' : 'Thông tin'}
                      </h3>
                      <ul className="mt-3 space-y-2 text-white/90">
                        <li className="flex items-center gap-2">
                          <Phone className="size-3.5 shrink-0 text-amber-300" />
                          <span>{t.profile.phone}</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Mail className="size-3.5 shrink-0 text-amber-300" />
                          <span className="truncate">{t.profile.email}</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <MapPin className="size-3.5 shrink-0 text-amber-300" />
                          <span>{t.profile.location}</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Globe className="size-3.5 shrink-0 text-amber-300" />
                          <span>github.com/{t.profile.githubHandle}</span>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="border-b border-amber-400/50 pb-1.5 font-display text-sm font-bold text-amber-300">
                        {t.about.educationTagline}
                      </h3>
                      <p className="mt-2.5 font-semibold text-white">{t.profile.major}</p>
                      <p className="text-white/75">{t.profile.gradPeriod}</p>
                      <p className="mt-1 font-medium text-amber-200">{t.profile.university}</p>
                      <p className="mt-1 text-white/75">{t.about.coursework.join(', ')}</p>
                    </div>

                    <div>
                      <h3 className="border-b border-amber-400/50 pb-1.5 font-display text-sm font-bold text-amber-300">
                        {t.skillsPage.stackTagline}
                      </h3>
                      <div className="mt-2.5 space-y-2">
                        {t.skillsPage.skillGroups.map((g) => (
                          <div key={g.id}>
                            <p className="font-semibold text-white">{g.name}:</p>
                            <p className="text-white/75">
                              {g.items.map((i) => i.name).join(', ')}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </aside>

                {/* Right Main Content */}
                <div className="space-y-6 p-7 md:col-span-8">
                  <div>
                    <h3 className="border-b-2 border-amber-500/70 pb-1 font-display text-lg font-bold text-amber-700">
                      {t.about.bioTitle}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#0c0801]/80">
                      {t.about.bioParagraphs[0]} {t.about.bioParagraphs[1]}
                    </p>
                  </div>

                  <div>
                    <h3 className="border-b-2 border-amber-500/70 pb-1 font-display text-lg font-bold text-amber-700">
                      {t.projectsPage.featuredTitle}
                    </h3>
                    <div className="mt-3 space-y-4">
                      {t.projects.slice(0, 6).map((p) => (
                        <div key={p.id} className="border-b border-black/10 pb-3 last:border-0">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <p className="font-display text-sm font-bold text-[#0c0801]">
                              {p.title}
                            </p>
                            <span className="text-xs font-medium text-[#0c0801]/60">
                              {p.period}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#0c0801]/75">
                            {p.summary}
                          </p>
                          <div className="mt-1.5 flex flex-wrap gap-2 text-xs">
                            {p.liveUrl && (
                              <a
                                href={p.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="font-semibold text-[#2563eb] hover:underline"
                              >
                                Live Demo →
                              </a>
                            )}
                            {p.repoUrl && (
                              <a
                                href={p.repoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="font-semibold text-[#0c0801]/75 hover:underline"
                              >
                                GitHub →
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="border-b-2 border-amber-500/70 pb-1 font-display text-lg font-bold text-amber-700">
                      {t.skillsPage.certTagline}
                    </h3>
                    {t.skillsPage.certificates.map((cert) => (
                      <div key={cert.title} className="mt-2.5 flex items-start gap-2.5 text-sm">
                        <Award className="mt-0.5 size-4 shrink-0 text-amber-600" />
                        <div>
                          <p className="font-bold text-[#0c0801]">
                            {cert.title} ({cert.issuer} • {cert.date})
                          </p>
                          <p className="mt-0.5 text-xs text-[#0c0801]/75">{cert.summary}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

