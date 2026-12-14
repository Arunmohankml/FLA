import type { Metadata } from "next";
import Link from "next/link";
import { AwardsHero } from "./AwardsHero";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Awards",
  description:
    "Explore Foreign Language Academy awards recognizing institutional achievements, language proficiency, educator excellence, and global partnerships.",
  alternates: {
    canonical: "https://foreignlanguageacademy.co.in/awards",
  },
};

const awardCategories = [
  {
    number: "01",
    title: "Appreciation Award",
    description:
      "An appreciation award is a formal certificate given to thank someone for their hard work, dedication, or support. It helps build team spirit, lifts motivation, and makes people feel valued.",
    accentColor: "#1d9bf0",
    hoverBg: "hover:bg-[#eef7ff]/70",
  },
  {
    number: "02",
    title: "Multilingual Scholar Award",
    description:
      "Honors teachers or students demonstrating exceptional mastery across two or more secondary or heritage languages.",
    accentColor: "#2563eb",
    hoverBg: "hover:bg-[#eff6ff]/70",
  },
  {
    number: "03",
    title: "Cultural Ambassador Award",
    description:
      "Awarded for outstanding dedication, cross-cultural engagement, and remarkable improvement in conversational fluency.",
    accentColor: "#0d9488",
    hoverBg: "hover:bg-[#f0fdfa]/70",
  },
  {
    number: "04",
    title: "Language Educator of the Year",
    description:
      "Granted for continuous professional training, mentorship, and contributions to language teaching methodology and highlights individual teachers demonstrating superior pedagogical skill, student rapport, and innovative teaching methods.",
    accentColor: "#d97706",
    hoverBg: "hover:bg-[#fffbeb]/70",
  },
  {
    number: "05",
    title: "Partnership Award",
    description:
      "Recognizes outreach programs promoting literacy and language support for language centres, schools, colleges, and firms.",
    accentColor: "#4f46e5",
    hoverBg: "hover:bg-[#eef2ff]/70",
  },
];

const latestAwardDetails = [
  { label: "Award", value: "Appreciation Award 2026" },
  { label: "Category", value: "German Language Training" },
  { label: "Awarded By", value: "Foreign Language Academy" },
  { label: "Region", value: "Global" },
  { label: "Evaluation Approach", value: "Performance-based assessment" },
  {
    label: "Purpose",
    value:
      "To recognize outstanding performance, demonstrating exceptional dedication and active participation.",
  },
];

const CERTIFICATE_PDF_URL = "/Award%20winner%202026.pdf";

