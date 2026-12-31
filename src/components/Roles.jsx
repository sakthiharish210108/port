import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Database, Gamepad2, Monitor, Sparkles } from 'lucide-react';
import { rolesData } from '../data/portfolioData';

const iconMap = {
  Sparkles,
  Monitor,
  Gamepad2,
  Database,
};

export default function Roles() {
  const stageRef = useRef(null);
  const [hoveredId, setHoveredId] = useState(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start 82%', 'center 48%'],
  });

  const spread = useTransform(scrollYProgress, [0, 1], [0.22, 1]);
  const centerGlow = useTransform(scrollYProgress, [0, 1], [0.3, 0.95]);

  return (
    <section
      id="roles"
      ref={stageRef}
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#FAF4F5] dark:bg-[#16080A] overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#8F2841]/30 bg-white/75 dark:bg-[#260D14]/80 px-3.5 py-1 mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF2442]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#734855] dark:text-[#C596A3]">
              Room of Screens
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1F0B0E] dark:text-white">
            One builder. Many roles.
          </h2>
          <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-[#734855] dark:text-[#C596A3]">
            Hover any screen on desktop — or swipe on mobile — to inspect how AI, interfaces, interactivity, and backend systems fit together.
          </p>
        </div>

        {/* Desktop Dark Circular Holographic Stage */}
        <div className="hidden lg:flex relative mx-auto h-[460px] w-full max-w-6xl items-center justify-center rounded-[2.5rem] border border-[#8F2841]/22 bg-[#16080A] overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.4)]">
          {/* Subtle atmospheric backdrop */}
          <motion.div
            style={{ opacity: centerGlow }}
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-[620px] rounded-full bg-[#FF2442]/16 blur-[100px]"
          />

          {/* Circular reflective floor rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 h-60 w-[860px] rounded-[50%] border border-[#FF2442]/30 bg-[radial-gradient(ellipse_at_center,rgba(255,36,66,0.22)_0%,rgba(21,21,22,0.85)_58%,transparent_80%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 left-1/2 -translate-x-1/2 h-40 w-[620px] rounded-[50%] border border-[#8F2841]/25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 h-24 w-[360px] rounded-[50%] border border-[#FF2442]/40 shadow-[0_0_24px_rgba(255,36,66,0.3)]"
          />

          {/* Floating holographic role screens fanning out on scroll */}
          <div className="relative z-10 flex h-full w-full items-center justify-center">
            {rolesData.map((role) => {
              const Icon = iconMap[role.icon] || Sparkles;
              const isHovered = hoveredId === role.id;
              return (
                <HolographicScreen
                  key={role.id}
                  role={role}
                  Icon={Icon}
                  spread={spread}
                  isHovered={isHovered}
                  isDimmed={hoveredId !== null && !isHovered}
                  onEnter={() => setHoveredId(role.id)}
                  onLeave={() => setHoveredId(null)}
                />
              );
            })}
          </div>

          {/* Center floor emblem */}
          <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#734855] dark:text-[#C596A3]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF2442] shadow-[0_0_8px_#FF2442]" />
            Interactive Role Stage
          </div>
        </div>

        {/* Mobile / Tablet Horizontal Swipe Gallery */}
        <div className="lg:hidden">
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar -mx-4 px-4">
            {rolesData.map((role) => {
              const Icon = iconMap[role.icon] || Sparkles;
              return (
                <article
                  key={role.id}
                  className="snap-center shrink-0 w-[82vw] max-w-[330px] rounded-2xl border border-[#FF2442]/30 bg-[#16080A] p-5 text-white shadow-[0_18px_42px_rgba(0,0,0,0.35)]"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF2442]/45 bg-[#FF2442]/15 text-[#FF2442]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF2442]">
                      Live Module
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-white">
                    {role.title}
                  </h3>
                  <p className="text-xs text-[#FF2442] mt-0.5">{role.subtitle}</p>
                  <p className="mt-3 text-xs leading-relaxed text-[#CFAFB8]">
                    {role.summary}
                  </p>

                  <div className="mt-4 rounded-xl border border-[#8F2841]/25 bg-[#260D14] px-3 py-2 font-mono text-[10px] text-[#FF7A8F] overflow-hidden text-ellipsis whitespace-nowrap">
                    $ {role.screenCode}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {role.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-full border border-[#8F2841]/30 bg-[#6E1A30]/12 px-2.5 py-0.5 font-mono text-[10px] text-[#E8CFD6]"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-1 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-[#734855] dark:text-[#C596A3]">
            Swipe to explore all 4 roles
          </p>
        </div>
      </div>
    </section>
  );
}

function HolographicScreen({ role, Icon, spread, isHovered, isDimmed, onEnter, onLeave }) {
  const x = useTransform(spread, (v) => role.offsetX * v);
  const y = useTransform(spread, (v) => role.offsetY * v);
  const rotate = useTransform(spread, (v) => role.angle * v);

  return (
    <motion.div
      style={{ x, y, rotate }}
      animate={{
        scale: isHovered ? 1.12 : isDimmed ? 0.94 : 1,
        opacity: isDimmed ? 0.62 : 1,
        zIndex: isHovered ? 30 : 10,
      }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      onClick={() => {
        if (role.href) {
          document.querySelector(role.href)?.scrollIntoView({ behavior: 'smooth' });
        }
      }}
      tabIndex={0}
      className="group absolute w-[252px] rounded-2xl border border-[#FF2442]/40 bg-[#240C13]/90 p-5 backdrop-blur-xl outline-none cursor-pointer transition-shadow duration-300 shadow-[0_18px_50px_rgba(0,0,0,0.55),0_0_24px_rgba(255,36,66,0.14)] hover:border-[#FF2442] hover:shadow-[0_24px_64px_rgba(0,0,0,0.68),0_0_36px_rgba(255,36,66,0.34)]"
    >
      {/* Top holographic bar */}
      <div className="flex items-center justify-between mb-3.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#FF2442]/45 bg-[#FF2442]/15 text-[#FF2442]">
          <Icon className="h-4.5 w-4.5" />
        </span>
        <div className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF2442]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#6E1A30]/60" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#6E1A30]/35" />
        </div>
      </div>

      <h3 className="font-display text-lg font-bold text-white leading-tight">
        {role.title}
      </h3>
      <p className="mt-1 text-[11px] font-medium text-[#FF2442]">{role.subtitle}</p>

      <p className="mt-3 text-xs leading-relaxed text-[#DEC2C9]">
        {role.summary}
      </p>

      {/* Code snippet strip */}
      <div className="mt-3.5 rounded-lg border border-[#FF2442]/25 bg-[#100507] px-2.5 py-2 font-mono text-[10px] text-[#FF7A8F] truncate">
        {role.screenCode}
      </div>

      {/* Capabilities */}
      <div className="mt-3.5 flex flex-wrap gap-1.5">
        {role.capabilities.map((cap) => (
          <span
            key={cap}
            className="rounded-full border border-[#8F2841]/35 bg-[#6E1A30]/12 px-2 py-0.5 font-mono text-[9.5px] text-[#F6E6EA]"
          >
            {cap}
          </span>
        ))}
      </div>

      {/* Subtle floor reflection tint beneath card */}
      <div className="pointer-events-none absolute -bottom-5 left-6 right-6 h-4 rounded-full bg-[#FF2442]/20 blur-md opacity-70 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
}
