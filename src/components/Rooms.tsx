import { ROOMS, ROOM_SINGLES_NOTE, pkr } from "../data";
import { IconArrow } from "./icons";
import Reveal from "./Reveal";

interface RoomsProps {
  onReserve: (roomId: string) => void;
}

export default function Rooms({ onReserve }: RoomsProps) {
  return (
    <section id="rooms" className="relative bg-pine-950 text-paper py-24 md:py-36 overflow-hidden">
      {/* ambient glow */}
      <div className="pointer-events-none absolute -top-40 left-1/3 w-[640px] h-[640px] rounded-full bg-pine-700/25 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-apricot-300">
              02 — Rooms & rates
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.02] font-semibold tracking-tight max-w-xl">
              Walnut walls, wool blankets,
              <em className="font-light text-pine-200"> mountains in the window.</em>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-pine-300 max-w-xs leading-relaxed">
              Rates per night · breakfast & shin chai included · children under 6 stay free
            </p>
          </Reveal>
        </div>

        <div className="divide-y divide-pine-800 border-y border-pine-800">
          {ROOMS.map((room, i) => (
            <Reveal key={room.id} delay={i * 90}>
              <article className="group grid lg:grid-cols-[72px_1.05fr_1.25fr_auto] items-center gap-6 lg:gap-10 py-8 md:py-10 transition-colors duration-500 hover:bg-pine-900/70 px-2 lg:px-4 -mx-2 lg:-mx-4">
                <span className="hidden lg:block font-display text-5xl font-light text-pine-600 group-hover:text-apricot-400 transition-colors duration-500 tabular-nums">
                  {room.index}
                </span>

                {/* image */}
                <div className="relative overflow-hidden rounded-md aspect-[4/3] lg:aspect-[16/10]">
                  <img
                    src={room.image}
                    alt={room.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.07]"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-pine-950/80 backdrop-blur-sm px-3 py-1 font-mono text-[9px] tracking-[0.2em] uppercase text-apricot-300">
                    {room.view}
                  </span>
                </div>

                {/* copy */}
                <div>
                  <h3 className="font-display text-2xl md:text-[1.9rem] font-semibold leading-tight group-hover:text-apricot-300 transition-colors duration-300">
                    {room.name}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-pine-200/85 max-w-lg">
                    {room.tagline}
                  </p>
                  <p className="mt-4 font-mono text-[10px] md:text-[11px] tracking-[0.16em] uppercase text-pine-400">
                    {room.size} · {room.bed}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {room.features.map((f) => (
                      <span
                        key={f}
                        className="rounded-full border border-pine-700 px-3 py-1 text-xs text-pine-200 transition-colors duration-300 group-hover:border-pine-600"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                {/* rate + reserve */}
                <div className="lg:text-right flex lg:flex-col items-center lg:items-end justify-between gap-4 lg:justify-center">
                  <div className="lg:mb-6">
                    <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-pine-400">from</p>
                    <p className="font-display text-2xl md:text-[1.7rem] font-semibold text-apricot-300 tabular-nums whitespace-nowrap">
                      {pkr(room.rate)}
                    </p>
                    <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-pine-400">per night</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onReserve(room.id)}
                    className="group/btn inline-flex items-center gap-2.5 rounded-full border border-apricot-500 px-6 py-3 font-mono text-[10px] tracking-[0.2em] uppercase text-apricot-300 transition-all duration-300 hover:bg-apricot-500 hover:text-pine-950 hover:-translate-y-0.5"
                  >
                    Reserve
                    <IconArrow className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}

          {/* singles footnote row */}
          <Reveal delay={120}>
            <article className="group grid lg:grid-cols-[72px_1.05fr_1.25fr_auto] items-center gap-6 lg:gap-10 py-8 px-2 lg:px-4 -mx-2 lg:-mx-4">
              <span className="hidden lg:block font-display text-5xl font-light text-pine-700 tabular-nums">04</span>
              <div className="rounded-md border border-dashed border-pine-700 aspect-[4/3] lg:aspect-[16/10] grid place-items-center text-pine-500">
                <svg viewBox="0 0 24 24" className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" aria-hidden>
                  <path d="M3 18v-6a2 2 0 0 1 2-2h6v8M11 13h7a3 3 0 0 1 3 3v2M3 18h18M5.5 10a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6Z" />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-2xl md:text-[1.9rem] font-semibold leading-tight text-pine-200">
                  {ROOM_SINGLES_NOTE.name}
                  <span className="font-mono text-xs tracking-[0.2em] uppercase text-pine-400 align-middle ml-3">
                    × {ROOM_SINGLES_NOTE.count}
                  </span>
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-pine-300/90 max-w-lg">
                  {ROOM_SINGLES_NOTE.note}
                </p>
              </div>
              <div className="lg:text-right">
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-pine-400">from</p>
                <p className="font-display text-2xl font-semibold text-pine-300 tabular-nums whitespace-nowrap">
                  {pkr(ROOM_SINGLES_NOTE.rate)}
                </p>
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-pine-500">per night</p>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <p className="mt-10 text-center font-mono text-[11px] tracking-[0.18em] uppercase text-pine-400">
            Winter rates (Dec — Feb) drop 25% · long-stay walnut-picking discounts in October — ask us
          </p>
        </Reveal>
      </div>
    </section>
  );
}
