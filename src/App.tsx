import { useCallback, useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Welcome from "./components/Welcome";
import Rooms from "./components/Rooms";
import Dining from "./components/Dining";
import Experiences from "./components/Experiences";
import Seasons from "./components/Seasons";
import Gallery from "./components/Gallery";
import Guestbook from "./components/Guestbook";
import Access from "./components/Access";
import Booking from "./components/Booking";
import Footer from "./components/Footer";

export interface RoomPick {
  id: string;
  ts: number;
}

export default function App() {
  const [roomPick, setRoomPick] = useState<RoomPick | null>(null);

  /** Reserve from a room row: preselect the room and glide down to the booking desk. */
  const reserveRoom = useCallback((roomId: string) => {
    setRoomPick({ id: roomId, ts: Date.now() });
    const el = document.getElementById("reserve");
    if (el) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  }, []);

  return (
    <div className="min-h-screen bg-pine-950 text-paper">
      <Nav />
      <main>
        <Hero />
        <Welcome />
        <Rooms onReserve={reserveRoom} />
        <Dining />
        <Experiences />
        <Seasons />
        <Gallery />
        <Guestbook />
        <Access />
        <Booking preselect={roomPick ?? null} />
      </main>
      <Footer />
      {/* film grain */}
      <div className="noise-overlay" aria-hidden />
    </div>
  );
}
