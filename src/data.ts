/* ------------------------------------------------------------------ */
/*  Hotel Bechan — content & imagery                                   */
/* ------------------------------------------------------------------ */

export const IMG = {
  hero: "https://image.qwenlm.ai/generated-images/b6893374-ee10-4300-8c19-3d417c0d1761/_result.png",
  roomTirich: "https://image.qwenlm.ai/generated-images/3873b08d-0cbf-41ae-a637-ec694b1a33ab/_result.png",
  roomSuite: "https://image.qwenlm.ai/generated-images/d72e6210-3595-4302-86f5-b76872be8967/_result.png",
  roomOrchard: "https://image.qwenlm.ai/generated-images/6a26eed8-e828-42ff-b2c1-4867a8e1b2e5/_result.png",
  dining: "https://image.qwenlm.ai/generated-images/c40f3574-42bc-47c3-8eb4-70bb45d92e86/_result.png",
  kalash: "https://image.qwenlm.ai/generated-images/03fdb505-ed27-4d37-a918-5f1653c86bbb/_result.png",
  shandur: "https://image.qwenlm.ai/generated-images/4ad59395-fc01-447d-b2b0-ce068feb8e43/_result.png",
  markhor: "https://image.qwenlm.ai/generated-images/d25e757e-038f-4f77-a03c-29484f7b6544/_result.png",
  bazaar: "https://image.qwenlm.ai/generated-images/ec7e3bd6-bc8c-46fa-9ff0-d412a3a3fc59/_result.png",
} as const;

export const NAV_LINKS = [
  { label: "Rooms", href: "#rooms" },
  { label: "The Hearth", href: "#hearth" },
  { label: "Experiences", href: "#experiences" },
  { label: "Seasons", href: "#seasons" },
  { label: "Gallery", href: "#gallery" },
  { label: "Journey", href: "#journey" },
] as const;

export interface Room {
  id: string;
  index: string;
  name: string;
  tagline: string;
  size: string;
  bed: string;
  view: string;
  rate: number;
  image: string;
  features: string[];
}

export const ROOMS: Room[] = [
  {
    id: "tirich-view",
    index: "01",
    name: "Tirich View Double",
    tagline:
      "An east-facing window that frames the great white wall of Tirich Mir — first light hits the summit long before it reaches your tea.",
    size: "24 m²",
    bed: "King, walnut frame",
    view: "Tirich Mir, sunrise",
    rate: 14500,
    image: IMG.roomTirich,
    features: ["Wool pattu blankets", "Brass samovar set", "Rain shower", "Writing desk"],
  },
  {
    id: "markhor-suite",
    index: "02",
    name: "The Markhor Suite",
    tagline:
      "Our corner suite under carved chinar beams, with a low diwan lounge, kilims from Rumbur and a copper soaking tub facing the ridge.",
    size: "41 m²",
    bed: "King + diwan lounge",
    view: "Ridge & orchard",
    rate: 22000,
    image: IMG.roomSuite,
    features: ["Copper soaking tub", "Wood stove", "Hand-knotted kilims", "Private balcony"],
  },
  {
    id: "orchard-family",
    index: "03",
    name: "Orchard Family Room",
    tagline:
      "Opens straight onto the apricot rows. Twin beds plus a bunk nook the children fight over, and blossom at the window every April.",
    size: "33 m²",
    bed: "Twin + bunk nook",
    view: "Apricot orchard",
    rate: 18500,
    image: IMG.roomOrchard,
    features: ["Orchard door", "Bunk nook for two", "Board-game shelf", "Extra washbasin"],
  },
];

export const ROOM_SINGLES_NOTE = {
  name: "River Singles",
  count: 4,
  rate: 8500,
  note: "Quiet, small and honest — four single rooms over the water, for trekkers passing through.",
};

export interface MenuGroup {
  title: string;
  items: { name: string; desc: string; price: string }[];
}

export const MENU: MenuGroup[] = [
  {
    title: "From the tandoor",
    items: [
      { name: "Chitrali diram & apricot butter", desc: "Stone-ground flatbread, orchard butter whipped with dried apricot", price: "350" },
      { name: "Walnut & mountain-cheese paratha", desc: "Folded with crushed local walnuts, served with mint chutney", price: "550" },
      { name: "Diram platter for the table", desc: "Three breads, three butters, honey from Garam Chashma", price: "750" },
    ],
  },
  {
    title: "From the river & the orchard",
    items: [
      { name: "Grilled Chitrali trout", desc: "From the hatchery at Ayun, mulberry glaze, charred lemon", price: "1,400" },
      { name: "Chicken with dried apricots & almonds", desc: "Slow pot, sweet-sour, the house favourite since 1987", price: "1,250" },
      { name: "Lamb pulao, orchard fruit", desc: "Basmati under a cloth, apricots, raisins, toasted cumin", price: "1,350" },
    ],
  },
  {
    title: "To finish",
    items: [
      { name: "Shin chai", desc: "The pink salt tea, brewed slow with cardamom — always in twos", price: "250" },
      { name: "Apricot & walnut fudge", desc: "Pressed from our own orchard rows; dense, dark, dangerous", price: "400" },
      { name: "Mountain honey & fresh cream", desc: "Garam Chashma honey over cream still warm from the cow", price: "450" },
    ],
  },
];

export interface Experience {
  no: string;
  title: string;
  kicker: string;
  body: string;
  meta: { duration: string; distance: string; level: string };
  icon: "house" | "mallet" | "horn" | "teapot";
  tone: "paper" | "apricot" | "pine" | "kalash";
}

