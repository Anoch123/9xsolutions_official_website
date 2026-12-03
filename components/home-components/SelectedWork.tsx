import Link from "next/link";
import type { ComponentType } from "react";
import {
  VISUALS,
  type VisualKey,
} from "@/components/services-components/ServiceVisuals";
import { AnyVisualKey, LocalVisualKey, VisualProps } from "@/lib/types/helper.type";
import { RoboticsVisual } from "../ui/icons";

const container = "mx-auto w-full max-w-8rem md:px-12 xl:px-28";

type Project = {
  title: string;
  category: string;
  result: string;
  tags: string[];
  visual: AnyVisualKey;
  theme?: "light" | "dark";
};

const LOCAL_VISUALS: Record<LocalVisualKey, ComponentType<VisualProps>> = {
  robotics: RoboticsVisual,
};

function resolveVisual(key: AnyVisualKey): ComponentType<VisualProps> {
  if (key in LOCAL_VISUALS) return LOCAL_VISUALS[key as LocalVisualKey];
  const registry = VISUALS as unknown as Record<
    string,
    ComponentType<VisualProps> | undefined
  >;
  // Fallback chain: requested -> "ai" -> local robotics (never crashes)
  return registry[key] ?? registry["ai"] ?? RoboticsVisual;
}

/* ------------------------------------------------------------------ */
/* Data — swap in your real projects                                    */
/* ------------------------------------------------------------------ */
const PROJECTS: Project[] = [
  {
    title: "Retail analytics platform",
    category: "Web app · Data",
    result: "One live view of sales, stock, and customers across every store.",
    tags: ["Next.js", "PostgreSQL", "Dashboards"],
    visual: "chart",
    theme: "light",
  },
  {
    title: "Booking & payments app",
    category: "Mobile · Product design",
    result: "A booking flow that cut the steps from search to confirmation.",
    tags: ["React Native", "Payments", "UX"],
    visual: "mobile",
    theme: "dark",
  },
  {
    title: "Operations automation suite",
    category: "Automation · Cloud",
    result: "Manual hand-offs replaced by workflows that run on their own.",
    tags: ["Workflows", "Integrations", "AWS"],
    visual: "flow",
    theme: "dark",
  },
  {
    title: "AI support assistant",
    category: "AI · Integration",
    result: "Instant answers from company documents, with a human fallback.",
    tags: ["LLM", "Search", "Chat"],
    visual: "ai",
    theme: "light",
  },
  {
    title: "Robotics & IoT solutions",
    category: "Robotics · IoT · Embedded Systems",
    result:
      "Connected devices and intelligent robotic systems that automate real-world tasks, monitor environments, and enable smarter operations.",
    tags: ["Robotics", "IoT", "Embedded Systems", "Automation"],
    visual: "robotics",
    theme: "dark",
  },
];

/* ------------------------------------------------------------------ */
/* Section                                                              */
/* ------------------------------------------------------------------ */
export default function SelectedWork() {
  const isOdd = PROJECTS.length % 2 === 1;

  return (
    <section
      id="work"
      className="scroll-mt-24 bg-white px-5 py-20 sm:px-8 sm:py-28 lg:px-12"
    >
      <div className={container}>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff0000]" />
            Selected work
          </span>
          <h2 className="mt-6 text-[clamp(2rem,4.6vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#12141A]">
            Products we&apos;ve{" "}
            <span className="bg-gradient-to-r from-[#4F66FF] to-[#9333EA] bg-clip-text text-transparent">
              shipped and scaled.
            </span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-20">
          {PROJECTS.map((p, i) => {
            const Visual = resolveVisual(p.visual);
            const dark = p.theme === "dark";
            const isMobileVisual = p.visual === "mobile";
            const isWide = isOdd && i === PROJECTS.length - 1;

            return (
              <article
                key={p.title}
                className={`group flex flex-col overflow-hidden rounded-[32px] border border-[#E3E5EA] bg-[#F6F7F9] p-3 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_70px_-30px_rgba(18,20,26,0.3)] ${
                  isWide ? "md:col-span-2 lg:flex-row" : ""
                }`}
              >
                {/* Visual */}
                <div
                  className={`relative flex min-h-[300px] justify-center overflow-hidden rounded-[24px] ${
                    isMobileVisual ? "items-start" : "items-center"
                  } ${dark ? "bg-[#0F1222]" : "bg-white"} ${
                    isWide ? "lg:w-1/2" : ""
                  }`}
                >
                  {dark && (
                    <div
                      aria-hidden
                      className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#4F66FF]/30 blur-[70px]"
                    />
                  )}
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-50"
                    style={{
                      backgroundImage: `radial-gradient(${
                        dark ? "rgba(255,255,255,0.08)" : "rgba(18,20,26,0.07)"
                      } 1px, transparent 1px)`,
                      backgroundSize: "18px 18px",
                    }}
                  />
                  <div
                    className={`relative flex h-full w-full justify-center px-4 py-10 ${
                      isMobileVisual ? "items-start" : "items-center"
                    }`}
                  >
                    <Visual dark={dark} />
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`flex items-start justify-between gap-4 p-6 sm:p-7 ${
                    isWide ? "lg:w-1/2 lg:items-center lg:p-10" : ""
                  }`}
                >
                  <div>
                    <span className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#ff0000]">
                      {p.category}
                    </span>
                    <h3 className="mt-2 text-[26px] font-semibold leading-tight tracking-tight text-[#12141A]">
                      {p.title}
                    </h3>
                    <p className="mt-2 max-w-md text-[15px] leading-relaxed text-slate-500">
                      {p.result}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-white px-3 py-1 text-[12.5px] font-medium text-slate-600 ring-1 ring-slate-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/talk-to-us"
            className="group inline-flex items-center gap-3 rounded-full bg-[#12141A] py-2 pl-7 pr-2 text-[15px] font-semibold text-white transition-colors hover:bg-black"
          >
            Start your project
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ff0000] transition-transform duration-300 group-hover:translate-x-0.5">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}