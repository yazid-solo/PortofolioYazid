import { useEffect, useMemo, useRef, useState } from "react";
import Header, { MotionMode, ThemeMode } from "@/components/Header";
import Toast from "@/components/Toast";
import { useLocalStorageState } from "@/hooks/useLocalStorage";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Projects from "@/sections/Projects";
import Skills from "@/sections/Skills";
import Journey from "@/sections/Journey";
import Certificates from "@/sections/Certificates";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";

function getSystemTheme(): ThemeMode {
  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)")?.matches ?? true;
  return prefersDark ? "dark" : "light";
}

function getDefaultTheme(): ThemeMode {
  try {
    const raw = localStorage.getItem("theme");
    if (!raw) return getSystemTheme();
    const parsed = JSON.parse(raw);
    return parsed === "light" ? "light" : "dark";
  } catch {
    return getSystemTheme();
  }
}

function getDefaultMotion(prefersReducedMotion: boolean): MotionMode {
  try {
    const raw = localStorage.getItem("motion");
    if (!raw) return prefersReducedMotion ? "off" : "on";
    const parsed = JSON.parse(raw);
    return parsed === "off" ? "off" : "on";
  } catch {
    return prefersReducedMotion ? "off" : "on";
  }
}

export default function App() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const [theme, setTheme] = useLocalStorageState<ThemeMode>("theme", useMemo(getDefaultTheme, []));
  const [motion, setMotion] = useLocalStorageState<MotionMode>(
    "motion",
    useMemo(() => getDefaultMotion(prefersReducedMotion), [prefersReducedMotion])
  );

  // sinkron dataset ke <html>
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.motion = motion;
  }, [motion]);

  // jika user prefers-reduced-motion aktif dan belum pernah set motion manual, otomatis off
  useEffect(() => {
    const hasManual = localStorage.getItem("motion") != null;
    if (prefersReducedMotion && !hasManual) setMotion("off");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReducedMotion]);

  // scroll reveal observer
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));

    if (motion === "off") {
      elements.forEach((el) => el.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => {
      if (!el.classList.contains("in")) io.observe(el);
    });

    return () => io.disconnect();
  }, [motion]);

  // toast
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimer = useRef<number | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastVisible(false), 3200);
  };

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  const toggleMotion = () => setMotion((m) => (m === "on" ? "off" : "on"));

  return (
    <>
      <a className="skip-link" href="#konten">
        Lewati ke konten utama
      </a>

      <Header
        theme={theme}
        motion={motion}
        onToggleTheme={toggleTheme}
        onToggleMotion={toggleMotion}
        onToast={showToast}
      />

      <main id="konten">
        <Hero motion={motion} onToggleMotion={toggleMotion} onToast={showToast} />
        <About />
        <Projects motion={motion} />
        <Skills />
        <Journey />
        <Certificates />
        <Contact onToast={showToast} />
        <Footer />
      </main>

      <Toast message={toastMsg} visible={toastVisible} />
    </>
  );
}