export const EXPERIENCES: Experience[] = [
  {
    no: "I",
    title: "The Kalash Valleys",
    kicker: "Bumburet · Rumbur · Birir",
    body: "A full day among walnut villages where festivals still mark the year. In May the Chilam Joshi dances begin; our cook packs you a walnut-paratha lunch and Waqar, our guide, translates everything — including the jokes.",
    meta: { duration: "Full day", distance: "38 km", level: "Guided" },
    icon: "house",
    tone: "paper",
  },
  {
    no: "II",
    title: "Shandur Pass & Polo",
    kicker: "The roof of the polo world · 3,700 m",
    body: "Two days up the valley road to the highest polo ground on earth, freestyle and fearless. In July the festival pitches appear overnight; we book your tent, your horses to watch, and your seats by the lake.",
    meta: { duration: "2 days", distance: "150 km", level: "Summer only" },
    icon: "mallet",
    tone: "apricot",
  },
  {
    no: "III",
    title: "Chitral Gol National Park",
    kicker: "Markhor country, three hours above town",
    body: "The royal hunting ground turned sanctuary, where the screw-horned markhor outnumbers the people. A moderate climb through blue pine — go early, carry binoculars, and listen for the snowcock at first light.",
    meta: { duration: "Half day", distance: "14 km", level: "Moderate" },
    icon: "horn",
    tone: "pine",
  },
  {
    no: "IV",
    title: "Shahi Bazaar & the Coppersmiths",
    kicker: "Six minutes on foot from our door",
    body: "Topi caps stacked like drums, pattu wool by the yard, coppersmiths hammering since before the fort was old. Go with empty pockets — you will not keep them empty. Chai stops are mandatory and included.",
    meta: { duration: "2 hours", distance: "600 m", level: "Easy" },
    icon: "teapot",
    tone: "kalash",
  },
];

export const SEASONS = [
  {
    name: "Spring",
    months: "MAR — MAY",
    note: "Apricot blossom floods the valley floor and the Kalash valleys wake for Chilam Joshi.",
    best: "Blossom & festivals",
    accent: "kalash",
  },
  {
    name: "Summer",
    months: "JUN — AUG",
    note: "Cool nights at 1,128 m, Shandur polo in July, every pass in the district finally open.",
    best: "Shandur & treks",
    accent: "apricot",
  },
  {
    name: "Autumn",
    months: "SEP — NOV",
    note: "Walnut harvest, mulberry jams, grape-clear light on the massif — the photographers' season.",
    best: "Harvest & light",
    accent: "pine",
  },
  {
    name: "Winter",
    months: "DEC — FEB",
    note: "Snow roofs, wood stoves, shin chai by the fire. The town slows to a whisper — so will you.",
    best: "Snow & stillness",
    accent: "paper",
  },
] as const;

export const GALLERY_CARDS = [
  { image: IMG.hero, caption: "Tirich Mir, 6:14 pm — from the roof terrace", pos: "left-[2%] top-6 w-[300px] -rotate-3" },
  { image: IMG.kalash, caption: "Timber houses of Bumburet, valley road", pos: "left-[30%] top-0 w-[320px] rotate-2" },
  { image: IMG.shandur, caption: "Freestyle polo, Shandur — dust and all", pos: "left-[62%] top-10 w-[300px] -rotate-2" },
  { image: IMG.dining, caption: "Tonight's table at the hearth", pos: "left-[8%] top-[46%] w-[320px] rotate-1" },
  { image: IMG.markhor, caption: "Screw-horn at first light, Chitral Gol", pos: "left-[40%] top-[52%] w-[300px] -rotate-1" },
  { image: IMG.bazaar, caption: "Topi caps, Shahi Bazaar, Saturday", pos: "left-[70%] top-[44%] w-[290px] rotate-3" },
] as const;

export const QUOTES = [
  {
    text: "We came for two nights on the way to Shandur and stayed six. Nobody explained why. The bread, probably.",
    name: "Amira & Danish",
    from: "Lahore · stayed April 2025",
    stars: 5,
  },
  {
    text: "The owner met us at the airport with a thermos of shin chai. That is the entire review, but I am told I must write more. More: perfect.",
    name: "Jonas K.",
    from: "Munich · stayed July 2025",
    stars: 5,
  },
  {
    text: "My daughter still asks about the apricot butter. The room faced Tirich Mir and we simply did not close the curtain once.",
    name: "The Saeed family",
    from: "Karachi · stayed October 2025",
    stars: 5,
  },
] as const;

export const ROUTES = [
  {
    mode: "AIR",
    title: "Islamabad → Chitral",
    desc: "45 minutes over the passes on PIA's mountain run — the whole Karakoram and Hindu Kush in one window seat. Weather decides; the valley always forgives.",
    time: "45 min",
    note: "Tue · Thu · Sat",
  },
  {
    mode: "ROAD",
    title: "Via Lowari Tunnel",
    desc: "Peshawar through Dir, under the 8.5 km Lowari Tunnel, out into our valley. Open all year now — snowstorms merely dramatic, no longer blocking.",
    time: "≈ 10 hrs",
    note: "Year-round",
  },
  {
    mode: "PASS",
    title: "Gilgit via Shandur",
    desc: "The old trading road over the 3,720 m pass, past the polo ground and Shandur lake. Slow, staggering, unforgettable — bring layers and a full memory card.",
    time: "≈ 14 hrs",
    note: "Jun — Oct",
  },
] as const;

export const NEARBY = [
  { place: "Chitral airport (CJL)", time: "8 min drive" },
  { place: "Shahi Bazaar", time: "6 min walk" },
  { place: "Chitral Fort & Shahi Masjid", time: "1.2 km" },
  { place: "River promenade", time: "2 min walk" },
] as const;

export const pkr = (n: number) => `PKR ${n.toLocaleString("en-PK")}`;
