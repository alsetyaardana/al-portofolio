"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { PostMeta } from "@/lib/blog";
import {
  type Book,
  externalLinks,
  getTopPicks,
  hub,
  projects,
  t,
} from "@/content/data";
import { AuthorshipBadge, LangBadge } from "./BlogBadges";
import { Footer } from "./Footer";
import { IdeaSparkIllustration } from "./IdeaSparkIllustration";
import { useLanguage } from "./LanguageProvider";
import { Nav } from "./Nav";

const topPicks = getTopPicks(projects);

function SignalTopologyBackdrop() {
  const paths = [
    "M 140 70 L 320 70 L 400 150 L 640 150",
    "M 190 250 L 350 250 L 430 170 L 720 170",
    "M 460 30 L 460 120 L 560 210 L 800 210",
    "M 590 300 L 670 220 L 850 220",
  ];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 900 330"
      fill="none"
      className="pointer-events-none absolute right-0 top-0 h-full w-full opacity-45 [mask-image:radial-gradient(ellipse_at_75%_45%,black,transparent_72%)]"
    >
      {paths.map((d, i) => (
        <g key={d}>
          <path d={d} stroke="var(--border-strong)" strokeWidth="1" />
          <motion.path
            d={d}
            stroke={i % 2 === 0 ? "var(--accent)" : "var(--signal)"}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="48 260"
            initial={{ strokeDashoffset: 308 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{
              duration: 4.5 + i * 0.8,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.4,
            }}
          />
        </g>
      ))}
      {[
        [320, 70],
        [400, 150],
        [640, 150],
        [350, 250],
        [560, 210],
        [800, 210],
      ].map(([cx, cy], idx) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r="3" fill="var(--surface)" stroke="var(--signal)" strokeWidth="1.5" />
          <motion.circle
            cx={cx}
            cy={cy}
            r="7"
            stroke="var(--accent)"
            strokeWidth="1"
            initial={{ opacity: 0.6, scale: 0.6 }}
            animate={{ opacity: [0.6, 0, 0.6], scale: [0.7, 1.8, 0.7] }}
            transition={{ duration: 3.2, repeat: Infinity, delay: idx * 0.5 }}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          />
        </g>
      ))}
    </svg>
  );
}

function SpotlightCard({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  function handleMouseLeave() {
    mouseX.set(-300);
    mouseY.set(-300);
  }

  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(46, 107, 255, 0.11), transparent 70%)`;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.5, delay, ease: [0.2, 0.7, 0.3, 1] }}
      className={`group relative overflow-hidden rounded-xl border border-border bg-surface p-7 transition-colors duration-300 hover:border-border-strong ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlight }}
      />
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </motion.div>
  );
}

