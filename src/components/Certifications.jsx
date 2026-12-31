import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  CalendarCheck,
  ExternalLink,
  Eye,
  FileCheck2,
  Shield,
  X,
} from 'lucide-react';
import {
  certificationMetrics,
  certificationsData,
  issuerAvatars,
  officialDocuments,
} from '../data/portfolioData';

export default function Certifications() {
  const [stackHovered, setStackHovered] = useState(false);
  const [activeDoc, setActiveDoc] = useState(null);

  useEffect(() => {
    if (!activeDoc) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveDoc(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeDoc]);

  return (
    <>
      <section
        id="certifications"
        className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#FAF4F5] dark:bg-[#16080A] overflow-x-clip"
      >
        <div className="mx-auto max-w-7xl">
          {/* Heading */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#8F2841]/30 bg-white/75 dark:bg-[#260D14]/80 px-3.5 py-1 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF2442]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#734855] dark:text-[#C596A3]">
                Credentials &amp; Verified PDFs
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1F0B0E] dark:text-white">
              Verified foundations
            </h2>
            <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-[#734855] dark:text-[#C596A3]">
              Six completed AI &amp; database certifications plus official Internship and IIIT Hyderabad workshop certificates — click any card to preview the actual PDF.
            </p>
          </div>

          {/* Summary Row: Circular Progress Rings + Fanning Issuer Avatar Stack */}
          <div className="mb-12 rounded-3xl border border-[#8F2841]/25 bg-white/80 dark:bg-[#240C13]/90 p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-[0_18px_50px_rgba(0,0,0,0.05)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
            {/* 3 Circular Progress Rings */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 w-full lg:w-auto">
              {certificationMetrics.map((metric, idx) => (
                <MetricRing key={metric.label} metric={metric} index={idx} />
              ))}
            </div>

            <div className="hidden lg:block h-16 w-[1px] bg-[#6E1A30]/25" />

            {/* Overlapping Issuer Avatar Stack fanning out on hover */}
            <div
              onMouseEnter={() => setStackHovered(true)}
              onMouseLeave={() => setStackHovered(false)}
              className="flex flex-col items-center lg:items-end gap-3 cursor-default"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#734855] dark:text-[#C596A3]">
                Issuing Organizations &amp; Hosts
              </span>
              <div className="flex items-center justify-center py-1">
                {issuerAvatars.map((org, idx) => (
                  <motion.div
                    key={org.id}
                    initial={false}
                    animate={{
                      marginLeft: idx === 0 ? 0 : stackHovered ? 8 : -12,
                      y: stackHovered ? -3 : 0,
                    }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    title={org.name}
                    className={`relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#FAF4F5] dark:border-[#240C13] font-display text-xs font-bold shadow-[0_8px_20px_rgba(0,0,0,0.2)] ${org.accent}`}
                    style={{ zIndex: issuerAvatars.length - idx }}
                  >
                    {org.abbr}
                  </motion.div>
                ))}
              </div>
              <p className="text-[11px] text-[#734855] dark:text-[#C596A3] text-center lg:text-right max-w-xs">
                Dubai Future Foundation · MongoDB · IIIT Hyderabad · RAMS AI
              </p>
            </div>
          </div>

          {/* 6 Certification Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {certificationsData.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#8F2841]/25 bg-white dark:bg-[#240C13] p-6 transition-colors hover:border-[#FF2442]/55 shadow-[0_12px_32px_rgba(0,0,0,0.04)] dark:shadow-[0_14px_38px_rgba(0,0,0,0.32)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FF2442]/35 bg-[#FF2442]/12 font-display text-xs font-bold text-[#FF2442]">
                      {cert.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#8F2841]/25 bg-[#6E1A30]/8 px-2.5 py-0.5 font-mono text-[10px] text-[#734855] dark:text-[#DEC2C9]">
                      <CalendarCheck className="h-3 w-3 text-[#FF2442]" />
                      {cert.date}
                    </span>
                  </div>

                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF2442]">
                    {cert.category}
                  </span>

                  <h3 className="mt-1.5 font-display text-base sm:text-lg font-bold text-[#1F0B0E] dark:text-white leading-snug">
                    {cert.title}
                  </h3>

                  <p className="mt-1.5 text-xs font-medium text-[#734855] dark:text-[#C89BA7]">
                    {cert.issuer}
                  </p>

                  <p className="mt-3 text-xs leading-relaxed text-[#4B5563] dark:text-[#CFAFB8]">
                    {cert.focus}
                  </p>

                  {cert.credentialId && (
                    <p className="mt-3 font-mono text-[10px] text-[#734855] dark:text-[#C596A3]">
                      ID: <span className="text-[#1F0B0E] dark:text-[#F6E6EA]">{cert.credentialId}</span>
                    </p>
                  )}
                </div>

                <div className="mt-5 pt-3 border-t border-[#8F2841]/15 flex items-center justify-between gap-2 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-[#734855] dark:text-[#C596A3]">
                    <Award className="h-3.5 w-3.5 text-[#FF2442]" />
                    Verified
                  </span>
                  {cert.pdfUrl ? (
                    <button
                      type="button"
                      onClick={() =>
                        setActiveDoc({
                          title: cert.title,
                          subtitle: `${cert.issuer} · ${cert.credentialId}`,
                          url: `${cert.pdfUrl}#page=${cert.pdfPage || 1}`,
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-full border border-[#FF2442]/40 bg-[#FF2442]/10 px-2.5 py-1 text-[10px] font-medium text-[#FF2442] hover:bg-[#FF2442] hover:text-white transition cursor-pointer"
                    >
                      <Eye className="h-3 w-3" />
                      View PDF
                    </button>
                  ) : (
                    <Shield className="h-3.5 w-3.5 text-[#734855]/60 dark:text-[#C596A3]/60" />
                  )}
                </div>
              </motion.article>
            ))}
          </div>

          {/* Official Internship & Workshop Scanned Certificates Row */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            {officialDocuments.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#FF2442]/30 bg-white dark:bg-[#240C13] p-5"
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF2442]/15 border border-[#FF2442]/40 font-display text-xs font-bold text-[#FF2442]">
                    {doc.badge}
                  </span>
                  <div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-[#1F0B0E] dark:text-white">
                      {doc.title}
                    </h3>
                    <p className="text-xs text-[#734855] dark:text-[#C596A3] mt-0.5">{doc.subtitle}</p>
                    <p className="font-mono text-[10px] text-[#734855]/80 dark:text-[#C596A3]/80 mt-1">
                      {doc.note}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setActiveDoc({
                      title: doc.title,
                      subtitle: doc.subtitle,
                      url: `${doc.pdfUrl}#page=${doc.pdfPage}`,
                    })
                  }
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#FF2442] px-4 py-2 text-xs font-semibold text-white hover:brightness-110 transition cursor-pointer"
                >
                  <FileCheck2 className="h-3.5 w-3.5" />
                  Open PDF
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Certificate PDF Preview Modal */}
      <AnimatePresence>
        {activeDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveDoc(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
            role="dialog"
            aria-modal="true"
            aria-label={activeDoc.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col h-[84vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-[#FF2442]/40 bg-[#16080A] shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#8F2841]/25 px-5 py-3.5">
                <div className="min-w-0">
                  <p className="truncate font-display text-sm sm:text-base font-bold text-white">
                    {activeDoc.title}
                  </p>
                  <p className="truncate font-mono text-[10px] text-[#FF2442]">
                    {activeDoc.subtitle}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={activeDoc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[#8F2841]/35 px-3 py-1.5 text-[11px] font-medium text-[#F6E6EA] hover:border-[#FF2442] hover:text-[#FF2442] transition"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Open Tab</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveDoc(null)}
                    aria-label="Close certificate viewer"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#8F2841]/35 text-[#F6E6EA] hover:border-[#FF2442] hover:text-[#FF2442] transition cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <iframe
                src={activeDoc.url}
                title={activeDoc.title}
                className="flex-1 w-full bg-[#260D14]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MetricRing({ metric, index }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const fillRatio = metric.max > 0 ? metric.value / metric.max : 1;

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center">
        <svg viewBox="0 0 84 84" className="h-full w-full -rotate-90">
          <circle
            cx="42"
            cy="42"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            className="text-[#734855]/20 dark:text-[#C596A3]/20"
          />
          <motion.circle
            cx="42"
            cy="42"
            r={radius}
            fill="none"
            stroke="#FF2442"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{
              strokeDashoffset: circumference * (1 - fillRatio * 0.92),
            }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.95, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="drop-shadow-[0_0_8px_rgba(255,36,66,0.55)]"
          />
        </svg>
        <span className="absolute font-display text-xl sm:text-2xl font-bold text-[#1F0B0E] dark:text-white tabular-nums">
          {metric.display}
        </span>
      </div>
      <span className="mt-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#734855] dark:text-[#C596A3]">
        {metric.label}
      </span>
    </div>
  );
}
