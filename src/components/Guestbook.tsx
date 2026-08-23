import { QUOTES } from "../data";
import { IconStar } from "./icons";
import Reveal from "./Reveal";

export default function Guestbook() {
  return (
    <section className="relative bg-paper text-ink py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="flex items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-apricot-600">
                07 — The guest book
              </p>
              <h2 className="mt-5 font-display text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.02] font-semibold tracking-tight">
                Left on the counter,
                <em className="font-light"> ink still drying.</em>
              </h2>
            </div>
            <span className="hidden md:block font-display text-8xl font-semibold text-apricot-500/30 leading-none select-none" aria-hidden>
              ”
            </span>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {QUOTES.map((q, i) => (
            <Reveal key={q.name} delay={i * 130}>
              <blockquote className="group h-full rounded-lg border border-ink/10 bg-paper-deep/60 p-8 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-ink/10 hover:bg-paper-deep">
                <div className="flex gap-1 text-apricot-500">
                  {Array.from({ length: q.stars }).map((_, s) => (
                    <IconStar key={s} className="w-3.5 h-3.5" />
                  ))}
                </div>
                <p className="mt-5 font-display text-[1.35rem] leading-snug font-medium text-pine-900">
                  “{q.text}”
                </p>
                <footer className="mt-6 pt-5 border-t border-ink/10">
                  <p className="font-semibold text-[15px]">{q.name}</p>
                  <p className="mt-0.5 font-mono text-[10px] tracking-[0.18em] uppercase text-ink/50">
                    {q.from}
                  </p>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
