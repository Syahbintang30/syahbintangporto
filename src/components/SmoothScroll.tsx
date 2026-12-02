"use client";

import Lenis from "lenis";
import Snap from "lenis/snap";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

const easeInOutQuart = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);

/** Glide to a section on the home page. Returns false if the section isn't on this page. */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  const onArrive = () => {
    if (id !== "contact") return;
    // brief spotlight on the email so the eye lands on the next step
    document.getElementById("contact-email")?.animate(
      [
        { textShadow: "0 0 0 transparent", transform: "translateY(0)" },
        { textShadow: "0 0 28px rgba(250,204,21,0.55)", transform: "translateY(-3px)" },
        { textShadow: "0 0 0 transparent", transform: "translateY(0)" },
      ],
      { duration: 1400, easing: "ease-in-out" }
    );
  };
  if (window.__lenis) {
    window.__lenis.scrollTo(el, { offset: id === "home" ? 0 : -72, duration: 1.6, easing: easeInOutQuart, onComplete: onArrive });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
    setTimeout(onArrive, 900);
  }
  return true;
}

/**
 * Heavier, eased scrolling (Lenis). On desktop each project card in Work is a soft
 * stopping point, so a fast scroll eases to a halt on the nearest project.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.075, // lower = heavier, more glide
      wheelMultiplier: 0.9,
      smoothWheel: true,
      anchors: { offset: -72 },
      autoRaf: true,
    });
    window.__lenis = lenis;

    // hold the page still while the loading screen is up
    const html = document.documentElement;
    const syncLoading = () => (html.classList.contains("is-loading") ? lenis.stop() : lenis.start());
    syncLoading();
    const mo = new MutationObserver(syncLoading);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });

    setLenis(lenis);

    return () => {
      mo.disconnect();
      lenis.destroy();
      delete window.__lenis;
      setLenis(null);
    };
  }, []);

  // soft "brakes" on each project card (desktop only); re-registered per page
  useEffect(() => {
    if (!lenis || !window.matchMedia("(min-width: 1024px)").matches) return;
    const cards = document.querySelectorAll<HTMLElement>(".snap-project");
    if (!cards.length) return;
    const snap = new Snap(lenis, { type: "proximity", duration: 1.1, debounce: 160 });
    const removers = Array.from(cards, (el) => snap.addElement(el, { align: ["center"] }));
    return () => {
      removers.forEach((r) => r());
      snap.destroy();
    };
  }, [lenis, pathname]);

  return null;
}
