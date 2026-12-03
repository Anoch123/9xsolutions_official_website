import { common_texts } from "@/lib/constants/helper-constants";

// Same shared content width as the rest of the site.
const container = "mx-auto w-full max-w-8rem md:px-12 xl:px-28";

const POINTS = [
  {
    title: "One team, the whole stack",
    text: "Software, cloud, automation, and AI under one roof, so nothing gets lost between vendors.",
  },
  {
    title: "Senior people on your project",
    text: "A small team that stays close to the work, with no hand-offs to juniors after the pitch.",
  },
  {
    title: "Working software, early",
    text: "You see real progress every iteration and can change direction while it's still cheap.",
  },
  {
    title: "Built to scale from day one",
    text: "Clean architecture and cloud foundations that grow with your users instead of fighting them.",
  },
];

const STACK = [
  { name: "Software", text: "Web and mobile products built to last." },
  { name: "Cloud", text: "Infrastructure that scales with you." },
  { name: "Automation", text: "Workflows that run themselves." },
  { name: "AI", text: "Intelligence woven into your stack." },
];

export default function WhyUs() {
  return (
    <section
      aria-labelledby="why-heading"
      className="relative w-full overflow-hidden bg-[#0B1020] px-5 text-white sm:px-8 lg:px-12"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(79,102,255,0.2),transparent_65%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_30%_at_100%_55%,rgba(147,51,234,0.12),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_35%_25%_at_0%_100%,rgba(255,0,0,0.1),transparent_70%)]" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "linear-gradient(to bottom, #000, transparent 75%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, #000, transparent 75%)",
          }}
        />
      </div>

      <div className={`${container} relative`}>
        {/* Heading */}
        <div className="w-full pb-12 pt-16 md:pb-16 md:pt-24">
          <div className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            <span className="h-2 w-2 bg-[#ff0000]" />
            Why {common_texts.Company_name}
          </div>

          <h2
            id="why-heading"
            className="mt-6 text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl"
          >
            One partner for
            <span className="block text-slate-500">everything it takes.</span>
          </h2>
        </div>

        {/* Reasons */}
        <ul role="list" className="w-full border-b border-white/10">
          {POINTS.map((p, i) => (
            <li
              key={p.title}
              className="group relative w-full border-t border-white/10 transition-colors duration-500 hover:bg-white/[0.03]"
            >
              {/* hover accent */}
              <span
                aria-hidden
                className="absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-[#ff0000] transition-transform duration-500 ease-out group-hover:scale-y-100"
              />

              <div className="grid w-full gap-2 py-7 md:py-9 lg:grid-cols-12 lg:items-center lg:gap-6 lg:py-10">
                <span className="font-mono text-[12px] tracking-widest text-slate-500 transition-colors duration-300 group-hover:text-[#ff6b6b] lg:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <h3 className="text-xl font-semibold leading-snug tracking-tight transition-transform duration-500 ease-out group-hover:translate-x-1.5 sm:text-2xl lg:col-span-6 lg:text-[1.75rem] xl:text-[2rem]">
                  {p.title}
                </h3>

                <p className="mt-1 max-w-xl text-[15px] leading-relaxed text-slate-400 lg:col-span-4 lg:mt-0 xl:text-base">
                  {p.text}
                </p>

                <span className="hidden justify-self-end lg:col-span-1 lg:flex">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-all duration-300 group-hover:border-[#ff0000] group-hover:bg-[#ff0000]">
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path
                        d="M3 8h10M9 4l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </span>
              </div>
            </li>
          ))}
        </ul>

        {/* Full-stack strip */}
        <ul role="list" className="grid w-full grid-cols-2 lg:grid-cols-4">
          {STACK.map((s, i) => (
            <li
              key={s.name}
              className={`group relative min-w-0 overflow-hidden px-6 py-8 transition-colors duration-500 hover:bg-[#ff0000] md:px-8 md:py-10 lg:px-7 xl:px-10 xl:py-12 ${
                i % 2 === 1 ? "border-l border-white/10" : ""
              } ${i > 1 ? "border-t border-white/10 lg:border-t-0" : ""} ${
                i > 0 ? "lg:border-l lg:border-white/10" : ""
              }`}
            >
              <span className="font-mono text-[11px] tracking-widest text-slate-500 transition-colors duration-300 group-hover:text-white/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 break-words text-xl font-semibold leading-tight tracking-tight sm:text-2xl lg:text-3xl xl:text-4xl">
                {s.name}
              </h3>
              <p className="mt-3 max-w-[16rem] text-[13px] leading-snug text-slate-400 transition-colors duration-300 group-hover:text-white/90 sm:text-sm">
                {s.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}