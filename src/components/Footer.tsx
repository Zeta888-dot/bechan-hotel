import { NAV_LINKS } from "../data";
import { IconArrowDown, IconMail, IconPeak, IconPhone, IconPin } from "./icons";

export default function Footer() {
  return (
    <footer className="relative bg-pine-950 text-paper border-t border-pine-800/70 overflow-hidden">
      {/* giant wordmark */}
      <p
        className="pointer-events-none select-none absolute -bottom-10 left-1/2 -translate-x-1/2 font-display font-semibold italic text-[26vw] leading-none text-pine-900/60 whitespace-nowrap"
        aria-hidden
      >
        Bechan
      </p>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8 pt-20 pb-10">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <a href="#top" className="group inline-flex items-center gap-2.5">
              <span className="grid place-items-center w-10 h-10 rounded-md bg-apricot-500 text-pine-950 transition-transform duration-300 group-hover:-rotate-6">
                <IconPeak className="w-5 h-5" />
              </span>
              <span className="font-display text-2xl font-semibold tracking-tight">Hotel Bechan</span>
            </a>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-pine-300">
              A family guest house in the old town of Chitral — walnut walls, an orchard, a
              wood fire, and Tirich Mir holding the door open since 1987.
            </p>
            <p className="mt-6 font-mono text-[10px] tracking-[0.22em] uppercase text-pine-500">
              35.7612° N — 71.7911° E · elev 1,128 m
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-[10px] tracking-[0.28em] uppercase text-apricot-300">Wander</h3>
            <ul className="mt-5 space-y-2.5">
              {[...NAV_LINKS, { label: "Reserve", href: "#reserve" }].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="u-slide text-[15px] text-pine-200 hover:text-apricot-300 transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-[10px] tracking-[0.28em] uppercase text-apricot-300">Find & reach us</h3>
            <ul className="mt-5 space-y-3.5 text-[15px] text-pine-200">
              <li className="flex items-start gap-3">
                <IconPin className="w-4 h-4 mt-1 text-apricot-400 shrink-0" />
                Old Poplar Lane, off Shahi Bazaar Road,
                <br />
                Chitral 17000, Khyber Pakhtunkhwa
              </li>
              <li>
                <a href="tel:+923430943210" className="flex items-center gap-3 hover:text-apricot-300 transition-colors">
                  <IconPhone className="w-4 h-4 text-apricot-400" /> +92 343 0943 210
                </a>
              </li>
              <li>
                <a href="mailto:boon@hotelbechan.pk" className="flex items-center gap-3 hover:text-apricot-300 transition-colors">
                  <IconMail className="w-4 h-4 text-apricot-400" /> boon@hotelbechan.pk
                </a>
              </li>
            </ul>
            <p className="mt-5 font-mono text-[10px] tracking-[0.18em] uppercase text-pine-500 leading-relaxed">
              Front desk · always awake
              <br />
              The hearth · 07:00 — 23:00
            </p>
          </div>
        </div>

        <div className="mt-16 pt-7 border-t border-pine-800/70 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-pine-500">
            © 2026 Hotel Bechan · Chitral · kept by the same hands since 1987
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2.5 font-mono text-[10px] tracking-[0.22em] uppercase text-pine-300 hover:text-apricot-300 transition-colors"
          >
            Back up the valley
            <span className="grid place-items-center w-8 h-8 rounded-full border border-pine-700 transition-all duration-300 group-hover:border-apricot-500 group-hover:-translate-y-0.5">
              <IconArrowDown className="w-3.5 h-3.5 rotate-180" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
