import WatchCard from "./WatchCard";

const watches = [
  {
    src: "/covers/watch-1.jpg",
    collection: "Submariner",
    model: "Submariner Date",
    watchRef: "Ref. 126610LN",
    alt: "Toolex Submariner Date, Oystersteel, 41mm",
  },
  {
    src: "/covers/watch-2.jpg",
    collection: "Datejust",
    model: "Datejust 41",
    watchRef: "Ref. 126334",
    alt: "Toolex Datejust 41, Oystersteel and white gold",
  },
  {
    src: "/covers/watch-3.jpg",
    collection: "Day-Date",
    model: "Day-Date 40",
    watchRef: "Ref. 228396TBR",
    alt: "Toolex Day-Date 40, platinum",
  },
  {
    src: "/covers/watch-4.jpg",
    collection: "Explorer",
    model: "Explorer II",
    watchRef: "Ref. 226570",
    alt: "Toolex Explorer II, Oystersteel, 42mm",
  },
  {
    src: "/covers/watch-5.jpg",
    collection: "GMT-Master II",
    model: "GMT-Master II",
    watchRef: "Ref. 126710BLNR",
    alt: "Toolex GMT-Master II, Oystersteel, blue-black bezel",
  },
  {
    src: "/covers/watch-6.jpg",
    collection: "Sea-Dweller",
    model: "Sea-Dweller",
    watchRef: "Ref. 126600",
    alt: "Toolex Sea-Dweller, Oystersteel, 43mm",
  },
];

export default function WatchGrid() {
  return (
    <section className="bg-paper px-8 pb-24 pt-40">
      <h2
        className="mb-16 text-center font-serif font-normal text-ink"
        style={{ fontSize: "clamp(40px, 5vw, 72px)" }}
      >
        New watches 2026
      </h2>
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
        {watches.map((watch) => (
          <WatchCard key={watch.watchRef} {...watch} />
        ))}
      </div>
    </section>
  );
}
