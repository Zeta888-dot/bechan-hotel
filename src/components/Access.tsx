import { NEARBY, ROUTES } from "../data";
import { IconPin, IconVan } from "./icons";
import Reveal from "./Reveal";

const MODE_STYLES: Record<string, string> = {
  AIR: "bg-apricot-500 text-pine-950",
  ROAD: "bg-pine-900 text-paper",
  PASS: "bg-kalash-500 text-paper",
};

export default function Access() {
  return (
    <section id="journey" className="relative bg-paper text-ink py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8 grid lg:grid-cols-12 gap-14">
        {/* intro */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-apricot-600">
                08 — The journey in
              </p>
              <h2 className="mt-5 font-display text-[clamp(2.4rem,4.4vw,3.8rem)] leading-[1.02] font-semibold tracking-tight">
                Getting here is
                <em className="font-light"> half the story.</em>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ink/80">
                Chitral rewards the approach: by air over the passes, by tunnel road, or by the
                old polo route from Gilgit. Whichever you choose, we meet you at the end of it.
              </p>
              <div className="mt-8 flex items-start gap-4 rounded-md bg-pine-950 text-paper p-5">
                <IconVan className="w-6 h-6 text-apricot-300 shrink-0 mt-0.5" />
                <p className="text-sm leading-relaxed text-pine-100">
                  <span className="font-semibold text-apricot-300">House pickup.</span> Airport
                  runs and Lowari-side pickups, PKR 2,500 — add it to your booking below and
                  the van will be waiting with tea.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* routes */}
        <div className="lg:col-span-8">
          <div className="divide-y divide-ink/12 border-y border-ink/12">
            {ROUTES.map((r, i) => (
              <Reveal key={r.mode} delay={i * 100}>
                <div className="group grid sm:grid-cols-[86px_1fr_auto] gap-5 sm:gap-8 items-start py-8 transition-colors duration-300">
                  <span className={`inline-flex w-fit rounded-full px-3.5 py-1.5 font-mono text-[10px] tracking-[0.2em] font-semibold ${MODE_STYLES[r.mode]}`}>
                    {r.mode}
                  </span>
                  <div>
                    <h3 className="font-display text-xl md:text-2xl font-semibold tracking-tight group-hover:text-apricot-700 transition-colors duration-300">
                      {r.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-ink/70">{r.desc}</p>
                  </div>
                  <div className="sm:text-right font-mono text-sm tabular-nums">
                    <p className="text-lg font-semibold text-pine-800">{r.time}</p>
                    <p className="text-[10px] tracking-[0.18em] uppercase text-ink/45 mt-1">{r.note}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* nearby */}
          <Reveal delay={140}>
            <h3 className="mt-12 flex items-center gap-3 font-mono text-[11px] tracking-[0.28em] uppercase text-pine-800">
              <IconPin className="w-4 h-4 text-kalash-500" />
              From our doorstep
              <span className="h-px flex-1 bg-ink/15" />
            </h3>
            <ul className="mt-5 grid sm:grid-cols-2 gap-x-10 gap-y-3">
              {NEARBY.map((n) => (
                <li key={n.place} className="flex items-baseline gap-3 text-[15px]">
                  <span className="text-ink/85">{n.place}</span>
                  <span className="leader" aria-hidden />
                  <span className="font-mono text-xs text-apricot-700 whitespace-nowrap">{n.time}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
