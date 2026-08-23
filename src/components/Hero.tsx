import { IMG } from "../data";
import { useInView, useScramble } from "../hooks";
import { IconArrow, IconArrowDown, IconPeak } from "./icons";

const MARQUEE_WORDS = [
  "TIRICH MIR · 7,708 M",
  "KALASH VALLEYS",
  "SHANDUR POLO",
  "CHITRAL GOL",
  "APRICOT BLOSSOM",
  "BOON — WELCOME",
  "LOWARI TUNNEL",
  "SHIN CHAI",
];

export default function Hero() {
  const [ref, inView] = useInView<HTMLDivElement>(0.05);
  const coords = useScramble("35.7612° N — 71.7911° E", inView);
  const peak = useScramble("TIRICH MIR · 7,708 M", inView);

  return (
    <>
      <section id="top" className="relative min-h-[100svh] flex flex-col overflow-hidden">
        {/* backdrop */}
        <div className="absolute inset-0">
          <img
            src={IMG.hero}
            alt="The Tirich Mir massif above the Chitral valley at dusk"
            className="w-full h-full object-cover animate-kenburns"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-pine-950 via-pine-950/35 to-pine-950/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-pine-950/70 via-transparent to-transparent" />
        </div>

        {/* surveyor marks */}
        <div
          ref={ref}
          className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8 pt-24 md:pt-28 flex items-start justify-between font-mono text-[10px] md:text-[11px] tracking-[0.22em] text-pine-200 uppercase"
        >
          <span className="tabular-nums">{coords}</span>
          <span className="hidden sm:block tabular-nums text-apricot-300">{peak}</span>
          <span className="hidden md:block">DISTRICT CHITRAL · KPK</span>
        </div>

        {/* title block */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8 flex-1 flex flex-col justify-end pb-14 md:pb-16">
          <p className="font-mono text-[11px] tracking-[0.34em] uppercase text-apricot-300 mb-5">
            Hotel Bechan — a family inn since 1987
          </p>
          <h1 className="font-display text-paper leading-[0.98] tracking-tight">
            <span className={`mask-line ${inView ? "is-in" : ""} text-[clamp(3.4rem,10vw,8.5rem)] font-semibold`}>
              <span>Boon.</span>
            </span>
            <span
              className={`mask-line ${inView ? "is-in" : ""} text-[clamp(2rem,5.4vw,4.6rem)] font-light italic text-pine-100`}
            >
              <span style={{ transitionDelay: "140ms" }}>
                Come in — the valley does the rest.
              </span>
            </span>
          </h1>

          <div
            className={`mt-8 flex flex-col md:flex-row md:items-end md:justify-between gap-8 transition-all duration-1000 delay-500 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <p className="max-w-md text-[15px] leading-relaxed text-pine-100/90">
              Fourteen walnut-panelled rooms above the Chitral river, apricot orchards at the
              back door, and the highest peak of the Hindu Kush filling the east window.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#reserve"
                className="group inline-flex items-center gap-3 rounded-full bg-apricot-500 px-7 py-3.5 font-mono text-[11px] tracking-[0.2em] uppercase font-semibold text-pine-950 transition-all duration-300 hover:bg-apricot-400 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-apricot-500/25"
              >
                Reserve your nights
                <IconArrow className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#rooms"
                className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase text-paper"
              >
                <span className="u-slide pb-1">Wander the inn first</span>
                <IconArrowDown className="w-3.5 h-3.5 text-apricot-300 transition-transform duration-300 group-hover:translate-y-1" />
              </a>
            </div>
          </div>
        </div>

        {/* base metadata strip */}
        <div className="relative z-10 border-t border-paper/15 bg-pine-950/40 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-5 md:px-8 py-4 grid grid-cols-2 md:grid-cols-4 gap-y-2 gap-x-6 font-mono text-[10px] md:text-[11px] tracking-[0.2em] uppercase text-pine-200">
            <span>
              ELEV <span className="text-paper">1,128 M</span>
            </span>
            <span>
              ROOMS <span className="text-paper">14</span>
            </span>
            <span className="hidden md:block">
              SUNSET <span className="text-apricot-300">17:48 PKT</span>
            </span>
            <span className="text-right md:text-left animate-pulse">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-apricot-400 mr-2 align-middle" />
              Scroll — the valley opens
            </span>
          </div>
        </div>

        {/* scroll cue */}
        <div className="absolute bottom-24 right-6 md:right-10 z-10 hidden lg:flex flex-col items-center gap-3">
          <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-pine-300 [writing-mode:vertical-rl]">
            Scroll
          </span>
          <span className="block w-px h-14 bg-pine-200/40 overflow-hidden">
            <span className="block w-full h-full bg-apricot-400 animate-cue" />
          </span>
        </div>
      </section>

      {/* marquee band */}
      <div className="relative z-10 bg-apricot-500 text-pine-950 border-y border-pine-950/20 marquee-hover overflow-hidden">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center" aria-hidden={dup === 1}>
              {MARQUEE_WORDS.map((w) => (
                <span
                  key={`${dup}-${w}`}
                  className="flex items-center gap-5 px-5 py-3 font-mono text-[11px] md:text-xs tracking-[0.24em] font-semibold whitespace-nowrap"
                >
                  {w}
                  <IconPeak className="w-4 h-4 opacity-70" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
