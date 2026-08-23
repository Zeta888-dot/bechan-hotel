import { useEffect, useState } from "react";
import { NAV_LINKS } from "../data";
import { useClock } from "../hooks";
import { IconMenu, IconPeak, IconX } from "./icons";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const clock = useClock();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-pine-950/92 backdrop-blur-md border-b border-pine-800/70 py-2.5"
            : "bg-transparent py-4"
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 md:px-8 flex items-center justify-between gap-4">
          {/* wordmark */}
          <a href="#top" className="group flex items-center gap-2.5" aria-label="Hotel Bechan — back to top">
            <span className="grid place-items-center w-9 h-9 rounded-md bg-apricot-500 text-pine-950 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
              <IconPeak className="w-5 h-5" />
            </span>
            <span className="leading-none">
              <span className="block font-display font-semibold text-lg tracking-tight text-paper">
                Bechan
              </span>
              <span className="block font-mono text-[9px] tracking-[0.28em] text-pine-300 mt-1">
                HOTEL · CHITRAL
              </span>
            </span>
          </a>

          {/* desktop links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="u-slide font-mono text-[11px] tracking-[0.18em] uppercase text-pine-100 hover:text-apricot-300 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <span className="hidden md:block font-mono text-[10px] tracking-[0.2em] text-pine-300 tabular-nums">
              CHITRAL <span className="text-apricot-300">{clock}</span> PKT
            </span>
            <a
              href="#reserve"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-apricot-500 bg-apricot-500 px-5 py-2 font-mono text-[11px] tracking-[0.18em] uppercase text-pine-950 font-semibold transition-all duration-300 hover:bg-apricot-400 hover:border-apricot-400 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-apricot-500/20"
            >
              Book a room
            </a>
            <button
              type="button"
              className="lg:hidden text-paper p-1.5 hover:text-apricot-300 transition-colors"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <IconMenu />
            </button>
          </div>
        </div>
        {/* reading progress */}
        <div className="absolute bottom-0 left-0 h-[2px] w-full bg-transparent">
          <div
            className="h-full bg-apricot-500 transition-[width] duration-150 ease-out"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </header>

      {/* mobile overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-pine-950/97 backdrop-blur-lg transition-all duration-500 lg:hidden ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4">
          <span className="font-mono text-[10px] tracking-[0.3em] text-pine-300 uppercase">Menu</span>
          <button
            type="button"
            className="text-paper p-1.5 hover:text-apricot-300 transition-colors"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <IconX />
          </button>
        </div>
        <nav className="px-8 pt-10 flex flex-col gap-2" aria-label="Mobile">
          {NAV_LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`font-display text-4xl md:text-5xl font-medium text-paper hover:text-apricot-300 hover:translate-x-3 transition-all duration-300 ${
                open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: open ? `${80 + i * 60}ms` : "0ms" }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#reserve"
            onClick={() => setOpen(false)}
            className={`mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-apricot-500 px-7 py-3.5 font-mono text-xs tracking-[0.2em] uppercase text-pine-950 font-semibold transition-all duration-500 ${
              open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: open ? "500ms" : "0ms" }}
          >
            Book a room
          </a>
          <p className="mt-10 font-mono text-[10px] tracking-[0.22em] text-pine-400 uppercase">
            Boon — the kettle is on · {clock} PKT
          </p>
        </nav>
      </div>
    </>
  );
}
