import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Download, Layers, Lock, ShieldCheck, Smartphone } from 'lucide-react';
import { projectsData } from '../data/portfolioData';

const categories = ['All', 'AI Systems', 'Full-Stack', 'Mobile App'];
const stepDefs = [
  { key: 'problem', label: 'Problem' },
  { key: 'built', label: 'What I Built' },
  { key: 'result', label: 'Result' },
];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.categories.includes(selectedCategory));

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#FAF4F5] dark:bg-[#16080A] overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header + Filter Toggle */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#8F2841]/30 bg-white/75 dark:bg-[#260D14]/80 px-3.5 py-1 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF2442]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#734855] dark:text-[#C596A3]">
                Selected Systems &amp; Apps
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1F0B0E] dark:text-white">
              Shipped builds &amp; case studies
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-base text-[#734855] dark:text-[#C596A3]">
              Step through the Problem, What I Built, and Result — and download the packaged Apex Drive Android APK directly.
            </p>
          </div>

          {/* Category Toggle Filter */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap self-start md:self-auto items-center rounded-2xl sm:rounded-full border border-[#8F2841]/30 bg-white/80 dark:bg-[#260D14] p-1 gap-0.5"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'text-white'
                      : 'text-[#734855] dark:text-[#C596A3] hover:text-[#1F0B0E] dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#FF2442] shadow-[0_0_16px_rgba(255,36,66,0.45)]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards */}
        <motion.div layout className="space-y-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  const [step, setStep] = useState('problem');
  const [imgFailed, setImgFailed] = useState(false);

  const showFallback = !project.image || imgFailed;
  const isMobileApp = Boolean(project.apkDownload);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12, scale: 0.98 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={`grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-3xl border bg-white dark:bg-[#240C13] shadow-[0_20px_60px_rgba(0,0,0,0.06)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.4)] transition-colors ${
        isMobileApp
          ? 'border-[#FF2442]/40 hover:border-[#FF2442]/80'
          : 'border-[#8F2841]/25 hover:border-[#FF2442]/45'
      }`}
    >
      {/* Visual / Preview side */}
      <div
        className={`lg:col-span-5 relative min-h-[250px] sm:min-h-[300px] overflow-hidden border-b lg:border-b-0 lg:border-r border-[#8F2841]/20 ${
          isMobileApp ? 'bg-[#13070A]' : 'bg-[#16080A]'
        }`}
      >
        {!showFallback ? (
          <>
            <img
              src={project.image}
              alt={`${project.title} preview`}
              onError={() => setImgFailed(true)}
              loading="lazy"
              className={`h-full w-full transition-transform duration-500 hover:scale-[1.04] ${
                isMobileApp ? 'object-contain p-4' : 'object-cover object-top'
              }`}
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#16080A]/90 to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF2442]/45 bg-[#16080A]/85 px-2.5 py-1 font-mono text-[10px] text-[#F6E6EA] backdrop-blur-md">
                {isMobileApp ? (
                  <Smartphone className="h-3 w-3 text-[#FF2442]" />
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF2442]" />
                )}
                {project.fallbackTag}
              </span>
              {project.appIcon && (
                <img
                  src={project.appIcon}
                  alt="Apex Drive launcher icon"
                  className="h-9 w-9 rounded-full border border-[#FF2442]/60 shadow-[0_6px_18px_rgba(0,0,0,0.5)]"
                />
              )}
            </div>
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center bg-[radial-gradient(ellipse_at_top,rgba(255,36,66,0.2)_0%,rgba(21,21,22,1)_68%)]">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#FF2442]/45 bg-[#FF2442]/12 text-[#FF2442] mb-4">
              {project.id === 'enterprise-retail-gst' ? (
                <Lock className="h-6 w-6" />
              ) : (
                <Layers className="h-6 w-6" />
              )}
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF2442]">
              {project.fallbackTag}
            </span>
            <p className="mt-2 font-display text-lg font-bold text-white max-w-xs">
              {project.status}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2 w-full max-w-xs">
              <div className="rounded-xl border border-[#8F2841]/30 bg-[#260D14]/80 p-2.5 text-left">
                <span className="font-mono text-[9px] uppercase text-[#734855] dark:text-[#C596A3]">Access</span>
                <p className="text-[11px] font-medium text-white mt-0.5">Role-Protected</p>
              </div>
              <div className="rounded-xl border border-[#8F2841]/30 bg-[#260D14]/80 p-2.5 text-left">
                <span className="font-mono text-[9px] uppercase text-[#734855] dark:text-[#C596A3]">Privacy</span>
                <p className="text-[11px] font-medium text-white mt-0.5">Client Hidden</p>
              </div>
              <div className="col-span-2 rounded-xl border border-[#FF2442]/25 bg-[#FF2442]/8 p-2.5 flex items-center gap-2 text-left">
                <ShieldCheck className="h-4 w-4 text-[#FF2442] shrink-0" />
                <p className="text-[11px] text-[#DEC2C9]">
                  Auditor Hub · GST Billing · Automated Alerts
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Content + 3-Step Interactive Stepper */}
      <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {project.categories.map((cat) => (
                <span
                  key={cat}
                  className="rounded-full border border-[#FF2442]/35 bg-[#FF2442]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#FF2442]"
                >
                  {cat}
                </span>
              ))}
            </div>
            <span className="font-mono text-[10px] text-[#734855] dark:text-[#C596A3]">
              {project.demoSupport}
            </span>
          </div>

          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#1F0B0E] dark:text-white leading-snug">
            {project.title}
          </h3>

          {/* Interactive 3-Step Stepper */}
          <div className="mt-5">
            <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#8F2841]/20 bg-[#FAF4F5] dark:bg-[#16080A] p-1.5">
              {stepDefs.map((s, sIdx) => {
                const isActive = step === s.key;
                const activeIdx = stepDefs.findIndex((item) => item.key === step);
                const isCompleted = sIdx < activeIdx;
                return (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() => setStep(s.key)}
                    className={`relative flex items-center justify-center gap-1.5 rounded-xl py-2 px-2 text-[11px] sm:text-xs font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'text-white'
                        : isCompleted
                        ? 'text-[#FF2442]'
                        : 'text-[#734855] dark:text-[#C596A3] hover:text-[#1F0B0E] dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={`stepper-${project.id}`}
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-[#FF2442] shadow-[0_0_16px_rgba(255,36,66,0.35)]"
                      />
                    )}
                    <span className="relative z-10 font-mono text-[10px] opacity-80">
                      0{sIdx + 1}
                    </span>
                    <span className="relative z-10 truncate">{s.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 min-h-[96px]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={step}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="text-xs sm:text-sm leading-relaxed text-[#4B5563] dark:text-[#DEC2C9]"
                >
                  {project.steps[step]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Key highlights */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {project.highlights.map((h) => (
              <div
                key={h}
                className="flex items-start gap-2 text-xs text-[#4B5563] dark:text-[#CFAFB8]"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#FF2442]" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer: Tech stack + Optional APK Download */}
        <div className="mt-6 pt-4 border-t border-[#8F2841]/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-[#8F2841]/25 bg-[#6E1A30]/8 px-2.5 py-1 font-mono text-[10px] text-[#734855] dark:text-[#E8CFD6]"
              >
                {t}
              </span>
            ))}
          </div>

          {project.apkDownload && (
            <a
              href={project.apkDownload}
              download="Apex-Drive.apk"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#FF2442] px-4 py-2 text-xs font-semibold text-white shadow-[0_8px_22px_rgba(255,36,66,0.38)] hover:brightness-110 transition"
            >
              <Download className="h-3.5 w-3.5" />
              Download APK ({project.apkSize})
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
