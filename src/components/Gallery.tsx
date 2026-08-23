import { GALLERY_CARDS } from "../data";
import Reveal from "./Reveal";

export default function Gallery() {
  return (
    <section id="gallery" className="relative bg-pine-950 text-paper py-24 md:py-36 overflow-hidden">
      <div className="pointer-events-none absolute -bottom-48 -right-32 w-[560px] h-[560px] rounded-full bg-pine-800/30 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="max-w-2xl mb-16">
            <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-apricot-300">
              06 — Postcards home
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.02] font-semibold tracking-tight">
              What the guests
              <em className="font-light text-pine-200"> keep sending back.</em>
            </h2>
          </div>
        </Reveal>

        {/* scattered postcards — desktop */}
        <div className="relative hidden md:block h-[820px]">
          {GALLERY_CARDS.map((card, i) => (
            <Reveal
              key={card.caption}
              variant="scale"
              delay={i * 110}
              className={`absolute ${card.pos}`}
            >
              <figure className="group bg-paper text-ink p-3 pb-4 shadow-[0_24px_50px_-16px_rgba(0,0,0,0.65)] transition-all duration-500 hover:rotate-0 hover:scale-[1.05] hover:z-20 hover:shadow-[0_36px_70px_-16px_rgba(0,0,0,0.8)] cursor-default">
                {/* tape */}
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-20 h-5 bg-apricot-300/70 rotate-[-3deg] shadow-sm" />
                <div className="overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.caption}
                    loading="lazy"
                    className="w-full h-52 object-cover transition-transform duration-[1.3s] ease-out group-hover:scale-[1.08]"
                  />
                </div>
                <figcaption className="mt-3 px-1 font-mono text-[10.5px] tracking-[0.08em] text-ink/70 leading-snug">
                  {card.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
          {/* corner note */}
          <p className="absolute right-0 bottom-0 font-mono text-[10px] tracking-[0.22em] uppercase text-pine-500 [writing-mode:vertical-rl]">
            Straighten a card — it won't stay
          </p>
        </div>

        {/* stacked grid — mobile */}
        <div className="md:hidden grid grid-cols-2 gap-5">
          {GALLERY_CARDS.map((card, i) => (
            <Reveal key={card.caption} delay={(i % 2) * 100}>
              <figure
                className={`bg-paper text-ink p-2.5 pb-3.5 shadow-xl ${
                  i % 2 === 0 ? "-rotate-1" : "rotate-1"
                }`}
              >
                <img
                  src={card.image}
                  alt={card.caption}
                  loading="lazy"
                  className="w-full h-40 object-cover"
                />
                <figcaption className="mt-2.5 px-0.5 font-mono text-[9.5px] leading-snug text-ink/70">
                  {card.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
