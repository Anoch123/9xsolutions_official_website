import Link from "next/link";

export default function FinalCTA() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative w-full overflow-hidden bg-white"
    >
      {/* Soft washes + faint dotted texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_50%_100%,rgba(79,102,255,0.10),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_30%_40%_at_15%_100%,rgba(255,0,0,0.06),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage: "radial-gradient(#D5DBEB 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse 60% 70% at 50% 50%, #000 20%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 70% at 50% 50%, #000 20%, transparent 75%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-7xl px-6 py-20 text-center md:px-10 md:py-28">
        <div className="mx-auto max-w-4xl">
          <h2
            id="final-cta-heading"
            className="text-3xl font-semibold leading-[1.1] tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl lg:text-5xl xl:text-6xl"
          >
            Helping ambitious teams turn ideas into{" "}
            <span className="bg-gradient-to-r from-[#4F66FF] to-[#ff3b3b] bg-clip-text text-transparent">
              products that scale.
            </span>
          </h2>

          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Link
              href="/talk-to-us"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#ff0000] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_8px_24px_-6px_rgba(255,0,0,0.45)] transition-colors duration-200 hover:bg-[#e60000] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff0000]"
            >
              Book a consultation
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
            <Link
              href="/our-services"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-7 py-3.5 text-[15px] font-semibold text-slate-900 shadow-sm transition-colors duration-200 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
            >
              Explore services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}