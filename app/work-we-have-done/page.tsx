import Image from "next/image";
import Navbar from "@/components/Navbar";
import {
  VISUALS,
  type VisualKey,
} from "@/components/services-components/ServiceVisuals";
import Footer from "@/components/footer";
import { Project, ProjectStatus } from "@/lib/types/helper.type";
import { PRINCIPLES, PROJECTS } from "@/lib/constants/helper-constants";
import { ArrowUpRight, Check, DetailRow, Eyebrow } from "@/components/ui/icons";
import { pageSEO } from "@/lib/constants/helper-constants";

export const metadata = pageSEO["/work-we-have-done"];

const container = "mx-auto w-full max-w-8rem md:px-12 xl:px-28";

const host = (url: string) => new URL(url).host.replace(/^www\./, "");

/* ------------------------------------------------------------------ */
/* Status badge                                                        */
/* ------------------------------------------------------------------ */

function StatusBadge({
  status,
  className = "",
}: {
  status: ProjectStatus;
  className?: string;
}) {
  const live = status === "live";
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] shadow-sm backdrop-blur ${
        live ? "bg-emerald-500 text-white" : "bg-amber-400 text-amber-950"
      } ${className}`}
    >
      <span className="relative flex h-2 w-2">
        <span
          className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
            live ? "bg-white" : "bg-amber-900"
          }`}
        />
        <span
          className={`relative inline-flex h-2 w-2 rounded-full ${
            live ? "bg-white" : "bg-amber-900"
          }`}
        />
      </span>
      {live ? "Live" : "In development"}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Stage (visual preview)                                              */
/* ------------------------------------------------------------------ */

