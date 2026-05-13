import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <Image
        src="/covers/hero.jpg"
        alt="Toolex Oyster Story — ocean scene with a watch half-submerged in water"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-black/10" />
      <div className="relative z-10 h-full">
        <p
          className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap font-sans text-[11px] uppercase text-white/90"
          style={{ bottom: "80px", letterSpacing: "0.35em" }}
        >
          TOOLEX PRESENTS
        </p>
        <span
          className="absolute left-1/2 -translate-x-1/2"
          style={{ bottom: "32px", animation: "chevron-bob 2s ease-in-out infinite" }}
          aria-hidden="true"
        >
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
            <path
              d="M1 1L6 7L11 1"
              stroke="white"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </section>
  );
}
