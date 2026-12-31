import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDownRight,
  Award,
  Code2,
  GraduationCap,
  Layers,
  Mail,
  MessageCircle,
  Sparkles,
  Star,
} from 'lucide-react';
import { profileData } from '../data/portfolioData';

const floatingChips = [
  {
    id: 'degree',
    label: 'AI & Data Science',
    href: '#experience',
    icon: GraduationCap,
    pos: 'left-[4%] xl:left-[7%] top-[53%]',
    rot: '-6deg',
    scale: 'scale-90 opacity-85',
    delay: '0s',
    accent: true,
  },
  {
    id: 'contact',
    label: 'Contact',
    href: '#contact',
    icon: Mail,
    pos: 'left-[10%] xl:left-[14%] top-[63%]',
    rot: '-4deg',
    scale: 'scale-95 opacity-92',
    delay: '0.8s',
  },
  {
    id: 'projects',
    label: 'Projects',
    href: '#projects',
    icon: Layers,
    pos: 'left-[20%] xl:left-[24%] top-[73%]',
    rot: '-3deg',
    scale: 'scale-105 opacity-100',
    delay: '1.4s',
  },
  {
    id: 'skills',
    label: 'Skills',
    href: '#skills',
    icon: Code2,
    pos: 'right-[5%] xl:right-[9%] top-[58%]',
    rot: '5deg',
    scale: 'scale-90 opacity-85',
    delay: '0.5s',
  },
  {
    id: 'certifications',
    label: 'Certificates',
    href: '#certifications',
    icon: Award,
    pos: 'right-[15%] xl:right-[19%] top-[69%]',
    rot: '4deg',
    scale: 'scale-105 opacity-100',
    delay: '1.1s',
  },
  {
    id: 'experience',
    label: 'Journey',
    href: '#experience',
    icon: Star,
    pos: 'right-[23%] xl:right-[26%] top-[79%]',
    rot: '3deg',
    scale: 'scale-95 opacity-92',
    delay: '1.8s',
  },
];

