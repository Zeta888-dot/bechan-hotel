import { EXPERIENCES } from "../data";
import type { Experience } from "../data";
import { IconHouse, IconMallet, IconHorn, IconTeapot } from "./icons";
import Reveal from "./Reveal";

const ICONS = {
  house: IconHouse,
  mallet: IconMallet,
  horn: IconHorn,
  teapot: IconTeapot,
} as const;

const TONES: Record<Experience["tone"], string> = {
  paper: "bg-paper text-ink",
  apricot: "bg-apricot-400 text-pine-950",
  pine: "bg-pine-800 text-paper",
  kalash: "bg-kalash-500 text-paper",
};

const CHIP_TONES: Record<Experience["tone"], string> = {
  paper: "border-ink/20 text-ink/70",
  apricot: "border-pine-950/25 text-pine-950/75",
  pine: "border-paper/25 text-pine-200",
  kalash: "border-paper/30 text-paper/85",
};

export default function Experiences() {
  return (
    <section id="experiences" className="relative bg-pine-900 text-paper py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="max-w-2xl mb-16">
            <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-apricot-300">
              04 — Beyond the gate
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.02] font-semibold tracking-tight">
              Four ways to spend
              <em className="font-light text-pine-200"> a Chitrali day.</em>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-pine-200/85">
              We plan all of these ourselves — drivers, guides, packed walnut parathas. The
              cards below stack as you scroll; each one is a real day we have done a hundred
              times.
            </p>
          </div>
        </Reveal>

        {/* stacked pinned cards */}
        <div className="space-y-8 md:space-y-10">
          {EXPERIENCES.map((exp, i) => {
            const Icon = ICONS[exp.icon];
            return (
              <article
                key={exp.no}
                className="sticky"
                style={{ top: `${92 + i * 26}px` }}
              >
                <Reveal variant="scale">
                  <div
                    className={`${TONES[exp.tone]} rounded-lg border border-pine-950/10 shadow-[0_28px_60px_-18px_rgba(4,12,8,0.65)] px-7 py-8 md:px-12 md:py-10 grid md:grid-cols-[auto_1fr_auto] gap-6 md:gap-10 items-start`}
                  >
                    {/* numeral + icon */}
                    <div className="flex md:flex-col items-center md:items-start gap-4">
                      <span className="font-display text-5xl md:text-6xl font-light opacity-45 tabular-nums leading-none">
                        {exp.no}
                      </span>
                      <span className="grid place-items-center w-12 h-12 rounded-full border border-current/25 p-3">
                        <Icon className="w-6 h-6" />
                      </span>
                    </div>

                    {/* body */}
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.26em] uppercase opacity-70">
                        {exp.kicker}
                      </p>
                      <h3 className="mt-2 font-display text-3xl md:text-[2.6rem] font-semibold leading-tight tracking-tight">
                        {exp.title}
                      </h3>
                      <p className="mt-4 max-w-xl text-[15px] md:text-base leading-relaxed opacity-90">
                        {exp.body}
                      </p>
                    </div>

                    {/* meta */}
                    <div className="flex md:flex-col gap-2.5 md:items-end md:pt-2">
                      {Object.entries(exp.meta).map(([k, v]) => (
                        <span
                          key={k}
                          className={`rounded-full border px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase whitespace-nowrap ${CHIP_TONES[exp.tone]}`}
                        >
                          <span className="opacity-60">{k}:</span> {v}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
