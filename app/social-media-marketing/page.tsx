import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/footer";
import { ArrowUpRight, Check, Eyebrow } from "@/components/ui/icons";
import {
  SOCIALMEDIAAUDIENCES,
  SOCIALMEDIAFAQS,
  SOCIALMEDIAPLATFORMS,
  SOCIALMEDIASERVICES,
  SOCIALMEDIASTEPS,
} from "@/lib/constants/helper-constants";

const COMPANY = "Your Company"; // <- replace with your company name

export const metadata: Metadata = {
  title: `Social Media Marketing for Businesses | ${COMPANY}`,
  description:
    "We help Sri Lankan businesses grow with social media marketing: content, paid ads, page management and reporting across Facebook, Instagram, TikTok and more.",
};

const container = "mx-auto w-full max-w-8rem md:px-12 xl:px-28";

export default function SocialMediaMarketingPage() {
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
            <Eyebrow dark>Social Media Marketing</Eyebrow>

            <h1 className="mt-8 w-full text-[clamp(2rem,5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-white">
              Get your business
              <br />
              <span className="bg-gradient-to-r from-[#8FA0FF] via-white to-[#ff6b6b] bg-clip-text text-transparent">
                seen, and chosen.
              </span>
            </h1>

            <div className="mt-6 grid w-full items-end gap-6 md:mt-8 md:grid-cols-[1fr_auto] md:gap-12">
              <p className="max-w-xl text-[15px] leading-relaxed text-slate-300 md:text-[17px]">
                We plan, create and run social media marketing that brings the
                right people to your business, so your followers turn into
                customers.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="/talk-to-us"
                  className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#ff0000] py-1.5 px-4 text-[14px] font-semibold text-white shadow-[0_8px_30px_rgba(255,0,0,0.4)] transition-all duration-300 hover:bg-[#e60000] hover:shadow-[0_8px_40px_rgba(255,0,0,0.6)] md:w-auto"
                >
                  Grow my business
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#ff0000] transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight />
                  </span>
                </a>
                <a
                  href="/our-services"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-[14px] font-semibold text-white backdrop-blur transition-colors hover:bg-white/10"
                >
                  What we do
                </a>
              </div>
            </div>

            {/* Platforms */}
            <div className="mt-10 flex flex-wrap gap-2.5">
              {SOCIALMEDIAPLATFORMS.map((p) => (
                <span
                  key={p}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[13px] font-medium text-slate-200 backdrop-blur"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ============================ WHY ============================ */}
      <section className="bg-[#F6F7F9] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className={container}>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                <span className="h-2 w-2 bg-[#ff0000]" />
                Why it matters
              </div>
              <h2 className="mt-6 text-[clamp(2.1rem,4.4vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#12141A]">
                Your customers are already on social media.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-[17px] leading-relaxed text-slate-500">
                People discover, compare and decide on businesses through what
                they see on their phones. A page that is active, clear and
                trustworthy makes it easy for them to choose you, message you
                and come back.
              </p>
              <p className="mt-5 text-[17px] leading-relaxed text-slate-500">
                But running it well takes time and skill. We take that off your
                plate, so you can focus on running the business while we handle
                the marketing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================== SERVICES =========================== */}
      <section
        id="services"
        className="scroll-mt-20 bg-white px-5 py-20 sm:px-8 sm:py-28 lg:px-12"
      >
        <div className={container}>
          <div className="grid gap-8 border-b border-[#E3E5EA] pb-10 lg:grid-cols-12 lg:items-end lg:gap-16 lg:pb-14">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                <span className="h-2 w-2 bg-[#ff0000]" />
                What we do
              </div>
              <h2 className="mt-6 text-[clamp(2.1rem,4.4vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#12141A]">
                Everything your social media needs.
              </h2>
            </div>
            <p className="max-w-md text-[16px] leading-relaxed text-slate-500 lg:col-span-5">
              Use us for the full service, or pick the parts your business needs
              most.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {SOCIALMEDIASERVICES.map((s, i) => (
              <article
                key={s.title}
                className="group relative overflow-hidden rounded-2xl border border-[#E3E5EA] bg-[#F6F7F9] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:bg-white hover:shadow-[0_20px_50px_-28px_rgba(18,20,26,0.3)]"
              >
                <span className="font-mono text-xs tracking-widest text-[#ff0000]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-[24px] font-semibold tracking-tight text-[#12141A]">
                  {s.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-500">
                  {s.text}
                </p>
                <ul className="mt-6 flex flex-col gap-2 border-t border-[#E3E5EA] pt-6">
                  {s.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-[14px] text-slate-600"
                    >
                      <Check className="mt-0.5 shrink-0 text-[#12141A]" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========================== WHO WE HELP ========================== */}
      <section className="bg-[#0B1020] px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-12">
        <div className={container}>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                <span className="h-2 w-2 bg-[#ff0000]" />
                Who it&apos;s for
              </div>
              <h2 className="mt-6 text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
                Built for businesses that want to grow.
              </h2>
              <p className="mt-5 max-w-md text-[16px] leading-relaxed text-slate-300">
                Whether you are just starting out or already established, we
                shape the plan around your customers and your budget.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {SOCIALMEDIAAUDIENCES.map((a) => (
                  <div
                    key={a}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-[15px] font-medium text-slate-100 transition-colors hover:border-white/20 hover:bg-white/10"
                  >
                    <Check className="shrink-0 text-[#8FA0FF]" />
                    {a}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ PROCESS ============================ */}
      <section className="bg-[#F6F7F9] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className={container}>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                <span className="h-2 w-2 bg-[#ff0000]" />
                How we work
              </div>
              <h2 className="mt-6 text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#12141A]">
                A clear plan, then steady work.
              </h2>
              <p className="mt-5 max-w-md text-[16px] leading-relaxed text-slate-500">
                Social media rewards consistency. We build a routine that keeps
                your business visible and improves with every month of results.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-[#E3E5EA] border-y border-[#E3E5EA]">
                {SOCIALMEDIASTEPS.map((s, i) => (
                  <div key={s.title} className="flex gap-6 py-8">
                    <span className="pt-1 font-mono text-xs tracking-widest text-[#ff0000]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-[22px] font-semibold tracking-tight text-[#12141A]">
                        {s.title}
                      </h3>
                      <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-slate-500">
                        {s.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================== FAQ ============================== */}
      <section className="bg-white px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className={container}>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                <span className="h-2 w-2 bg-[#ff0000]" />
                Questions
              </div>
              <h2 className="mt-6 text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#12141A]">
                Good to know.
              </h2>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-[#E3E5EA] border-y border-[#E3E5EA]">
                {SOCIALMEDIAFAQS.map((f) => (
                  <details key={f.q} className="group py-6">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[18px] font-semibold tracking-tight text-[#12141A] [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E3E5EA] text-[#ff0000] transition-transform duration-300 group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-500">
                      {f.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================== CTA ============================== */}
      {/* <section
        id="talk-to-us"
        className="scroll-mt-20 bg-[#F6F7F9] px-5 py-20 sm:px-8 sm:py-28 lg:px-12"
      >
        <div className={container}>
          <div className="relative overflow-hidden rounded-[32px] bg-[#0B1020] px-7 py-14 text-center text-white shadow-[0_30px_80px_-30px_rgba(11,16,32,0.6)] sm:px-12 sm:py-20">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#ff0000]/20 blur-[100px]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[#4F66FF]/25 blur-[100px]"
            />

            <h2 className="relative mx-auto max-w-3xl text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              Ready to grow your business online?
            </h2>
            <p className="relative mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-slate-300">
              Tell us about your business and your goals. We&apos;ll suggest a
              social media plan that fits.
            </p>

            <div className="relative mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/talk-to-us"
                className="group inline-flex items-center gap-3 rounded-full bg-[#ff0000] py-2 pl-7 pr-2 text-[15px] font-semibold text-white shadow-[0_10px_30px_rgba(255,0,0,0.35)] transition-all duration-300 hover:bg-[#e60000]"
              >
                Get a free consultation
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#ff0000] transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight />
                </span>
              </Link>
              <Link
                href="/work-we-have-done"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-[15px] font-semibold text-white backdrop-blur transition-colors hover:bg-white/10"
              >
                See our work
              </Link>
            </div>
          </div>
        </div>
      </section> */}

      <Footer />
    </>
  );
}
