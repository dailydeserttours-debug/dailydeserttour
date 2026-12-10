"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";

interface Chapter {
  id: string;
  image: string;
  alt: string;
  location: string;
  kicker: string;
  headline: [string, string];
  body: string;
  cta: { label: string; href: string };
}

const CHAPTER_DURATION_MS = 7500;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function HeroSlideshow({ chapters, title }: { chapters: Chapter[]; title: string }) {
  const [index, setIndex] = useState(0);
  // WCAG 2.2.2: auto-advancing content must be pausable. Hover/focus also hold the current chapter.
  const [userPaused, setUserPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  // Only the first slide's image loads up front; the rest wait until the page has finished loading
  // so they don't compete with the LCP image for bandwidth.
  const [loadRest, setLoadRest] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  useEffect(() => {
    if (document.readyState === "complete") {
      const t = setTimeout(() => setLoadRest(true), 0);
      return () => clearTimeout(t);
    }
    const onLoad = () => setLoadRest(true);
    window.addEventListener("load", onLoad);
    return () => window.removeEventListener("load", onLoad);
  }, []);

  useEffect(() => {
    if (reducedMotion || userPaused || interacting || chapters.length <= 1) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % chapters.length), CHAPTER_DURATION_MS);
    return () => clearInterval(id);
  }, [reducedMotion, userPaused, interacting, chapters.length]);

  const active = chapters[index];

  return (
    <section className="relative isolate flex min-h-[88svh] items-center overflow-hidden bg-night-900" style={{ minHeight: "680px" }}
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocus={() => setInteracting(true)}
      onBlur={() => setInteracting(false)}
    >
      {/* Photography */}
      {chapters.map((chapter, i) => (
        <div
          key={chapter.id}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-[1600ms] ease-in-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        >
          {(i === 0 || loadRest || i === index) && (
          <Image
            src={chapter.image}
            alt={chapter.alt}
            fill
            preload={i === 0}
            fetchPriority={i === 0 ? "high" : undefined}
            quality={80}
            sizes="100vw"
            className={`object-cover ${
              !reducedMotion && i === index ? "animate-[kenburns_9s_ease-out_forwards]" : ""
            }`}
          />
          )}
        </div>
      ))}

      {/* Legibility overlay — even darkening so centered text stays readable over any photo */}
      <div className="absolute inset-0 bg-night-900/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-night-900/85 via-night-900/25 to-night-900/20" />

      {/* Content */}
      <div className="relative mx-auto w-full max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <div key={active.id} className={reducedMotion ? "" : "animate-[fadein_700ms_ease-out]"}>
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-sand-100/95">{active.location}</p>

          <div className="mx-auto mt-6 max-w-2xl">
            {/* Stable page H1; the rotating slide copy below is decorative, not a heading. */}
            <h1 className="text-sm font-medium uppercase tracking-[0.2em] text-terracotta-400 sm:text-base">{title}</h1>
            <p className="mt-3 font-display text-4xl font-medium leading-[1.1] text-white sm:text-5xl lg:text-[3.4rem]">
              {active.headline[0]}
              <br />
              <span className="italic text-sand-100">{active.headline[1]}</span>
            </p>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-sand-100/85">{active.body}</p>

            <Link
              href={active.cta.href}
              className="mt-8 inline-flex items-center gap-3 border-b border-white/40 pb-1 text-sm font-medium uppercase tracking-[0.15em] text-white transition-colors hover:border-terracotta-400 hover:text-terracotta-300"
            >
              {active.cta.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Chapter navigator */}
        <div className="mx-auto mt-14 flex max-w-2xl items-center gap-4">
          <span className="text-xs tabular-nums tracking-widest text-sand-100/85">
            {String(index + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            aria-label={userPaused ? "Resume slideshow" : "Pause slideshow"}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 text-white hover:border-white/60"
          >
            {userPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          </button>
          <div className="flex flex-1 gap-2">
            {chapters.map((chapter, i) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show the ${chapter.kicker} chapter`}
                aria-current={i === index}
                className="group flex h-8 max-w-16 flex-1 items-center"
              >
                <span
                  className={`h-px w-full transition-colors duration-300 ${
                    i === index ? "bg-white" : "bg-white/25 group-hover:bg-white/50"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
