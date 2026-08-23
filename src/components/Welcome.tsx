import { useCountUp, useInView } from "../hooks";
import { IconBlossom, IconCup, IconMoon, IconStove } from "./icons";
import Reveal from "./Reveal";

function Stat({ value, suffix, label, play, delay }: { value: number; suffix: string; label: string; play: boolean; delay: number }) {
  const n = useCountUp(value, play, 1500 + delay);
  return (
    <div className="border-t-2 border-ink/15 pt-4">
      <p className="font-display text-4xl md:text-5xl font-semibold text-ink tabular-nums">
        {n.toLocaleString()}
        <span className="text-apricot-600">{suffix}</span>
      </p>
      <p className="mt-1.5 font-mono text-[10px] tracking-[0.22em] uppercase text-ink/55">{label}</p>
    </div>
  );
}

const COMFORTS = [
  { icon: IconStove, label: "Wood stoves in every room, Nov — Mar" },
  { icon: IconCup, label: "Shin chai on arrival, always" },
  { icon: IconMoon, label: "Roof terrace for star-watching" },
  { icon: IconBlossom, label: "Our own apricot & walnut orchard" },
];

export default function Welcome() {
  const [statsRef, statsIn] = useInView<HTMLDivElement>();

  return (
    <section id="welcome" className="relative bg-paper text-ink overflow-hidden">
      {/* faint contour ornament */}
      <svg
        className="pointer-events-none absolute -right-32 -top-24 w-[560px] h-[560px] text-ink/[0.05] animate-drift"
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        aria-hidden
      >
        {[28, 44, 60, 76, 92].map((r) => (
          <circle key={r} cx="100" cy="100" r={r} strokeWidth="0.8" />
        ))}
        <path d="M100 8v184M8 100h184" strokeWidth="0.4" />
      </svg>

      <div className="mx-auto max-w-7xl px-5 md:px-8 py-24 md:py-36 grid lg:grid-cols-12 gap-14 lg:gap-10">
        {/* sticky intro column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-apricot-600">
                01 — The inn
              </p>
              <h2 className="mt-5 font-display text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.02] font-semibold tracking-tight">
                A walnut-shaded house
                <em className="font-light"> above the river,</em> kept by one family since 1987.
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <blockquote className="mt-10 border-l-4 border-apricot-500 pl-6">
                <p className="font-display italic text-2xl md:text-[1.7rem] leading-snug text-pine-800">
                  “Boon!” — that is Khowar for <em>come in</em>. It is the first word you will
                  hear, and the kettle is already on.
                </p>
                <cite className="mt-4 block font-mono text-[10px] tracking-[0.24em] uppercase text-ink/50 not-italic">
                  — Shafiq Bechan, keeper of the house
                </cite>
              </blockquote>
            </Reveal>
            <Reveal delay={220}>
              <ul className="mt-10 space-y-3.5">
                {COMFORTS.map((c) => (
                  <li key={c.label} className="flex items-center gap-3.5 text-[15px] text-ink/80">
                    <span className="grid place-items-center w-9 h-9 shrink-0 rounded-full bg-pine-900 text-apricot-300">
                      <c.icon className="w-4.5 h-4.5" />
                    </span>
                    {c.label}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        {/* scrolling column */}
        <div className="lg:col-span-7 lg:pl-10">
          <Reveal>
            <p className="text-lg md:text-xl leading-relaxed text-ink/85">
              Chitral sits in a high bowl of the Hindu Kush, ringed by peaks the colour of
              bone, and time here moves at the pace of the river. Hotel Bechan was built by
              our grandfather as a <em className="font-display">hujra</em> — a guest house
              where every traveller was fed before being asked a single question.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 text-lg md:text-xl leading-relaxed text-ink/85">
              Four decades later we still run it that way, only now the rooms have proper
              beds, the orchard has a name of its own, and the roof terrace faces Tirich Mir
              — 7,708 metres of it — dead on. Walk six minutes and you are in Shahi Bazaar;
              look up and you are nowhere near anywhere at all.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 text-lg md:text-xl leading-relaxed text-ink/85">
              We are not a resort. We are a house that happens to have fourteen keys, a wood
              fire, a cook who remembers everyone's tea order, and opinions — strong,
              generous ones — about where you should walk tomorrow.
            </p>
          </Reveal>

          {/* stats */}
          <div ref={statsRef} className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
            <Stat value={14} suffix="" label="Rooms & keys" play={statsIn} delay={0} />
            <Stat value={1987} suffix="" label="House founded" play={statsIn} delay={120} />
            <Stat value={1128} suffix=" m" label="Elevation, doorstep" play={statsIn} delay={240} />
            <Stat value={6} suffix=" min" label="Walk to Shahi Bazaar" play={statsIn} delay={360} />
          </div>

          {/* altitude strip */}
          <Reveal delay={160}>
            <div className="mt-16 rounded-lg bg-pine-950 text-paper p-7 md:p-9 relative overflow-hidden">
              <svg className="absolute inset-x-0 bottom-0 w-full text-pine-800" viewBox="0 0 800 120" preserveAspectRatio="none" fill="currentColor" aria-hidden>
                <path d="M0 120 L140 46 L215 86 L320 18 L400 74 L520 30 L640 92 L720 58 L800 96 V120 Z" />
              </svg>
              <p className="relative font-mono text-[10px] tracking-[0.26em] uppercase text-pine-300">
                Altitude ledger
              </p>
              <div className="relative mt-4 grid sm:grid-cols-3 gap-6 font-mono text-sm tabular-nums">
                <div>
                  <p className="text-apricot-300 text-xl font-semibold">1,128 m</p>
                  <p className="text-pine-300 text-xs mt-1">Hotel Bechan, by the river</p>
                </div>
                <div>
                  <p className="text-apricot-300 text-xl font-semibold">3,700 m</p>
                  <p className="text-pine-300 text-xs mt-1">Shandur polo ground, a day away</p>
                </div>
                <div>
                  <p className="text-apricot-300 text-xl font-semibold">7,708 m</p>
                  <p className="text-pine-300 text-xs mt-1">Tirich Mir, out the east window</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