export function HubHomeClient({
  latestPosts,
  totalPosts,
  featuredBook,
}: {
  latestPosts: PostMeta[];
  totalPosts: number;
  featuredBook: Book | null;
}) {
  const { lang } = useLanguage();
  const [slideIdx, setSlideIdx] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const heroX = useMotionValue(-400);
  const heroY = useMotionValue(-400);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % topPicks.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, []);

  function handleHeroMove(e: React.MouseEvent<HTMLElement>) {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    heroX.set(e.clientX - rect.left);
    heroY.set(e.clientY - rect.top);
  }

  const heroGlow = useMotionTemplate`radial-gradient(560px circle at ${heroX}px ${heroY}px, rgba(46, 107, 255, 0.12), transparent 65%)`;
  const activeProject = topPicks[slideIdx];
  const headlineParts = hub.headlineLines[lang];

  return (
    <>
      <Nav />

      <main className="flex-1">
        {/* Clean Hook Hero */}
        <section
          id="top"
          ref={heroRef}
          onMouseMove={handleHeroMove}
          className="relative overflow-hidden py-16 md:py-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
            style={{
              backgroundImage:
                "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: heroGlow }}
          />
          <SignalTopologyBackdrop />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-1/2 h-[380px] w-[380px] -translate-y-1/2 translate-x-1/4 rounded-full opacity-[0.12] blur-[120px]"
            style={{ backgroundColor: "var(--accent)" }}
          />

          <div className="relative mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 px-8 md:grid-cols-[1.15fr_0.85fr]">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.2, 0.7, 0.3, 1] }}
                className="mb-3 font-body text-base font-medium text-text-dim md:text-lg"
              >
                Alindra Setya Ardana
              </motion.p>

              <h1 className="mb-6 font-display text-3xl font-semibold leading-[1.12] tracking-tight md:text-5xl">
                {headlineParts.map((line, i) => (
                  <motion.span
                    key={line}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.08 + i * 0.09,
                      duration: 0.65,
                      ease: [0.2, 0.7, 0.3, 1],
                    }}
                    className={`block ${i === headlineParts.length - 1 ? "text-signal" : ""}`}
                  >
                    {line}
                  </motion.span>
                ))}
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38, duration: 0.55 }}
                className="max-w-[54ch] text-[15.5px] leading-relaxed text-text-dim"
              >
                {t(hub.lead, lang)}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.65, ease: [0.2, 0.7, 0.3, 1] }}
            >
              <IdeaSparkIllustration />
            </motion.div>
          </div>

          {/* Subtle Animated Signal Line */}
          <div aria-hidden="true" className="relative mt-16 h-px w-full bg-border">
            <motion.div
              initial={{ x: "-20%" }}
              animate={{ x: "120%" }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 h-px w-48 bg-gradient-to-r from-transparent via-accent to-transparent"
            />
          </div>
        </section>

        {/* Clean 2x2 Hub Portals */}
        <section className="pb-20 pt-4 md:pb-24">
          <div className="mx-auto max-w-5xl px-8">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {/* 01 · Proyek */}
              <SpotlightCard delay={0.05}>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-widest text-signal">
                    {t(hub.cards.proyekKicker, lang)}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {topPicks.map((p, idx) => (
                      <button
                        key={p.slug}
                        type="button"
                        onClick={() => setSlideIdx(idx)}
                        aria-label={`Preview ${t(p.title, lang)}`}
                        className={`h-1 rounded-full transition-all ${
                          idx === slideIdx
                            ? "w-4 bg-accent"
                            : "w-1.5 bg-border-strong hover:bg-text-faint"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <h2 className="mb-2 font-display text-2xl font-semibold">
                  {t(hub.cards.proyekTitle, lang)}
                </h2>
                <p className="mb-6 text-sm leading-relaxed text-text-dim">
                  {t(hub.cards.proyekDesc, lang)}
                </p>

                {/* Minimal Cycling Highlight */}
                <div className="mb-6 border-t border-border/80 pt-4">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeProject.slug}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.3 }}
                      className="flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-display text-sm font-medium text-text">
                          {t(activeProject.title, lang)}
                        </p>
                        <p className="truncate font-mono text-[11px] text-text-faint">
                          {activeProject.tags}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-[10.5px] uppercase tracking-wider text-signal">
                        {t(activeProject.status, lang)}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-auto">
                  <Link
                    href={externalLinks.proyek}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent hover:underline"
                  >
                    <span>
                      {t(hub.cards.proyekCta, lang)} ({projects.length})
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </SpotlightCard>

              {/* 02 · Blog */}
              <SpotlightCard delay={0.1}>
                <span className="mb-3 font-mono text-xs uppercase tracking-widest text-signal">
                  {t(hub.cards.blogKicker, lang)}
                </span>

                <h2 className="mb-2 font-display text-2xl font-semibold">
                  {t(hub.cards.blogTitle, lang)}
                </h2>
                <p className="mb-5 text-sm leading-relaxed text-text-dim">
                  {t(hub.cards.blogDesc, lang)}
                </p>

                <div className="mb-6 divide-y divide-border/70 border-t border-border/80">
                  {latestPosts.map((post) => (
                    <Link
                      key={post.slug}
                      href={`/blog/${post.slug}`}
                      className="group/post flex items-center justify-between gap-3 py-2.5 transition-colors"
                    >
                      <span className="truncate text-sm text-text transition-colors group-hover/post:text-signal">
                        {post.title}
                      </span>
                      <span className="flex shrink-0 items-center gap-1.5">
                        <LangBadge postLang={post.lang} />
                        <AuthorshipBadge authorship={post.authorship} lang={lang} />
                      </span>
                    </Link>
                  ))}
                </div>

                <div className="mt-auto">
                  <Link
                    href={externalLinks.blog}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent hover:underline"
                  >
                    <span>
                      {t(hub.cards.blogCta, lang)} ({totalPosts})
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </SpotlightCard>

              {/* 03 · Buku */}
              <SpotlightCard delay={0.15}>
                <span className="mb-3 font-mono text-xs uppercase tracking-widest text-signal">
                  {t(hub.cards.bukuKicker, lang)}
                </span>

                {featuredBook ? (
                  <div className="mb-5 flex items-start gap-4">
                    <motion.div
                      whileHover={{ y: -3, scale: 1.03 }}
                      transition={{ type: "spring", stiffness: 260, damping: 20 }}
                      className="relative h-24 w-[68px] shrink-0 overflow-hidden rounded border border-border-strong"
                    >
                      <Image
                        src={featuredBook.cover.src}
                        alt={featuredBook.cover.alt}
                        fill
                        sizes="68px"
                        unoptimized={featuredBook.cover.src.startsWith("/api/")}
                        className="object-cover"
                      />
                    </motion.div>
                    <div>
                      <h2 className="mb-1.5 font-display text-xl font-semibold leading-snug">
                        {t(featuredBook.title, lang)}
                      </h2>
                      <p className="text-sm leading-relaxed text-text-dim">
                        {t(hub.cards.bukuDesc, lang)}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="mb-5">
                    <h2 className="mb-1.5 font-display text-xl font-semibold leading-snug">
                      {t(hub.cards.bukuTitle, lang)}
                    </h2>
                    <p className="text-sm leading-relaxed text-text-dim">
                      {t(hub.cards.bukuDesc, lang)}
                    </p>
                  </div>
                )}

                <div className="mt-auto">
                  <Link
                    href={externalLinks.buku}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent hover:underline"
                  >
                    <span>{t(hub.cards.bukuCta, lang)}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </SpotlightCard>

              {/* 04 · About Me & Kontak */}
              <SpotlightCard delay={0.2}>
                <span className="mb-3 font-mono text-xs uppercase tracking-widest text-signal">
                  {t(hub.cards.aboutKicker, lang)}
                </span>

                <h2 className="mb-2 font-display text-2xl font-semibold">
                  {t(hub.cards.aboutTitle, lang)}
                </h2>
                <p className="mb-6 text-sm leading-relaxed text-text-dim">
                  {t(hub.cards.aboutDesc, lang)}
                </p>

                <div className="mt-auto flex flex-wrap items-center gap-5">
                  <Link
                    href={externalLinks.about}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent hover:underline"
                  >
                    <span>{t(hub.cards.aboutCta, lang)}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={externalLinks.kontak}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-text-dim transition-colors hover:text-signal"
                  >
                    <span>{t(hub.cards.contactCta, lang)}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
