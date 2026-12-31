import { useRef, useState } from 'react';
import { motion, Reorder, useScroll, useTransform } from 'framer-motion';
import { Cpu, GripVertical, RotateCcw } from 'lucide-react';
import { defaultFocusOrder, profileData, skillsData } from '../data/portfolioData';

export default function Skills() {
  const sectionRef = useRef(null);
  const [activeSkill, setActiveSkill] = useState(skillsData[0]);
  const [focusOrder, setFocusOrder] = useState(defaultFocusOrder);
  const [chairVideoFailed, setChairVideoFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 82%', 'end 52%'],
  });

  const pathLength = useTransform(scrollYProgress, [0, 0.85], [0.05, 1]);
  const videoY = useTransform(scrollYProgress, [0, 1], [32, -26]);
  const videoScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.94, 1, 1.02]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#FAF4F5] dark:bg-[#16080A] overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#8F2841]/30 bg-white/75 dark:bg-[#260D14]/80 px-3.5 py-1 mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF2442]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#734855] dark:text-[#C596A3]">
              Scene 02 · Technical Stack &amp; Focus
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1F0B0E] dark:text-white">
            Tools wired around real delivery
          </h2>
          <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-[#734855] dark:text-[#C596A3]">
            Hover or tap any badge to inspect how it fits in production. Reorder my focus card below to match your team&apos;s priority.
          </p>
        </div>

        {/* Main Row: Chair Working Video (Scroll Reveal) + Core Skills Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-8">
          {/* Scene 02: Sitting in chair working on laptop */}
          {!chairVideoFailed && (
            <motion.div
              style={{ y: videoY, scale: videoScale }}
              className="lg:col-span-5 relative overflow-hidden rounded-3xl border border-[#8F2841]/35 bg-[#16080A] min-h-[340px] sm:min-h-[420px] shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
            >
              <video
                src={profileData.assets.skillsVideo}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                onError={() => setChairVideoFailed(true)}
                className="hero-video-grade h-full w-full object-cover object-center scale-[1.03]"
              />
              {/* Wine-Red studio blend */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_78%_at_50%_40%,rgba(255,36,66,0.05)_0%,rgba(92,16,36,0.52)_72%,rgba(22,8,10,0.92)_100%)] mix-blend-color" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_82%_82%_at_50%_40%,transparent_48%,rgba(22,8,10,0.85)_100%)]" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#16080A] via-[#16080A]/65 to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF2442]/45 bg-[#16080A]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF2442] backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF2442] animate-pulse" />
                    Building Mode
                  </span>
                  <p className="mt-2 font-display text-lg font-bold text-white">
                    Deep focus at the desk
                  </p>
                  <p className="font-mono text-[10px] text-[#C596A3]">
                    AI workflows · Full-stack architecture · Android UI
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Glowing Tech Hub with scroll-triggered Neon Red connecting path */}
          <div
            className={`${
              chairVideoFailed ? 'lg:col-span-12' : 'lg:col-span-7'
            } relative flex flex-col justify-between rounded-3xl border border-[#8F2841]/25 bg-white/85 dark:bg-[#240C13]/92 p-6 sm:p-8 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.06)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.4)]`}
          >
            {/* Scroll-triggered SVG connecting circuit path */}
            <svg
              aria-hidden="true"
              viewBox="0 0 600 320"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
            >
              <motion.path
                d="M 40 70 C 180 70, 220 160, 300 160 C 380 160, 420 70, 560 70 M 40 250 C 180 250, 220 160, 300 160 C 380 160, 420 250, 560 250 M 300 20 L 300 300"
                fill="none"
                stroke="#FF2442"
                strokeWidth="1.8"
                strokeLinecap="round"
                style={{ pathLength }}
              />
            </svg>

            <div>
              {/* Glowing Center Core Indicator */}
              <div className="relative z-10 flex flex-col items-center text-center mb-6">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#FF2442]/60 bg-[#FF2442]/15 text-[#FF2442] shadow-[0_0_32px_rgba(255,36,66,0.35)]">
                  <Cpu className="h-7 w-7" />
                  <span className="absolute -inset-2 rounded-3xl border border-[#FF2442]/25 animate-pulse" />
                </div>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#734855] dark:text-[#C596A3]">
                  Core Stack · {skillsData.length} Technologies
                </p>
              </div>

              {/* Skill badges arranged cleanly around core */}
              <div className="relative z-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                {skillsData.map((skill) => {
                  const isSelected = activeSkill.name === skill.name;
                  return (
                    <motion.button
                      key={skill.name}
                      type="button"
                      whileHover={{ scale: 1.09, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      onMouseEnter={() => setActiveSkill(skill)}
                      onFocus={() => setActiveSkill(skill)}
                      onClick={() => setActiveSkill(skill)}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#FF2442] bg-[#FF2442] text-white shadow-[0_8px_24px_rgba(255,36,66,0.38)]'
                          : 'border-[#8F2841]/30 bg-white dark:bg-[#16080A] text-[#1F0B0E] dark:text-[#F6E6EA] hover:border-[#FF2442]/70'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isSelected ? 'bg-white' : 'bg-[#FF2442]'
                        }`}
                      />
                      {skill.name}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Active 1-line usage note */}
            <motion.div
              key={activeSkill.name}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
              className="relative z-10 mt-7 rounded-2xl border border-[#FF2442]/30 bg-[#FF2442]/8 dark:bg-[#16080A]/90 px-4 py-3.5 text-center"
            >
              <div className="flex items-center justify-center gap-2 mb-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF2442]">
                  {activeSkill.category}
                </span>
                <span className="h-1 w-1 rounded-full bg-[#6E1A30]" />
                <span className="text-xs font-semibold text-[#1F0B0E] dark:text-white">
                  {activeSkill.name}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#4B5563] dark:text-[#DEC2C9]">
                {activeSkill.note}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Interactive Drag-to-Sort Core Focus Card (Framer Motion Reorder) */}
        <div className="rounded-3xl border border-[#8F2841]/25 bg-white/85 dark:bg-[#240C13]/92 p-6 sm:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.06)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.4)]">
          <div className="flex items-start justify-between gap-3 mb-5">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF2442]">
                Drag-to-Sort
              </span>
              <h3 className="mt-1 font-display text-xl font-bold text-[#1F0B0E] dark:text-white">
                Prioritize my focus areas
              </h3>
              <p className="mt-1 text-xs text-[#734855] dark:text-[#C596A3]">
                Drag cards to rank what matters most for your role or project.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setFocusOrder(defaultFocusOrder)}
              title="Reset order"
              aria-label="Reset focus order"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#8F2841]/30 text-[#734855] dark:text-[#C596A3] hover:border-[#FF2442]/70 hover:text-[#FF2442] transition cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          <Reorder.Group
            axis="y"
            values={focusOrder}
            onReorder={setFocusOrder}
            className="space-y-2.5"
          >
            {focusOrder.map((item, idx) => (
              <Reorder.Item
                key={item.id}
                value={item}
                whileDrag={{
                  scale: 1.03,
                  boxShadow: '0 16px 38px rgba(255,36,66,0.28)',
                }}
                className="flex items-center gap-3 rounded-2xl border border-[#8F2841]/25 bg-[#FAF4F5] dark:bg-[#16080A] px-4 py-3.5 cursor-grab active:cursor-grabbing select-none transition-colors hover:border-[#FF2442]/55"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FF2442]/14 font-mono text-xs font-bold text-[#FF2442]">
                  {idx + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#1F0B0E] dark:text-white truncate">
                    {item.title}
                  </p>
                  <p className="font-mono text-[10px] text-[#734855] dark:text-[#C596A3] truncate">
                    {item.subtitle}
                  </p>
                </div>
                <GripVertical className="h-4 w-4 shrink-0 text-[#734855] dark:text-[#C596A3]" />
              </Reorder.Item>
            ))}
          </Reorder.Group>
        </div>
      </div>
    </section>
  );
}