export default function Hero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = true;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const videoY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col items-center justify-end overflow-hidden pt-16 pb-10 px-4 sm:px-6 bg-[#FAF4F5] dark:bg-[#16080A]"
    >
      {/* Full-bleed Dark Red / Wine Red / Neon Red studio glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_72%_at_50%_38%,rgba(143,40,65,0.22)_0%,rgba(250,244,245,0)_74%)] dark:bg-[radial-gradient(ellipse_82%_74%_at_50%_36%,rgba(170,22,52,0.52)_0%,rgba(74,12,26,0.48)_44%,rgba(22,8,10,0.98)_82%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[34%] left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[min(92vw,780px)] rounded-full bg-[#FF2442]/16 dark:bg-[#FF2442]/22 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#FAF4F5] via-[#FAF4F5]/75 dark:from-[#16080A] dark:via-[#16080A]/86 to-transparent z-20"
      />

      {/* MAIN COMPOSITION: Giant full-width gradient Name + Seamless Video */}
      <div className="relative z-10 flex w-full max-w-[1600px] flex-1 flex-col items-center justify-center min-h-[480px] sm:min-h-[560px] lg:min-h-[620px]">
        {/* Giant edge-to-edge SAKTHIHARISH behind the portrait */}
        <motion.div
          style={{ y: wordmarkY }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[29%] sm:top-[26%] lg:top-[24%] flex items-center justify-center select-none z-0"
        >
          <span className="hero-reference-wordmark font-display font-extrabold uppercase leading-[0.88] tracking-[-0.02em] text-[clamp(2.85rem,12.2vw,12.6rem)] whitespace-nowrap">
            {profileData.wordmark}
          </span>
        </motion.div>

        {/* Instant Seamless Video (NO border box, NO opacity wait, ALL 4 edges feathered + wine-red tint grade) */}
        <motion.div
          style={{ y: videoY }}
          className="relative z-10 mt-2 sm:mt-4 flex items-end justify-center w-[300px] sm:w-[390px] md:w-[440px] lg:w-[470px] h-[410px] sm:h-[500px] md:h-[550px] lg:h-[590px]"
        >
          {!videoFailed ? (
            <div className="hero-portrait-mask relative h-full w-full">
              <video
                ref={videoRef}
                src={profileData.assets.heroVideo}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                fetchPriority="high"
                onError={() => setVideoFailed(true)}
                className="hero-video-grade h-full w-full object-cover object-[50%_14%] scale-[1.06]"
              />
              {/* Subtle Wine-Red color-wash shifts cold gray studio haze straight into our Dark/Wine Red theme */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_70%_at_50%_40%,rgba(255,36,66,0.06)_0%,rgba(92,16,36,0.58)_68%,rgba(22,8,10,0.94)_100%)] mix-blend-color"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_56%_64%_at_50%_40%,transparent_44%,rgba(22,8,10,0.88)_86%,rgba(22,8,10,1)_100%)]"
              />
            </div>
          ) : (
            <div className="flex h-[320px] w-[280px] flex-col items-center justify-center rounded-3xl border border-[#8F2841]/35 bg-[#260D14]/85 p-8 text-center">
              <Sparkles className="h-10 w-10 text-[#FF2442] mb-3" />
              <p className="font-display text-xl font-bold text-white">
                {profileData.shortName}
              </p>
            </div>
          )}
        </motion.div>

        {/* Desktop Floating Diagonal Pills Around Portrait */}
        <div className="hidden lg:block pointer-events-none absolute inset-0 z-25">
          {floatingChips.map((chip) => {
            const Icon = chip.icon;
            return (
              <a
                key={chip.id}
                href={chip.href}
                style={{
                  '--chip-rot': chip.rot,
                  animationDelay: chip.delay,
                }}
                className={`floating-diagonal-chip pointer-events-auto absolute ${chip.pos} ${chip.scale} inline-flex items-center gap-2 rounded-full border backdrop-blur-xl px-4 py-2 text-xs font-medium tracking-wide transition-all duration-200 hover:scale-110 hover:!opacity-100 hover:border-[#FF2442] hover:shadow-[0_0_24px_rgba(255,36,66,0.5)] ${
                  chip.accent
                    ? 'border-[#FF2442]/65 bg-[#3A111D]/82 text-white shadow-[0_8px_28px_rgba(255,36,66,0.28)]'
                    : 'border-[#8F2841]/55 bg-[#260D14]/78 text-[#F6E6EA] shadow-[0_10px_28px_rgba(0,0,0,0.38)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5 text-[#FF2442] shrink-0" />
                <span className="whitespace-nowrap">{chip.label}</span>
              </a>
            );
          })}
        </div>
      </div>

      {/* Bottom Centered Role Headline & Subtle Degree Tag + Compact CTAs */}
      <div className="relative z-30 -mt-12 sm:-mt-16 flex max-w-3xl flex-col items-center text-center">
        <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#1F0B0E] dark:text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.65)]">
          AI &amp; Product Development Intern
        </h1>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm">
          <span className="font-medium text-[#734855] dark:text-[#DEC2C9]">
            Generative AI &amp; Full-Stack Builder
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-[#FF2442] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow-[0_0_16px_rgba(255,36,66,0.45)]">
            <GraduationCap className="h-3 w-3" />
            {profileData.degree}
          </span>
        </div>

        {/* Mobile / Tablet Quick Chips */}
        <div className="mt-4 flex lg:hidden flex-wrap items-center justify-center gap-2">
          {floatingChips.slice(0, 5).map((chip) => {
            const Icon = chip.icon;
            return (
              <a
                key={chip.id}
                href={chip.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#8F2841]/45 bg-white/80 dark:bg-[#260D14]/85 px-3 py-1 text-[11px] font-medium text-[#1F0B0E] dark:text-[#F6E6EA] backdrop-blur-md"
              >
                <Icon className="h-3 w-3 text-[#FF2442]" />
                {chip.label}
              </a>
            );
          })}
        </div>

        {/* Compact action row */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          <a
            href="#projects"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FF2442] px-5 py-2 text-xs font-semibold text-white shadow-[0_8px_24px_rgba(255,36,66,0.42)] transition hover:brightness-110 active:scale-[0.98]"
          >
            Explore Projects
            <ArrowDownRight className="h-3.5 w-3.5" />
          </a>

          <a
            href={profileData.links.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#8F2841]/50 bg-white/80 dark:bg-[#260D14]/85 px-4 py-2 text-xs font-medium text-[#1F0B0E] dark:text-[#F6E6EA] backdrop-blur-md transition hover:border-[#FF2442] hover:text-[#FF2442]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#FF2442]" />
            WhatsApp Call
          </a>
        </div>
      </div>
    </section>
  );
}
