import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import type { RoomPick } from "../App";
import { ROOMS, pkr } from "../data";
import { useClock } from "../hooks";
import { IconArrow, IconCheck, IconMail, IconPhone } from "./icons";
import Reveal from "./Reveal";

interface BookingProps {
  preselect: RoomPick | null;
}

const EXTRAS = [
  { id: "pickup", label: "Airport / Lowari pickup & return", price: 2500, per: "per stay" },
  { id: "tour", label: "Kalash valleys day tour (guide + 4×4)", price: 4000, per: "per person" },
] as const;

const todayISO = (offsetDays: number) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
};

type Status = "idle" | "sending" | "done";

export default function Booking({ preselect }: BookingProps) {
  const [roomId, setRoomId] = useState<string>(ROOMS[0].id);
  const [checkIn, setCheckIn] = useState(todayISO(2));
  const [checkOut, setCheckOut] = useState(todayISO(4));
  const [guests, setGuests] = useState(2);
  const [extras, setExtras] = useState<Record<string, boolean>>({ pickup: false, tour: false });
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [refCode, setRefCode] = useState("");
  const clock = useClock();

  useEffect(() => {
    if (preselect) {
      setRoomId(preselect.id);
      setStatus("idle");
    }
  }, [preselect]);

  const room = ROOMS.find((r) => r.id === roomId) ?? ROOMS[0];

  const nights = useMemo(() => {
    const a = new Date(checkIn).getTime();
    const b = new Date(checkOut).getTime();
    if (Number.isNaN(a) || Number.isNaN(b)) return 0;
    return Math.round((b - a) / 86_400_000);
  }, [checkIn, checkOut]);

  const roomTotal = Math.max(nights, 0) * room.rate;
  const service = Math.round(roomTotal * 0.13);
  const extrasTotal =
    (extras.pickup ? EXTRAS[0].price : 0) + (extras.tour ? EXTRAS[1].price * guests : 0);
  const grand = roomTotal + service + extrasTotal;

  const validate = () => {
    const next: Record<string, string> = {};
    if (!checkIn || !checkOut) next.dates = "Choose both dates.";
    else if (nights <= 0) next.dates = "Check-out must fall after check-in.";
    if (guests < 1 || guests > 6) next.guests = "Between 1 and 6 guests, please.";
    if (name.trim().length < 2) next.name = "Tell us who is coming.";
    if (contact.trim().length < 5) next.contact = "A phone or email so we can confirm.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    window.setTimeout(() => {
      setRefCode(
        `BCH-${Date.now().toString(36).slice(-4).toUpperCase()}${Math.floor(10 + Math.random() * 89)}`,
      );
      setStatus("done");
    }, 900);
  };

  const reset = () => {
    setStatus("idle");
    setErrors({});
    setCheckIn(todayISO(2));
    setCheckOut(todayISO(4));
    setGuests(2);
    setExtras({ pickup: false, tour: false });
    setName("");
    setContact("");
  };

  const field =
    "w-full rounded-md border border-pine-700 bg-pine-850 px-4 py-3 text-[15px] text-paper placeholder:text-pine-500 transition-all duration-300 focus:border-apricot-500 focus:ring-2 focus:ring-apricot-500/25";
  const label = "block mb-2 font-mono text-[10px] tracking-[0.22em] uppercase text-pine-300";
  const err = "mt-1.5 text-xs text-kalash-300";

  return (
    <section id="reserve" className="relative bg-pine-950 text-paper py-24 md:py-36 overflow-hidden">
      <div className="pointer-events-none absolute -top-40 -left-32 w-[560px] h-[560px] rounded-full bg-apricot-700/10 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 w-[480px] h-[480px] rounded-full bg-pine-700/25 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8 grid lg:grid-cols-12 gap-14">
        {/* left rail */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-apricot-300">
                09 — Reserve
              </p>
              <h2 className="mt-5 font-display text-[clamp(2.6rem,4.8vw,4.2rem)] leading-[1.02] font-semibold tracking-tight">
                Claim your nights
                <em className="font-light text-pine-200"> beneath the peak.</em>
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-pine-200/85">
                Send the enquiry and Shafiq — a person, not a system — replies within 24 hours
                on WhatsApp or email to confirm. Nothing is charged today.
              </p>
            </Reveal>

            <Reveal delay={140}>
              <dl className="mt-10 space-y-4 font-mono text-[11px] tracking-[0.14em] uppercase">
                {[
                  ["Check-in", "from 12:00 · chai on arrival"],
                  ["Check-out", "by 11:00 · breakfast till 10:30"],
                  ["Children", "under 6 stay free, cots on request"],
                  ["Cancelling", "free up to 7 days before arrival"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-baseline gap-3">
                    <dt className="text-apricot-300">{k}</dt>
                    <span className="leader" aria-hidden />
                    <dd className="text-pine-300 normal-case tracking-normal text-xs">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:+923430943210"
                  className="group inline-flex items-center gap-3 rounded-md border border-pine-700 px-5 py-3.5 text-sm transition-all duration-300 hover:border-apricot-500 hover:-translate-y-0.5"
                >
                  <IconPhone className="w-4 h-4 text-apricot-300" />
                  +92 343 0943 210
                </a>
                <a
                  href="mailto:boon@hotelbechan.pk"
                  className="group inline-flex items-center gap-3 rounded-md border border-pine-700 px-5 py-3.5 text-sm transition-all duration-300 hover:border-apricot-500 hover:-translate-y-0.5"
                >
                  <IconMail className="w-4 h-4 text-apricot-300" />
                  boon@hotelbechan.pk
                </a>
              </div>
              <p className="mt-6 font-mono text-[10px] tracking-[0.22em] uppercase text-pine-500">
                Front desk never sleeps · {clock} PKT in Chitral now
              </p>
            </Reveal>
          </div>
        </div>

        {/* form */}
        <div className="lg:col-span-7">
          <Reveal variant="right" delay={100}>
            <div className="rounded-lg border border-pine-800 bg-pine-900/80 p-7 md:p-10 shadow-[0_36px_80px_-24px_rgba(0,0,0,0.7)]">
              {status === "done" ? (
                /* ---- confirmation ---- */
                <div className="text-center py-6">
                  <span className="mx-auto grid place-items-center w-16 h-16 rounded-full bg-apricot-500 text-pine-950">
                    <IconCheck className="w-7 h-7" />
                  </span>
                  <h3 className="mt-6 font-display text-3xl md:text-4xl font-semibold">
                    Shukriya, {name.split(" ")[0]}!
                  </h3>
                  <p className="mt-3 text-pine-200/85 max-w-md mx-auto leading-relaxed">
                    Your enquiry is on its way to the front desk. We'll confirm{" "}
                    <span className="text-apricot-300">{room.name}</span> within 24 hours.
                  </p>
                  <p className="mt-6 inline-block rounded-md border border-dashed border-apricot-500/60 px-6 py-3 font-mono text-sm tracking-[0.24em] text-apricot-300">
                    REF · {refCode}
                  </p>
                  <div className="mt-8 mx-auto max-w-sm text-left divide-y divide-pine-800 border-y border-pine-800 font-mono text-[12px]">
                    {[
                      ["Dates", `${checkIn} → ${checkOut}`],
                      ["Nights", `${nights}`],
                      ["Guests", `${guests}`],
                      ["Room", room.name],
                      ["Estimated total", pkr(grand)],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4 py-2.5">
                        <span className="text-pine-400 uppercase tracking-[0.16em] text-[10px] pt-0.5">{k}</span>
                        <span className="text-paper tabular-nums">{v}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase text-apricot-300 u-slide pb-1"
                  >
                    Make another enquiry
                  </button>
                </div>
              ) : (
                /* ---- form ---- */
                <form onSubmit={onSubmit} noValidate>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="sm:col-span-2">
                      <label htmlFor="bk-room" className={label}>Room</label>
                      <select id="bk-room" value={roomId} onChange={(e) => setRoomId(e.target.value)} className={field}>
                        {ROOMS.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.name} — {pkr(r.rate)} / night
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="bk-in" className={label}>Check-in</label>
                      <input id="bk-in" type="date" min={todayISO(0)} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className={field} />
                    </div>
                    <div>
                      <label htmlFor="bk-out" className={label}>Check-out</label>
                      <input id="bk-out" type="date" min={checkIn || todayISO(0)} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className={field} />
                    </div>
                    <div>
                      <label htmlFor="bk-guests" className={label}>Guests</label>
                      <input
                        id="bk-guests"
                        type="number"
                        min={1}
                        max={6}
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className={field}
                      />
                    </div>
                    <div>
                      <label htmlFor="bk-name" className={label}>Name</label>
                      <input id="bk-name" type="text" placeholder="e.g. Zarina Begum" value={name} onChange={(e) => setName(e.target.value)} className={field} />
                      {errors.name && <p className={err}>{errors.name}</p>}
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="bk-contact" className={label}>WhatsApp or email</label>
                      <input id="bk-contact" type="text" placeholder="+92 … or you@somewhere.pk" value={contact} onChange={(e) => setContact(e.target.value)} className={field} />
                      {errors.contact && <p className={err}>{errors.contact}</p>}
                    </div>
                  </div>

                  {errors.dates && <p className={`${err} mt-3`}>{errors.dates}</p>}

                  {/* extras */}
                  <fieldset className="mt-7">
                    <legend className={label}>Add-ons</legend>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {EXTRAS.map((x) => (
                        <label
                          key={x.id}
                          className={`flex cursor-pointer items-center gap-3.5 rounded-md border px-4 py-3.5 transition-all duration-300 ${
                            extras[x.id]
                              ? "border-apricot-500 bg-apricot-500/10"
                              : "border-pine-700 hover:border-pine-600"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={!!extras[x.id]}
                            onChange={(e) => setExtras((p) => ({ ...p, [x.id]: e.target.checked }))}
                            className="accent-[#dd8f2b] w-4 h-4"
                          />
                          <span className="text-sm leading-snug">
                            {x.label}
                            <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-pine-400 mt-1">
                              {pkr(x.price)} · {x.per}
                            </span>
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  {/* running total */}
                  <div className="mt-7 rounded-md bg-pine-950/70 border border-pine-800 p-5 font-mono text-[12.5px] tabular-nums">
                    <div className="flex justify-between gap-4 text-pine-300">
                      <span>{pkr(room.rate)} × {Math.max(nights, 0)} night{Math.abs(nights) === 1 ? "" : "s"}</span>
                      <span className="text-paper">{pkr(Math.max(roomTotal, 0))}</span>
                    </div>
                    <div className="flex justify-between gap-4 text-pine-300 mt-2">
                      <span>Service & tax (13%)</span>
                      <span className="text-paper">{pkr(service)}</span>
                    </div>
                    {extrasTotal > 0 && (
                      <div className="flex justify-between gap-4 text-pine-300 mt-2">
                        <span>Add-ons</span>
                        <span className="text-paper">{pkr(extrasTotal)}</span>
                      </div>
                    )}
                    <div className="flex justify-between gap-4 mt-3.5 pt-3.5 border-t border-pine-800 text-sm">
                      <span className="text-pine-200 uppercase tracking-[0.16em] text-[10px] pt-1">Estimated total</span>
                      <span className="text-apricot-300 font-semibold text-lg">{pkr(grand)}</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group mt-7 w-full inline-flex items-center justify-center gap-3 rounded-md bg-apricot-500 px-7 py-4 font-mono text-[12px] tracking-[0.22em] uppercase font-semibold text-pine-950 transition-all duration-300 hover:bg-apricot-400 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-apricot-500/20 disabled:opacity-60 disabled:translate-y-0"
                  >
                    {status === "sending" ? (
                      <>
                        <span className="w-4 h-4 rounded-full border-2 border-pine-950/30 border-t-pine-950 animate-spin" />
                        Sending to the desk…
                      </>
                    ) : (
                      <>
                        Send booking enquiry
                        <IconArrow className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                  <p className="mt-4 text-center font-mono text-[10px] tracking-[0.16em] uppercase text-pine-500">
                    No payment now — pay at the house, cash or bank transfer
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