export default function AwardsPage() {
  return (
    <>
      <AwardsHero />

      {/* Five Award Categories */}
      <section className="bg-white py-16 lg:py-24">
        <div className="page-shell">
          <div className="max-w-2xl">
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-[#1d9bf0]">
              Award Categories
            </p>
            <h2 className="mt-3 font-heading text-3xl font-medium leading-[1.2] tracking-[-0.03em] text-[#0c2847] sm:text-4xl lg:text-5xl">
              Honoring dedication across our{" "}
              <span className="text-[#1a6fba]">global community</span>
            </h2>
          </div>

          <div className="mt-12 divide-y divide-[#dce8f5] border-y border-[#dce8f5]">
            {awardCategories.map((award) => (
              <div
                key={award.number}
                className={`grid grid-cols-1 gap-4 px-4 py-8 transition-colors duration-200 sm:px-6 lg:grid-cols-12 lg:items-baseline lg:gap-10 lg:py-10 ${award.hoverBg}`}
              >
                <div className="flex items-baseline gap-5 lg:col-span-5">
                  <span
                    className="font-heading text-2xl font-semibold tracking-[0.06em] sm:text-3xl"
                    style={{ color: award.accentColor }}
                  >
                    {award.number}
                  </span>
                  <h3 className="font-heading text-2xl font-medium leading-[1.28] tracking-[-0.02em] text-[#0c2847] sm:text-[26px]">
                    {award.title}
                  </h3>
                </div>

                <p className="text-base leading-[1.75] text-[#334155] lg:col-span-7 lg:text-lg">
                  {award.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Discover FLA's Latest Awards */}
      <section
        id="latest-awards"
        className="relative scroll-mt-24 overflow-hidden border-t border-[#dce8f5] bg-gradient-to-b from-[#eef7ff] via-[#f4faff] to-white py-16 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-10 size-[360px] rounded-full bg-[#1d9bf0]/12 blur-[100px]"
        />

        <div className="page-shell relative z-10">
          <div className="max-w-2xl">
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-[#1d9bf0]">
              Latest Recognition
            </p>
            <h2 className="mt-3 font-heading text-3xl font-medium leading-[1.2] tracking-[-0.03em] text-[#0c2847] sm:text-4xl lg:text-5xl">
              Discover FLA&rsquo;s latest awards
            </h2>
          </div>

          <div className="mt-10 overflow-hidden rounded-[32px] border border-[#b9e2ff] bg-white shadow-[0_24px_70px_rgba(29,155,240,0.14)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left colourful feature panel */}
              <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0c2847] via-[#124a7a] to-[#1d9bf0] p-8 text-white sm:p-10 lg:col-span-5 lg:p-12">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-[#f59e0b]/20 blur-[60px]"
                />

                <div className="relative z-10">
                  <div className="h-1 w-12 rounded-full bg-[#f59e0b]" />
                  <p className="mt-5 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#bae6fd]">
                    Featured Award
                  </p>
                  <h3 className="mt-3 font-heading text-3xl font-medium leading-[1.2] tracking-[-0.02em] text-white sm:text-4xl">
                    Appreciation Award 2026
                  </h3>
                  <p className="mt-4 text-base leading-[1.7] text-white/85">
                    An official recognition celebrating exceptional dedication,
                    consistent progress, and active participation in German
                    Language Training.
                  </p>
                </div>

                <div className="relative z-10 mt-10 border-t border-white/20 pt-8">
                  <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#fde68a]">
                    Certificate of Appreciation
                  </p>
                  <a
                    href={CERTIFICATE_PDF_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex h-14 items-center gap-3 rounded-full bg-white px-8 text-base font-semibold text-[#0c2847] shadow-[0_12px_30px_rgba(0,0,0,0.18)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#EAF4FF]"
                  >
                    Click Here
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>

              {/* Right structured details */}
              <div className="bg-white p-8 sm:p-10 lg:col-span-7 lg:p-12">
                <dl className="divide-y divide-[#dce8f5] border-y border-[#dce8f5]">
                  {latestAwardDetails.map((item) => (
                    <div
                      key={item.label}
                      className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:gap-6 sm:py-5"
                    >
                      <dt className="font-heading text-sm font-semibold text-[#1a6fba] sm:col-span-4">
                        {item.label}
                      </dt>
                      <dd className="text-base leading-[1.65] text-[#0c2847] sm:col-span-8">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA matching About & other pages */}
      <section className="blue-dark-panel blue-grid-bg py-16 lg:py-20">
        <div className="relative z-10 page-shell max-w-3xl text-center">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#bae6fd]">
            Get Started
          </p>

          <h2 className="mt-4 font-heading text-3xl font-medium leading-[1.33] tracking-[-0.02em] text-white sm:text-5xl">
            Begin your language journey with Foreign Language Academy
          </h2>

          <p className="mx-auto mt-4 max-w-md text-lg text-white/80">
            Book a free demo. No payment required. No obligation.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/register"
              prefetch={false}
              className="inline-flex h-14 items-center rounded-full bg-white px-8 text-base font-semibold text-[#071D2E] transition-all duration-300 hover:scale-105 hover:bg-white/90"
            >
              Book Free Demo →
            </Link>

            <Link
              href="/courses"
              prefetch={false}
              className="inline-flex h-14 items-center rounded-full border border-white/25 bg-white/10 px-8 text-base font-semibold text-white transition-colors hover:bg-white/20"
            >
              View Courses
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
