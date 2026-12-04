import { Reveal, useInView, useCountUp } from "./ui";

const products = [
  "Token Care",
  "Vynorix Technologies",
  "Ira Magic Tools",
  "Yojna Saathi",
  "AI SQL Chatbot",
  "Microsoft BhashaBandhu",
  "SGSITS Indore",
];

const stack = [
  "React.js",
  "Next.js 14",
  "TypeScript",
  "PostgreSQL",
  "Prisma ORM",
  "WebSockets",
  "AWS EC2",
  "Docker",
  "Gemini AI",
  "Mistral-7B",
  "Python",
  "Flask",
];

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const v = useCountUp(value, inView);
  return (
    <div ref={ref} className="text-center">
      <p className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
        {Math.round(v)}
        <span className="text-gradient">{suffix}</span>
      </p>
      <p className="mt-2 text-xs text-zinc-400 sm:text-sm">{label}</p>
    </div>
  );
}

export default function StatsBar() {
  return (
    <section aria-label="Products and metrics" className="relative border-y border-white/5 bg-white/[.015] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal>
          <p className="text-center text-xs font-medium uppercase tracking-[.2em] text-zinc-500">
            Products shipped &amp; ecosystems built
          </p>
        </Reveal>
        <Reveal delay={100}>
          <div className="marquee-wrap mask-x mt-8 overflow-hidden">
            <div className="animate-marquee flex w-max gap-12 sm:gap-16">
              {[...products, ...products].map((b, i) => (
                <span
                  key={i}
                  className="whitespace-nowrap text-lg font-semibold tracking-tight text-zinc-500 transition-colors duration-300 hover:text-white sm:text-xl"
                  aria-hidden={i >= products.length}
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-y-10 sm:mt-16 md:grid-cols-4">
          <Stat value={4} suffix="+" label="Products Shipped" />
          <Stat value={10} suffix="K+" label="Monthly Users" />
          <Stat value={400} suffix="+" label="DSA Problems Solved" />
          <Stat value={200} suffix="+" label="Online Tools Built" />
        </div>

        <Reveal delay={100}>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-2">
            {stack.map((s) => (
              <span
                key={s}
                className="rounded-full border border-white/10 bg-white/[.03] px-3 py-1 font-mono text-[11px] text-zinc-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:text-white"
              >
                {s}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
