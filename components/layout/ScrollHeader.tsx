"use client";

import { useEffect, useState } from "react";

/** Distance scrolled (px) before the header turns into the compact floating bar. */
const THRESHOLD = 24;

/**
 * Header shell that shrinks into a floating, rounded bar once the page is scrolled.
 * Only the scrolled flag lives on the client; the navigation itself is rendered
 * on the server and passed in as children. Styles key off data-scrolled, so
 * children can react with `group-data-[scrolled=true]/header:` variants.
 */
export function ScrollHeader({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > THRESHOLD);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    // The outer band keeps a fixed height so the page never jumps; it lets clicks through around the bar.
    <header className="pointer-events-none sticky top-0 z-40 h-[4.5rem] lg:h-20">
      <div
        data-scrolled={scrolled}
        className="group/header pointer-events-auto relative mx-auto w-full max-w-full rounded-none border border-transparent border-b-line bg-white/95 backdrop-blur-lg transition-all duration-300 ease-out supports-[backdrop-filter]:bg-white/80 motion-reduce:transition-none data-[scrolled=true]:mt-2 data-[scrolled=true]:w-[calc(100%-1.5rem)] data-[scrolled=true]:max-w-6xl data-[scrolled=true]:rounded-2xl data-[scrolled=true]:border-line data-[scrolled=true]:bg-white/90 data-[scrolled=true]:shadow-lg data-[scrolled=true]:shadow-navy/10"
      >
        {children}
      </div>
    </header>
  );
}
