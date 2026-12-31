import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Video,
  X,
} from 'lucide-react';
import {
  certificationsData,
  contactChips,
  experiences,
  profileData,
  projectsData,
  timelineStops,
} from '../data/portfolioData';

export default function Contact() {
  const [selectedChips, setSelectedChips] = useState([contactChips[0]]);
  const [timelineVal, setTimelineVal] = useState(4);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [suitVideoFailed, setSuitVideoFailed] = useState(false);

  const activeTimeline =
    timelineStops.find((s) => s.value === Number(timelineVal))?.label || '1 Month';

  const sliderPct = ((timelineVal - 1) / (timelineStops.length - 1)) * 100;

  useEffect(() => {
    if (!resumeOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setResumeOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [resumeOpen]);

  const toggleChip = (chip) => {
    setSelectedChips((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip]
    );
  };

  const mailtoHref = useMemo(() => {
    const targetEmail = profileData.links.email;
    const scope = selectedChips.length
      ? selectedChips.join(', ')
      : 'General Collaboration';
    const subject = `Project Inquiry: ${scope} (${activeTimeline})`;
    const body = [
      `Hi ${profileData.shortName},`,
      '',
      message.trim() || `I would love to discuss a ${scope} build.`,
      '',
      `Selected Scope: ${scope}`,
      `Estimated Timeline: ${activeTimeline}`,
      name.trim() ? `From: ${name.trim()}` : '',
      email.trim() ? `Reply Email: ${email.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `mailto:${targetEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }, [selectedChips, activeTimeline, name, email, message]);

  const whatsappHref = useMemo(() => {
    const scope = selectedChips.length
      ? selectedChips.join(', ')
      : 'General Collaboration';
    const text = [
      `Hi ${profileData.shortName},`,
      message.trim() || `I saw your portfolio and would like to discuss a ${scope} build.`,
      `Scope: ${scope}`,
      `Timeline: ${activeTimeline}`,
      name.trim() ? `Name: ${name.trim()}` : '',
      email.trim() ? `Email: ${email.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${profileData.links.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }, [selectedChips, activeTimeline, name, email, message]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.links.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = profileData.links.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const isPlaceholderUrl = (val) => val.startsWith('[');

  return (
    <>
      <section
        id="contact"
        className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#FAF4F5] dark:bg-[#16080A] overflow-x-clip"
      >
        <div className="mx-auto max-w-6xl">
          {/* Heading */}
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#8F2841]/30 bg-white/75 dark:bg-[#260D14]/80 px-3.5 py-1 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF2442]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#734855] dark:text-[#C596A3]">
                Connect
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1F0B0E] dark:text-white">
              Let&apos;s Talk
            </h2>
            <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-[#734855] dark:text-[#C596A3]">
              Pick what you&apos;re building, slide the timeline, and reach me straight on WhatsApp or Email.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Video-Call Style Connect Card */}
            <div className="lg:col-span-7 overflow-hidden rounded-3xl border border-[#8F2841]/28 bg-white dark:bg-[#240C13] shadow-[0_24px_64px_rgba(0,0,0,0.08)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.45)] flex flex-col">
              {/* Top call-bar chrome */}
              <div className="flex items-center justify-between border-b border-[#8F2841]/20 bg-[#FAF4F5]/80 dark:bg-[#16080A] px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FF2442]/15 text-[#FF2442]">
                    <Video className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#1F0B0E] dark:text-white">
                      Direct Brief · {profileData.shortName}
                    </p>
                    <p className="font-mono text-[10px] text-[#734855] dark:text-[#C596A3]">
                      {profileData.statusLabel}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF2442]/12 border border-[#FF2442]/30 px-2.5 py-1 font-mono text-[10px] text-[#FF2442]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF2442] animate-pulse" />
                  Ready
                </span>
              </div>

              <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
                <div className="space-y-6">
                  {/* Tappable Service Chips */}
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#734855] dark:text-[#C596A3] mb-3">
                      What are we building?
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {contactChips.map((chip) => {
                        const active = selectedChips.includes(chip);
                        return (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => toggleChip(chip)}
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                              active
                                ? 'border-[#FF2442] bg-[#FF2442] text-white shadow-[0_6px_18px_rgba(255,36,66,0.35)]'
                                : 'border-[#8F2841]/30 bg-transparent text-[#4B5563] dark:text-[#DEC2C9] hover:border-[#FF2442]/65'
                            }`}
                          >
                            {chip}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Interactive Range Slider for Project Timeline */}
                  <div>
                    <div className="flex items-center justify-between mb-2.5">
                      <label
                        htmlFor="timeline-slider"
                        className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#734855] dark:text-[#C596A3]"
                      >
                        Project Timeline
                      </label>
                      <span className="rounded-full bg-[#FF2442]/12 border border-[#FF2442]/30 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#FF2442]">
                        {activeTimeline}
                      </span>
                    </div>
                    <input
                      id="timeline-slider"
                      type="range"
                      min={1}
                      max={timelineStops.length}
                      step={1}
                      value={timelineVal}
                      onChange={(e) => setTimelineVal(Number(e.target.value))}
                      className="electric-slider w-full cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, #FF2442 0%, #FF2442 ${sliderPct}%, rgba(143,40,65,0.34) ${sliderPct}%, rgba(143,40,65,0.34) 100%)`,
                      }}
                    />
                    <div className="mt-1.5 flex justify-between font-mono text-[10px] text-[#734855] dark:text-[#C596A3]">
                      <span>1 Week</span>
                      <span>1 Month</span>
                      <span>3 Months</span>
                    </div>
                  </div>

                  {/* Float Label Form Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FloatField
                      id="contact-name"
                      label="Your Name"
                      value={name}
                      onChange={setName}
                    />
                    <FloatField
                      id="contact-email"
                      label="Your Email"
                      type="email"
                      value={email}
                      onChange={setEmail}
                    />
                  </div>

                  <div className="relative">
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder=" "
                      className="peer w-full rounded-2xl border border-[#8F2841]/35 bg-[#FAF4F5]/60 dark:bg-[#16080A] px-4 pt-6 pb-2.5 text-sm text-[#1F0B0E] dark:text-white outline-none transition focus:border-[#FF2442] resize-none"
                    />
                    <label
                      htmlFor="contact-message"
                      className="pointer-events-none absolute left-4 top-4 text-xs text-[#734855] dark:text-[#C596A3] transition-all peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[#FF2442] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[10px]"
                    >
                      Project details or role note
                    </label>
                  </div>
                </div>

                {/* Action row */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-full bg-[#FF2442] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(255,36,66,0.38)] transition hover:brightness-110 active:scale-[0.98]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Message on WhatsApp
                  </a>

                  <a
                    href={mailtoHref}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#8F2841]/35 bg-transparent px-4 py-2.5 text-xs font-medium text-[#1F0B0E] dark:text-[#F6E6EA] hover:border-[#FF2442]/70 hover:text-[#FF2442] transition"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Send Email
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#8F2841]/35 bg-transparent px-4 py-2.5 text-xs font-medium text-[#1F0B0E] dark:text-[#F6E6EA] hover:border-[#FF2442]/70 transition cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#FF2442]" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#734855] dark:text-[#C596A3]" />
                        Copy Email
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Scene 03 Suit-Adjust Video + Social Links & Resume */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {/* Scene 03: Executive Suit-Adjust Video Card */}
              {!suitVideoFailed && (
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="relative overflow-hidden rounded-3xl border border-[#FF2442]/35 bg-[#16080A] h-64 sm:h-72 shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
                >
                  <video
                    src={profileData.assets.suitAdjustVideo}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    onError={() => setSuitVideoFailed(true)}
                    className="hero-video-grade h-full w-full object-cover object-[50%_22%] scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_78%_at_50%_38%,rgba(255,36,66,0.05)_0%,rgba(92,16,36,0.52)_72%,rgba(22,8,10,0.92)_100%)] mix-blend-color" />
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_85%_at_50%_38%,transparent_48%,rgba(22,8,10,0.86)_100%)]" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#16080A] via-[#16080A]/65 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-2">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF2442]/45 bg-[#16080A]/80 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#FF2442] backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FF2442] animate-pulse" />
                        Scene 03 · Ready to Ship
                      </span>
                      <p className="mt-1.5 font-display text-base font-bold text-white">
                        Ready for your next build
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* WhatsApp Call & Direct Number Card */}
              <div className="rounded-3xl border border-[#FF2442]/40 bg-white dark:bg-[#240C13] p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF2442] text-white shadow-[0_0_16px_rgba(255,36,66,0.45)]">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:+${profileData.links.whatsappNumber}`}
                      className="inline-flex items-center gap-1 rounded-full border border-[#8F2841]/35 px-3 py-1 font-mono text-[10px] text-[#734855] dark:text-[#E8CFD6] hover:border-[#FF2442] hover:text-[#FF2442] transition"
                    >
                      <Phone className="h-3 w-3" />
                      Call
                    </a>
                    <a
                      href={profileData.links.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-[#FF2442] px-3 py-1 font-mono text-[10px] font-semibold text-white hover:brightness-110 transition"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#734855] dark:text-[#C596A3]">
                  WhatsApp &amp; Direct Call
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-[#1F0B0E] dark:text-white">
                  {profileData.links.whatsappDisplay}
                </p>
              </div>

              {/* Direct Email Card */}
              <div className="rounded-3xl border border-[#8F2841]/25 bg-white dark:bg-[#240C13] p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF2442]/14 text-[#FF2442]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="rounded-full border border-[#8F2841]/30 px-3 py-1 font-mono text-[10px] text-[#734855] dark:text-[#C596A3] hover:border-[#FF2442]/70 hover:text-[#FF2442] transition cursor-pointer"
                  >
                    {copiedEmail ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#734855] dark:text-[#C596A3]">
                  Email
                </p>
                <a
                  href={`mailto:${profileData.links.email}`}
                  className="mt-1 block font-mono text-xs sm:text-sm font-medium text-[#1F0B0E] dark:text-white hover:text-[#FF2442] transition break-all"
                >
                  {profileData.links.email}
                </a>
              </div>

              {/* LinkedIn Card */}
              <a
                href={
                  isPlaceholderUrl(profileData.links.linkedin)
                    ? '#contact'
                    : profileData.links.linkedin
                }
                target={isPlaceholderUrl(profileData.links.linkedin) ? undefined : '_blank'}
                rel={
                  isPlaceholderUrl(profileData.links.linkedin)
                    ? undefined
                    : 'noopener noreferrer'
                }
                className="group rounded-3xl border border-[#8F2841]/25 bg-white dark:bg-[#240C13] p-6 transition hover:border-[#FF2442]/60"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF2442]/14 text-[#FF2442]">
                    <Linkedin className="h-5 w-5" />
                  </span>
                  <ExternalLink className="h-4 w-4 text-[#734855] dark:text-[#C596A3] group-hover:text-[#FF2442] transition" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#1F0B0E] dark:text-white">
                  LinkedIn
                </h3>
                <p className="mt-1 font-mono text-xs text-[#734855] dark:text-[#C596A3] truncate">
                  {profileData.links.linkedin}
                </p>
              </a>

              {/* GitHub Card */}
              <a
                href={
                  isPlaceholderUrl(profileData.links.github)
                    ? '#contact'
                    : profileData.links.github
                }
                target={isPlaceholderUrl(profileData.links.github) ? undefined : '_blank'}
                rel={
                  isPlaceholderUrl(profileData.links.github)
                    ? undefined
                    : 'noopener noreferrer'
                }
                className="group rounded-3xl border border-[#8F2841]/25 bg-white dark:bg-[#240C13] p-6 transition hover:border-[#FF2442]/60"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF2442]/14 text-[#FF2442]">
                    <Github className="h-5 w-5" />
                  </span>
                  <ExternalLink className="h-4 w-4 text-[#734855] dark:text-[#C596A3] group-hover:text-[#FF2442] transition" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#1F0B0E] dark:text-white">
                  GitHub
                </h3>
                <p className="mt-1 font-mono text-xs text-[#734855] dark:text-[#C596A3] truncate">
                  {profileData.links.github}
                </p>
              </a>

              {/* Inline Resume Preview Trigger */}
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="group flex-1 rounded-3xl border border-[#FF2442]/45 bg-[#FF2442]/10 dark:bg-[#34111C] p-6 text-left transition hover:border-[#FF2442] hover:shadow-[0_14px_38px_rgba(255,36,66,0.22)] cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF2442] text-white shadow-[0_0_16px_rgba(255,36,66,0.45)]">
                    <FileText className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF2442]">
                    Preview
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#1F0B0E] dark:text-white">
                  Inline Resume Summary
                </h3>
                <p className="mt-1 text-xs text-[#4B5563] dark:text-[#DEC2C9]">
                  Open a privacy-safe overview of experience, projects, and certifications right here.
                </p>
              </button>
            </div>
          </div>

          {/* Minimal Footer */}
          <footer className="mt-20 pt-8 border-t border-[#8F2841]/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#734855] dark:text-[#C596A3]">
            <p>
              © {new Date().getFullYear()} {profileData.fullName}. All rights reserved.
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em]">
              Direct WhatsApp · {profileData.links.whatsappDisplay}
            </p>
          </footer>
        </div>
      </section>

      {/* Copied Email Toast */}
      <AnimatePresence>
        {copiedEmail && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] flex items-center gap-2 rounded-full border border-[#FF2442]/45 bg-[#16080A] px-4 py-2 text-xs font-medium text-white shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
            role="status"
          >
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#FF2442]">
              <Check className="h-2.5 w-2.5 text-white" />
            </span>
            Copied!
          </motion.div>
        )}
      </AnimatePresence>

      {/* Inline Resume Preview Modal */}
      <AnimatePresence>
        {resumeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setResumeOpen(false)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Resume preview"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[86vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#8F2841]/35 bg-white dark:bg-[#240C13] p-6 sm:p-8 shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
            >
              <button
                type="button"
                onClick={() => setResumeOpen(false)}
                aria-label="Close resume preview"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#8F2841]/30 text-[#734855] dark:text-[#C596A3] hover:border-[#FF2442] hover:text-[#FF2442] transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF2442]">
                Resume Snapshot · Privacy Safe
              </span>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#1F0B0E] dark:text-white pr-10">
                {profileData.resumeSummary.headline}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#734855] dark:text-[#C596A3]">
                {profileData.resumeSummary.subheadline}
              </p>

              <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#4B5563] dark:text-[#DEC2C9]">
                {profileData.resumeSummary.summary}
              </p>

              <div className="mt-6">
                <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF2442] mb-2.5">
                  Experience
                </h4>
                <div className="space-y-2.5">
                  {experiences.map((exp) => (
                    <div
                      key={exp.id}
                      className="rounded-xl border border-[#8F2841]/20 bg-[#FAF4F5] dark:bg-[#16080A] p-3.5"
                    >
                      <p className="text-xs sm:text-sm font-semibold text-[#1F0B0E] dark:text-white">
                        {exp.title}
                      </p>
                      <p className="text-[11px] text-[#734855] dark:text-[#C596A3]">
                        {exp.organization} · {exp.date}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF2442] mb-2.5">
                  Production Systems ({projectsData.length})
                </h4>
                <ul className="space-y-2">
                  {profileData.resumeSummary.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-[#4B5563] dark:text-[#DEC2C9]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF2442]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF2442] mb-2.5">
                  Certifications ({certificationsData.length})
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {certificationsData.map((c) => (
                    <span
                      key={c.id}
                      className="rounded-full border border-[#8F2841]/25 bg-[#6E1A30]/10 px-2.5 py-1 text-[10px] text-[#4B5563] dark:text-[#E8CFD6]"
                    >
                      {c.title}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#8F2841]/20">
                <p className="font-mono text-[10px] text-[#734855] dark:text-[#C596A3]">
                  Personal phone &amp; private client names omitted.
                </p>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="rounded-full bg-[#FF2442] px-4 py-2 text-xs font-semibold text-white hover:brightness-110 transition cursor-pointer"
                >
                  Print / Save PDF
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function FloatField({ id, label, value, onChange, type = 'text' }) {
  return (
    <div className="relative">
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder=" "
        className="peer w-full rounded-2xl border border-[#8F2841]/35 bg-[#FAF4F5]/60 dark:bg-[#16080A] px-4 pt-5 pb-2 text-sm text-[#1F0B0E] dark:text-white outline-none transition focus:border-[#FF2442]"
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-3.5 text-xs text-[#734855] dark:text-[#C596A3] transition-all peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-[#FF2442] peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[10px]"
      >
        {label}
      </label>
    </div>
  );
}
