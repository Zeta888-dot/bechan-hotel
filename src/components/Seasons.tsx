import { SEASONS } from "../data";
import { IconBlossom, IconLeaf, IconSnow, IconSun } from "./icons";
import Reveal from "./Reveal";

const SEASON_ICONS = [IconBlossom, IconSun, IconLeaf, IconSnow];

const ACCENTS: Record<string, string> = {
  kalash: "text-kalash-500",
  apricot: "text-apricot-600",
  pine: "text-pine-700",
  paper: "text-pine-400",
};

export default function Seasons() {
  return (
    <section id="seasons" className="relative bg-paper-deep text-ink py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div>
              <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-apricot-600">
                05 — The year, here
              </p>
              <h2 className="mt-5 font-display text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.02] font-semibold tracking-tight">
                One valley,
                <em className="font-light"> four different countries.</em>
              </h2>
            </div>
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-ink/50 max-w-xs">
              Every season rewrites the road map — plan around the mountain's moods
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 border border-ink/12 rounded-lg overflow-hidden bg-paper">
            {SEASONS.map((s, i) => {
              const Icon = SEASON_ICONS[i];
              return (
                <div
                  key={s.name}
                  className={`group relative p-7 md:p-8 transition-colors duration-500 hover:bg-pine-950 hover:text-paper ${
                    i < 3 ? "sm:border-r sm:border-ink/12" : ""
                  } ${i < 2 ? "border-b border-ink/12 sm:border-b-0" : ""} ${i === 2 ? "border-b border-ink/12 sm:border-b-0" : ""}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.24em] text-ink/45 group-hover:text-pine-300 transition-colors duration-500">
                      {s.months}
                    </span>
                    <Icon className={`w-5 h-5 ${ACCENTS[s.accent]} group-hover:text-apricot-300 transition-colors duration-500`} />
                  </div>
                  <h3 className="mt-8 font-display text-3xl md:text-[2.1rem] font-semibold tracking-tight">
                    {s.name}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-ink/70 group-hover:text-pine-100/85 transition-colors duration-500">
                    {s.note}
                  </p>
                  <p className="mt-6 inline-block rounded-full border border-current/25 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase opacity-75">
                    Best for · {s.best}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