function Stage({
  project,
  dark,
  className = "",
}: {
  project: Project;
  dark: boolean;
  className?: string;
}) {
  const Visual = VISUALS[project.visual as VisualKey];
  const live = project.status === "live";

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${
        project.visual === "mobile" && !project.image ? "items-start" : ""
      } ${dark ? "bg-[#0F1222]" : "bg-[#F6F7F9]"} ${className}`}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.title} website`}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          unoptimized={project.image.endsWith(".svg")}
          className="object-cover object-top"
        />
      ) : (
        <>
          {dark && (
            <div
              aria-hidden
              className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-[#4F66FF]/30 blur-[80px]"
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
          <div className="relative flex h-full w-full items-center justify-center py-8">
            <Visual dark={dark} />
          </div>
        </>
      )}

      {/* Status badge (always visible, top-left) */}
      <StatusBadge status={project.status} className="absolute left-4 top-4" />

      {/* Domain chip, only for live projects */}
      {live && (
        <span
          className={`absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[11px] backdrop-blur ${
            dark
              ? "border border-white/10 bg-white/10 text-slate-200"
              : "border border-slate-200 bg-white/90 text-slate-600"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {host(project.url)}
        </span>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section heading                                                     */
/* ------------------------------------------------------------------ */

function SectionHeading({
  status,
  count,
  title,
  text,
}: {
  status: ProjectStatus;
  count: number;
  title: string;
  text: string;
}) {
  const live = status === "live";
  return (
    <div className="grid gap-8 border-b border-[#E3E5EA] pb-10 lg:grid-cols-12 lg:items-end lg:gap-16 lg:pb-14">
      <div className="lg:col-span-7">
        <div className="flex items-center gap-3">
          <StatusBadge status={status} />
          <span className="h-px w-8 bg-slate-300" />
          <span className="font-mono text-[12px] tracking-widest text-slate-400">
            {String(count).padStart(2, "0")}{" "}
            {count === 1 ? "project" : "projects"}
          </span>
        </div>
        <h2 className="mt-6 text-[clamp(2.1rem,4.4vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#12141A]">
          {title}
        </h2>
      </div>
      <p className="max-w-md text-[16px] leading-relaxed text-slate-500 lg:col-span-5">
        {text}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Live project (large, alternating layout)                            */
/* ------------------------------------------------------------------ */

function LiveCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-[#0B1020] text-white shadow-[0_20px_50px_-30px_rgba(11,16,32,0.6)] ring-1 ring-emerald-400/30 transition-all duration-300 hover:-translate-y-1 hover:ring-emerald-400/60">
      {/* green top accent */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-emerald-400 via-emerald-300 to-transparent"
      />

      <Stage
        project={project}
        dark
        className="h-[200px] border-b border-white/10 sm:h-[220px]"
      />

      <div className="relative flex flex-1 flex-col p-6">
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ff6b6b]">
          {project.category}
        </span>
        <h3 className="mt-2 text-[22px] font-semibold leading-tight tracking-tight">
          {project.title}
        </h3>
        <p className="mt-2 text-[14px] leading-relaxed text-slate-300">
          {project.summary}
        </p>

        <ul className="mt-4 flex flex-1 flex-col gap-1.5 text-[13px] text-slate-300">
          {project.highlights.map((r) => (
            <li key={r} className="flex items-start gap-2">
              <Check className="mt-0.5 shrink-0 text-emerald-400" />
              {r}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-white/10 px-3 py-1 text-[12px] font-medium text-slate-200"
            >
              {t}
            </span>
          ))}
        </div>

        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group/btn mt-6 inline-flex w-fit items-center gap-2.5 rounded-full bg-[#ff0000] py-1.5 pl-5 pr-1.5 text-[13px] font-semibold text-white shadow-[0_8px_24px_rgba(255,0,0,0.3)] transition-all duration-300 hover:bg-[#e60000]"
        >
          Visit {host(project.url)}
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#ff0000] transition-transform duration-300 group-hover/btn:rotate-45">
            <ArrowUpRight />
          </span>
        </a>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* In-development project (compact card)                               */
/* ------------------------------------------------------------------ */

function PendingCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border-2 border-dashed border-amber-300 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:shadow-[0_20px_50px_-28px_rgba(180,120,0,0.45)]">
      {/* hazard-stripe banner */}
      <div
        aria-hidden
        className="h-2 w-full"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, #fbbf24 0 10px, #fef3c7 10px 20px)",
        }}
      />

      <div className="relative border-b border-amber-100">
        <Stage project={project} dark={false} className="h-[240px]" />
        <span className="absolute right-5 top-4 font-mono text-[11px] font-medium tracking-widest text-slate-400">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-7">
        <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-amber-600">
          {project.category}
        </span>
        <h3 className="mt-2 text-[24px] font-semibold leading-tight tracking-tight text-[#12141A]">
          {project.title}
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-slate-500">
          {project.summary}
        </p>

        {/* <dl className="mt-6 flex-1">
          <DetailRow label="About">{project.about}</DetailRow>
          <DetailRow label="Built">{project.built}</DetailRow>
          <DetailRow label="Highlights">
            <ul className="flex flex-col gap-1.5">
              {project.highlights.map((r) => (
                <li key={r} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 shrink-0 text-amber-500" />
                  {r}
                </li>
              ))}
            </ul>
          </DetailRow>
        </dl> */}

        {/* <div className="mt-6 flex flex-wrap gap-2 border-t border-amber-100 pt-6">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-amber-50 px-3.5 py-1.5 text-[13px] font-medium text-amber-800"
            >
              {t}
            </span>
          ))}
        </div> */}

        <p className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-amber-700">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
          Launching soon
        </p>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function WorkWeHaveDone() {
  const live = PROJECTS.filter((p) => p.status === "live");
  const pending = PROJECTS.filter((p) => p.status === "in-development");

  return (
    <>
      {/* ============================ HERO ============================ */}
      <header className="relative flex min-h-[60dvh] w-full flex-col justify-end overflow-hidden bg-[#0B1020]">
        <Navbar />

        <div className="absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(79,102,255,0.2),transparent_65%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_90%_35%,rgba(147,51,234,0.14),transparent_70%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_30%_at_0%_80%,rgba(255,0,0,0.1),transparent_70%)]" />
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              maskImage:
                "radial-gradient(ellipse 90% 80% at 50% 40%, #000 30%, transparent 80%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 90% 80% at 50% 40%, #000 30%, transparent 80%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0B1020] to-transparent" />
        </div>

        <div className="relative z-10 w-full px-5 pb-14 pt-40 sm:px-8 md:pb-20 md:pt-36 lg:px-12">
          <div className={container}>
            <Eyebrow dark>Our Work</Eyebrow>

            <h1 className="mt-8 w-full text-[clamp(2rem,5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-white">
              Some of our
              <br />
              <span className="bg-gradient-to-r from-[#8FA0FF] via-white to-[#ff6b6b] bg-clip-text text-transparent">
                previous work.
              </span>
            </h1>

            <div className="mt-6 grid w-full items-end gap-6 md:mt-8 md:grid-cols-[1fr_auto] md:gap-12">
              <p className="max-w-xl text-[15px] leading-relaxed text-slate-300 md:text-[17px]">
                Live products we&apos;ve built for real businesses and
                communities, plus what we&apos;re working on next. Open any live
                project and see the work for yourself.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#projects"
                  className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#ff0000] py-1.5 px-4 text-[14px] font-semibold text-white shadow-[0_8px_30px_rgba(255,0,0,0.4)] transition-all duration-300 hover:bg-[#e60000] hover:shadow-[0_8px_40px_rgba(255,0,0,0.6)] md:w-auto"
                >
                  See the projects
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#ff0000] transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight />
                  </span>
                </a>
                <a
                  href="/talk-to-us"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-[14px] font-semibold text-white backdrop-blur transition-colors hover:bg-white/10"
                >
                  Start your project
                </a>
              </div>
            </div>

            {/* Status jump links */}
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#live"
                className="inline-flex items-center gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-5 py-3 text-white backdrop-blur transition-colors hover:bg-emerald-400/20"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="text-[26px] font-semibold leading-none">
                  {live.length}
                </span>
                <span className="text-[13px] font-medium text-emerald-100">
                  Live
                </span>
              </a>
              <a
                href="#in-development"
                className="inline-flex items-center gap-3 rounded-2xl border border-amber-300/30 bg-amber-300/10 px-5 py-3 text-white backdrop-blur transition-colors hover:bg-amber-300/20"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                <span className="text-[26px] font-semibold leading-none">
                  {pending.length}
                </span>
                <span className="text-[13px] font-medium text-amber-100">
                  In development
                </span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ========================= PROJECTS ========================= */}
      <div id="projects" className="scroll-mt-20">
        {/* ========================= LIVE PROJECTS ========================= */}
        <section
          id="live"
          className="scroll-mt-20 bg-[#F6F7F9] px-5 py-14 sm:px-8 sm:py-20 lg:px-12"
        >
          <div className={container}>
            <SectionHeading
              status="live"
              count={live.length}
              title="Built, launched, and live today."
              text="Each project below is a real, running product. Here's what it is and what we built."
            />

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-12">
              {live.map((p) => (
                <LiveCard key={p.title} project={p} />
              ))}
            </div>
          </div>
        </section>

        {/* ===================== IN-DEVELOPMENT PROJECTS ===================== */}
        <section
          id="in-development"
          className="scroll-mt-20 border-t border-amber-200 bg-gradient-to-b from-amber-50/70 to-white px-5 py-20 sm:px-8 sm:py-28 lg:px-12"
        >
          <div className={container}>
            <SectionHeading
              status="in-development"
              count={pending.length}
              title="Different needs, one standard of work."
              text="These projects are being built right now. Here's a look at what's coming."
            />

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
              {pending.map((p, i) => (
                <PendingCard key={p.title} project={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ========================= PRINCIPLES ========================= */}
      <section className="bg-[#F6F7F9] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className={container}>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                <span className="h-2 w-2 bg-[#ff0000]" />
                What stays the same
              </div>
              <h2 className="mt-6 text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#12141A]">
                The approach behind every project.
              </h2>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-[#E3E5EA] border-y border-[#E3E5EA]">
                {PRINCIPLES.map((p, i) => (
                  <div key={p.title} className="flex gap-6 py-8">
                    <span className="pt-1 font-mono text-xs tracking-widest text-[#ff0000]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-[22px] font-semibold tracking-tight text-[#12141A]">
                        {p.title}
                      </h3>
                      <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-slate-500">
                        {p.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}