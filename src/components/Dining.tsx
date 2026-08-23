import { IMG, MENU } from "../data";
import { IconBread, IconCup, IconTrout } from "./icons";
import Reveal from "./Reveal";

const GROUP_ICONS = [IconBread, IconTrout, IconCup];

export default function Dining() {
  return (
    <section id="hearth" className="relative bg-paper text-ink py-24 md:py-36 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 md:px-8 grid lg:grid-cols-12 gap-14 lg:gap-16">
        {/* sticky image */}
        <div className="lg:col-span-5 order-2 lg:order-1">
          <div className="lg:sticky lg:top-28">
            <Reveal variant="left">
              <figure className="relative">
                <div className="overflow-hidden rounded-md shadow-2xl shadow-ink/20">
                  <img
                    src={IMG.dining}
                    alt="A Chitrali spread on a low wooden table — diram bread, trout, apricots and salt tea"
                    loading="lazy"
                    className="w-full aspect-[4/3.1] object-cover transition-transform duration-[1.6s] ease-out hover:scale-[1.05]"
                  />
                </div>
                <figcaption className="mt-4 flex items-baseline justify-between font-mono text-[10px] tracking-[0.2em] uppercase text-ink/50">
                  <span>Tonight's table, shot by the stove</span>
                  <span className="text-apricot-600">FIG. 03</span>
                </figcaption>
                {/* corner stamp */}
                <span className="absolute -top-5 -right-3 md:-right-6 w-24 h-24 md:w-28 md:h-28 rounded-full border-2 border-kalash-500 text-kalash-500 grid place-items-center text-center font-mono text-[9px] tracking-[0.18em] uppercase leading-relaxed rotate-12 bg-paper/85 backdrop-blur-sm">
                  Hearth open
                  <br />
                  07:00 — 23:00
                </span>
              </figure>
            </Reveal>
          </div>
        </div>

        {/* menu */}
        <div className="lg:col-span-7 order-1 lg:order-2">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-apricot-600">
              03 — The hearth
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.02] font-semibold tracking-tight">
              Diram bread, river trout,
              <em className="font-light"> pink salt tea.</em>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">
              Our cook, Bibi Zareen, has fired the same tandoor for thirty-one years. Everything
              on this page comes from the river, the orchard, or a neighbour we can name — and
              breakfast for house guests is on us, always.
            </p>
          </Reveal>

          {MENU.map((group, gi) => {
            const GroupIcon = GROUP_ICONS[gi] ?? IconBread;
            return (
              <Reveal key={group.title} delay={gi * 80}>
                <div className="mt-12 first-of-type:mt-10">
                  <h3 className="flex items-center gap-3 font-mono text-[11px] tracking-[0.28em] uppercase text-pine-800">
                    <span className="grid place-items-center w-8 h-8 rounded-full bg-pine-900 text-apricot-300">
                      <GroupIcon className="w-4 h-4" />
                    </span>
                    {group.title}
                    <span className="h-px flex-1 bg-ink/15" />
                  </h3>
                  <ul className="mt-6 space-y-6">
                    {group.items.map((item) => (
                      <li key={item.name} className="group/item">
                        <div className="flex items-baseline gap-3 text-ink">
                          <span className="font-display text-xl md:text-[1.35rem] font-medium transition-colors duration-300 group-hover/item:text-apricot-700">
                            {item.name}
                          </span>
                          <span className="leader" aria-hidden />
                          <span className="font-mono text-sm tabular-nums text-pine-800 whitespace-nowrap">
                            {item.price}
                          </span>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-ink/60 max-w-md">
                          {item.desc}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}

          <Reveal delay={120}>
            <p className="mt-12 rounded-md bg-pine-950 text-paper px-6 py-5 font-display italic text-lg leading-snug">
              “No menu survives contact with walnut season. In October, we cook what falls.”
              <span className="mt-2 block font-mono not-italic text-[10px] tracking-[0.22em] uppercase text-apricot-300">
                — Bibi Zareen, head of the hearth
              </span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
