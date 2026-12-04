import { Briefcase, Check } from "lucide-react";
import { Reveal, SectionHeading } from "./ui";

const techs = ["Next.js 14", "PostgreSQL", "Prisma ORM", "WebSockets", "Firebase FCM", "Razorpay", "PWA"];

const bullets = [
  "Architected a multi-tenant OPD queue management system with role-based access (Patient, Doctor, Receptionist, Admin)",
  "Implemented real-time token state synchronization using WebSockets and push notifications for low-latency updates",
  "Built secure payment flows (Online, Cash, QR, Wallet) with transactional guarantees via Prisma",
  "Delivered offline-first PWA experience and handled deployment, monitoring, and production reliability",
  "System actively used by clinics across India with real patients and doctors",
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="Experience"
          title={
            <>
              Work <span className="font-serif font-normal italic text-gradient">experience</span>
            </>
          }
          subtitle="Building real products serving real users in production."
        />

        <Reveal delay={100}>
          <div className="gradient-border mx-auto mt-14 max-w-4xl rounded-3xl bg-ink-2/70 p-6 backdrop-blur-xl sm:p-10">
            <div className="flex flex-col justify-between gap-4 border-b border-white/5 pb-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/[.05] text-zinc-200 ring-1 ring-white/10">
                  <Briefcase className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    TokenCare — OPD Queue Management
                  </h3>
                  <p className="mt-1 text-sm font-medium text-zinc-400">Lead Full Stack Engineer</p>
                </div>
              </div>
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs text-emerald-300 ring-1 ring-emerald-400/20">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Nov 2025 — Present
              </span>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {techs.map((t) => (
                <span
                  key={t}
                  className="rounded-md bg-white/[.04] px-2.5 py-1 font-mono text-[11px] text-zinc-400 ring-1 ring-white/5"
                >
                  {t}
                </span>
              ))}
            </div>

            <ul className="mt-6 space-y-3">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/[.06]">
                    <Check className="h-3 w-3 text-zinc-300" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
