"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import PathFinderLoader from "./PathFinderLoader";

const MIN_DISPLAY_MS = 1100;
const FADE_OUT_MS = 500;
const MAX_DISPLAY_MS = 9000;

type LoaderPhase = "loading" | "exiting" | "hidden";

export default function SiteLoader() {
  const [phase, setPhase] = useState<LoaderPhase>("loading");
  const startedAtRef = useRef(Date.now());
  const finishTimerRef = useRef<number | null>(null);
  const hasFinishedRef = useRef(false);

  const finishLoader = useCallback(() => {
    if (hasFinishedRef.current) return;
    hasFinishedRef.current = true;

    const elapsed = Date.now() - startedAtRef.current;
    const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);

    finishTimerRef.current = window.setTimeout(() => {
      setPhase("exiting");
    }, remaining);
  }, []);

  useEffect(() => {
    const fallbackTimer = window.setTimeout(finishLoader, MAX_DISPLAY_MS);
    return () => {
      window.clearTimeout(fallbackTimer);
      if (finishTimerRef.current) window.clearTimeout(finishTimerRef.current);
    };
  }, [finishLoader]);

  useEffect(() => {
    if (phase === "hidden") {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "exiting") return;

    const timer = window.setTimeout(() => {
      setPhase("hidden");
      document.body.style.overflow = "";
    }, FADE_OUT_MS);

    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === "hidden") return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#151d25] px-6 py-8 transition-opacity duration-500 ease-out md:px-0 md:py-0 ${
        phase === "exiting"
          ? "pointer-events-none opacity-0"
          : "opacity-100"
      }`}
      aria-live="polite"
      aria-busy={phase === "loading"}
    >
      <PathFinderLoader
        loop={false}
        pauseMs={250}
        onCycleComplete={finishLoader}
        className="w-full max-w-[min(100%,calc(100vh-4rem))] md:w-[min(38vh,420px)] md:max-w-none lg:w-[min(36vh,440px)] bg-[#151d25] p-0"
      />
    </div>
  );
}
