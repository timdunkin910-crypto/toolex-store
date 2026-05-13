export default function Craftsmanship() {
  return (
    <section className="border-t border-[#a37e2c]/30 bg-paper px-8">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-16 py-40 lg:flex-row lg:items-start lg:gap-24">
        <div className="lg:w-1/2">
          <h2
            className="font-serif font-normal text-ink"
            style={{ fontSize: "clamp(36px, 5vw, 64px)" }}
          >
            Craftsmanship
          </h2>
        </div>
        <div className="flex items-center lg:w-1/2">
          <p className="font-sans text-[15px] leading-relaxed text-ink/70">
            Each movement is assembled by hand in Geneva, tested across
            temperature extremes and magnetic fields before it leaves the
            workshop. Cases are machined from a single block of Oystersteel.
            The result keeps time to within two seconds per day and outlasts
            its owner.
          </p>
        </div>
      </div>
    </section>
  );
}
