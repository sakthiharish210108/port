import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { Briefcase, Calendar, FileCheck2, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { experiences } from '../data/portfolioData';

export default function Experience() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 72%', 'end 55%'],
  });

  // Sweep clock hand from left side (-52deg) to right side (+52deg) along lower arc
  const handRotation = useTransform(scrollYProgress, [0, 1], [-52, 52]);
  const arcProgress = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setActiveIndex(latest >= 0.42 ? 1 : 0);
  });

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#FAF4F5] dark:bg-[#16080A] overflow-x-clip"
    >
      {/* Desktop Sticky Hanging Glowing Clock (only lower ~30% visible) */}
      <div className="hidden lg:block pointer-events-none sticky top-16 z-10 h-44 -mb-36 overflow-hidden">
        <div className="relative mx-auto flex h-full w-full max-w-5xl items-start justify-center">
          <div className="absolute -top-[420px] h-[560px] w-[560px]">
            {/* Ambient outer glow */}
            <div className="absolute inset-8 rounded-full bg-[#FF2442]/12 dark:bg-[#FF2442]/18 blur-[65px]" />

            <svg viewBox="0 0 400 400" className="relative h-full w-full overflow-visible">
              <defs>
                <radialGradient id="clockBody" cx="50%" cy="50%" r="50%">
                  <stop offset="55%" stopColor="#16080A" stopOpacity="0.96" />
                  <stop offset="100%" stopColor="#38111D" stopOpacity="0.88" />
                </radialGradient>
                <linearGradient id="clockRim" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#8F2841" stopOpacity="0.4" />
                  <stop offset="50%" stopColor="#FF2442" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#8F2841" stopOpacity="0.35" />
                </linearGradient>
                <filter id="neonRedGlow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Dial circle */}
              <circle
                cx="200"
                cy="200"
                r="184"
                fill="url(#clockBody)"
                stroke="url(#clockRim)"
                strokeWidth="2.5"
                className="opacity-95 dark:opacity-100"
              />

              {/* Inner dashed orbit */}
              <circle
                cx="200"
                cy="200"
                r="164"
                fill="none"
                stroke="#8F2841"
                strokeOpacity="0.28"
                strokeWidth="1"
                strokeDasharray="4 8"
              />

              {/* Lower arc progress highlight */}
              <motion.path
                d="M 55 312 A 184 184 0 0 0 345 312"
                fill="none"
                stroke="#FF2442"
                strokeWidth="4"
                strokeLinecap="round"
                filter="url(#neonRedGlow)"
                style={{ pathLength: arcProgress }}
              />

              {/* Hour tick marks across the lower 30% visible arc */}
              {Array.from({ length: 13 }).map((_, idx) => {
                const angleDeg = 30 + idx * 10; // 30deg to 150deg (lower hemisphere)
                const rad = (angleDeg * Math.PI) / 180;
                const inner = idx % 3 === 0 ? 156 : 168;
                const outer = 178;
                const x1 = 200 + inner * Math.cos(rad);
                const y1 = 200 + inner * Math.sin(rad);
                const x2 = 200 + outer * Math.cos(rad);
                const y2 = 200 + outer * Math.sin(rad);
                return (
                  <line
                    key={idx}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={idx % 3 === 0 ? '#FF2442' : '#8F2841'}
                    strokeOpacity={idx % 3 === 0 ? 0.95 : 0.45}
                    strokeWidth={idx % 3 === 0 ? 3 : 1.5}
                    strokeLinecap="round"
                  />
                );
              })}

              {/* Sweeping Clock Hand anchored at dial center */}
              <motion.g
                style={{
                  transformOrigin: '200px 200px',
                  rotate: handRotation,
                }}
              >
                <line
                  x1="200"
                  y1="200"
                  x2="200"
                  y2="372"
                  stroke="#FF2442"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  filter="url(#neonRedGlow)"
                />
                <circle
                  cx="200"
                  cy="372"
                  r="6"
                  fill="#FF2442"
                  filter="url(#neonRedGlow)"
                />
                <circle cx="200" cy="372" r="2.5" fill="#FFFFFF" />
              </motion.g>
            </svg>
          </div>
        </div>
        {/* Fade mask beneath hanging clock */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#FAF4F5] dark:from-[#16080A] to-transparent" />
      </div>

      <div className="relative z-20 mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-14 text-center lg:pt-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#8F2841]/30 bg-white/75 dark:bg-[#260D14]/80 px-3.5 py-1 mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF2442]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#734855] dark:text-[#C596A3]">
              Timeline · Experience
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1F0B0E] dark:text-white">
            Where I&apos;ve been building
          </h2>
          <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-[#734855] dark:text-[#C596A3]">
            Hands-on analytics training and AI product development shaped into practical, shippable software.
          </p>
        </div>

        {/* Desktop cards lit up by hanging clock progression */}
        <div className="hidden lg:grid grid-cols-12 gap-8 items-end">
          {experiences.map((item, idx) => {
            const isLit = activeIndex >= idx;
            const isFeatured = item.featured;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.12 }}
                className={`relative rounded-3xl border transition-all duration-500 ${
                  isFeatured
                    ? 'col-span-7 p-9 min-h-[340px]'
                    : 'col-span-5 p-7 min-h-[285px]'
                } ${
                  isLit
                    ? isFeatured
                      ? 'border-[#FF2442]/70 bg-white dark:bg-[#2F0F19] shadow-[0_24px_65px_rgba(255,36,66,0.2)]'
                      : 'border-[#FF2442]/45 bg-white dark:bg-[#240C13] shadow-[0_18px_46px_rgba(255,36,66,0.12)]'
                    : 'border-[#8F2841]/25 bg-white/75 dark:bg-[#1E0A10]/85 opacity-80'
                }`}
              >
                {/* Top indicator dot & index */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                        isLit
                          ? 'border-[#FF2442]/50 bg-[#FF2442]/15 text-[#FF2442]'
                          : 'border-[#8F2841]/30 bg-[#6E1A30]/10 text-[#734855] dark:text-[#C596A3]'
                      }`}
                    >
                      {isFeatured ? (
                        <Briefcase className="h-4 w-4" />
                      ) : (
                        <GraduationCap className="h-4 w-4" />
                      )}
                    </span>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF2442]">
                        {item.type}
                      </span>
                      <div className="flex items-center gap-2 text-xs text-[#734855] dark:text-[#C596A3]">
                        <Calendar className="h-3 w-3" />
                        <span>{item.date}</span>
                      </div>
                    </div>
                  </div>

                  <span
                    className={`font-mono text-2xl font-bold transition-colors ${
                      isLit ? 'text-[#FF2442]' : 'text-[#734855]/40 dark:text-[#C596A3]/40'
                    }`}
                  >
                    {item.indexLabel}
                  </span>
                </div>

                <h3
                  className={`font-display font-bold tracking-tight text-[#1F0B0E] dark:text-white ${
                    isFeatured ? 'text-2xl sm:text-[1.7rem]' : 'text-xl'
                  }`}
                >
                  {item.title}
                </h3>

                <p className="mt-2 text-sm font-medium text-[#734855] dark:text-[#C89BA7]">
                  {item.organization}
                </p>

                <div className="mt-2 flex items-center gap-1.5 text-xs text-[#734855] dark:text-[#C596A3]">
                  <MapPin className="h-3.5 w-3.5 text-[#FF2442]" />
                  <span>{item.location}</span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#4B5563] dark:text-[#DEC2C9]">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {item.highlights.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#4B5563] dark:text-[#CFAFB8]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF2442]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#8F2841]/25 bg-[#6E1A30]/8 px-2.5 py-1 font-mono text-[10px] font-medium text-[#734855] dark:text-[#DEC2C9]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {item.certificatePdf && (
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={`${item.certificatePdf}#page=${item.featured ? 1 : 2}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#FF2442]/45 bg-[#FF2442]/10 px-3.5 py-1.5 text-xs font-medium text-[#FF2442] hover:bg-[#FF2442] hover:text-white transition"
                    >
                      <FileCheck2 className="h-3.5 w-3.5" />
                      {item.certificateLabel}
                    </a>
                    <span className="font-mono text-[10px] text-[#734855] dark:text-[#C596A3]">
                      {item.certificateRef}
                    </span>
                  </div>
                )}

                {isFeatured && (
                  <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#FF2442]/12 border border-[#FF2442]/30 px-3 py-1 text-[11px] font-medium text-[#FF2442]">
                    <Sparkles className="h-3 w-3" />
                    Current Featured Track
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>

        {/* Mobile / Tablet Vertical Stepper Timeline */}
        <div className="lg:hidden relative pl-7 space-y-8">
          <div className="absolute left-[11px] top-3 bottom-3 w-[2px] bg-[#6E1A30]/25">
            <motion.div
              style={{ scaleY: scrollYProgress, originY: 0 }}
              className="h-full w-full bg-[#FF2442] shadow-[0_0_10px_#FF2442]"
            />
          </div>

          {experiences.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`relative rounded-2xl border p-5 sm:p-6 ${
                item.featured
                  ? 'border-[#FF2442]/60 bg-white dark:bg-[#2F0F19] shadow-[0_14px_38px_rgba(255,36,66,0.16)]'
                  : 'border-[#8F2841]/25 bg-white dark:bg-[#240C13]'
              }`}
            >
              {/* Stepper Node */}
              <span
                className={`absolute -left-[25px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#FF2442] bg-[#FAF4F5] dark:bg-[#16080A] ${
                  item.featured ? 'shadow-[0_0_12px_#FF2442]' : ''
                }`}
              >
                <span className="h-2 w-2 rounded-full bg-[#FF2442]" />
              </span>

              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF2442]">
                  {item.type}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#734855] dark:text-[#C596A3]">
                  <Calendar className="h-3 w-3" />
                  {item.date}
                </span>
              </div>

              <h3 className="font-display text-lg sm:text-xl font-bold text-[#1F0B0E] dark:text-white leading-snug">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#734855] dark:text-[#C89BA7]">
                {item.organization}
              </p>
              <div className="mt-1.5 flex items-center gap-1.5 text-xs text-[#734855] dark:text-[#C596A3]">
                <MapPin className="h-3 w-3 text-[#FF2442]" />
                {item.location}
              </div>

              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#4B5563] dark:text-[#DEC2C9]">
                {item.summary}
              </p>

              <ul className="mt-3 space-y-1.5">
                {item.highlights.map((b, bIdx) => (
                  <li
                    key={bIdx}
                    className="flex items-start gap-2 text-xs text-[#4B5563] dark:text-[#CFAFB8]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF2442]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#8F2841]/25 bg-[#6E1A30]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#734855] dark:text-[#DEC2C9]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {item.certificatePdf && (
                <a
                  href={`${item.certificatePdf}#page=${item.featured ? 1 : 2}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#FF2442]/45 bg-[#FF2442]/10 px-3 py-1.5 text-[11px] font-medium text-[#FF2442]"
                >
                  <FileCheck2 className="h-3.5 w-3.5" />
                  {item.certificateLabel}
                </a>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
