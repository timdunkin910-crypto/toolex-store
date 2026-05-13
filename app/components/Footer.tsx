export default function Footer() {
  return (
    <footer className="bg-ink px-8 pb-8 pt-16 text-white">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-3">
          <div>
            <p className="mb-4 font-sans text-[10px] uppercase tracking-[0.25em] text-white/40">
              Watches
            </p>
            <ul className="space-y-2">
              {["New 2026", "Collection", "Heritage"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="font-sans text-[13px] text-white/70 transition-colors hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 font-sans text-[10px] uppercase tracking-[0.25em] text-white/40">
              Services
            </p>
            <ul className="space-y-2">
              {["Contact", "Store locator", "FAQ"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="font-sans text-[13px] text-white/70 transition-colors hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 font-sans text-[10px] uppercase tracking-[0.25em] text-white/40">
              Toolex
            </p>
            <ul className="space-y-2">
              {["About", "Sustainability", "Press"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="font-sans text-[13px] text-white/70 transition-colors hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-between pt-6">
          <p className="font-sans text-[11px] text-white/40">
            &copy; 2026 Toolex
          </p>
          <button className="font-sans text-[11px] uppercase tracking-[0.1em] text-white/40 transition-colors hover:text-white/70 focus:outline-none focus-visible:ring-1 focus-visible:ring-white">
            English
          </button>
        </div>
      </div>
    </footer>
  );
}
