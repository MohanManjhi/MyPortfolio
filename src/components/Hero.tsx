import { useEffect, useState } from "react";
import { ArrowRight, Download, FolderOpen, ShieldCheck, Trophy, Code2, MapPin } from "lucide-react";
import { PrimaryButton, GhostButton } from "./ui";

const words = ["smart products", "AI-powered tools", "scalable systems", "0-to-1 software"];

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % words.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-grid overflow-hidden px-[0.08em] pb-[0.12em] align-bottom" aria-live="polite">
      {words.map((w, idx) => (
        <span
          key={w}
          className="text-gradient-anim col-start-1 row-start-1 whitespace-nowrap font-serif italic transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)]"
          style={{
            transform:
              idx === i
                ? "translateY(0)"
                : idx === (i - 1 + words.length) % words.length
                  ? "translateY(-100%)"
                  : "translateY(100%)",
            opacity: idx === i ? 1 : 0,
          }}
          aria-hidden={idx !== i}
        >
          {w}
        </span>
      ))}
    </span>
  );
}

function HeroVisual() {
  const bars = [38, 52, 44, 66, 58, 74, 69, 88, 80, 95, 90, 100];
  return (
    <div className="relative mx-auto w-full max-w-5xl">
      <div className="gradient-border rounded-3xl bg-ink-2/80 p-2 shadow-2xl backdrop-blur-xl">
        <div className="overflow-hidden rounded-[20px] border border-white/5 bg-[#0c0c0f]">
          {/* window bar */}
          <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-zinc-600/60" />
            <span className="h-3 w-3 rounded-full bg-zinc-600/60" />
            <span className="h-3 w-3 rounded-full bg-zinc-600/60" />
            <div className="mx-auto flex items-center gap-2 rounded-md bg-white/5 px-3 py-1 font-mono text-[11px] text-zinc-400">
              <ShieldCheck className="h-3 w-3 text-emerald-400" /> tokencare.in · vynorix.in
            </div>
          </div>
          <div className="grid gap-4 p-4 sm:p-6 md:grid-cols-12">
            {/* left: metrics + chart */}
            <div className="space-y-4 md:col-span-8">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { k: "Monthly Users", v: "10,000+", d: "Active in India" },
                  { k: "Products Shipped", v: "4+", d: "Live in prod" },
                  { k: "Online Tools", v: "200+", d: "Ira Magic Tools" },
                ].map((m, i) => (
                  <div
                    key={m.k}
                    className="animate-fade-up rounded-xl border border-white/5 bg-white/[.03] p-3"
                    style={{ animationDelay: `${600 + i * 120}ms` }}
                  >
                    <p className="text-[10px] uppercase tracking-wider text-zinc-500 sm:text-[11px]">{m.k}</p>
                    <p className="mt-1 text-base font-semibold text-white sm:text-xl">{m.v}</p>
                    <p className="text-[11px] font-medium text-emerald-400">{m.d}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-white/5 bg-white/[.03] p-4">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-xs font-medium text-zinc-300">Production Reach · Token Care &amp; Ira Magic Tools</p>
                  <span className="rounded-full bg-white/[.06] px-2 py-0.5 text-[10px] font-medium text-zinc-300">Live</span>
                </div>
                <div className="flex h-28 items-end gap-1.5 sm:h-36 sm:gap-2">
                  {bars.map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 origin-bottom rounded-t-md bg-gradient-to-t from-zinc-600/40 to-zinc-200/90"
                      style={{ height: `${h}%`, animation: `bar-grow 1s cubic-bezier(.16,1,.3,1) ${800 + i * 60}ms both` }}
                    />
                  ))}
                </div>
              </div>
            </div>
            {/* right: terminal */}
            <div className="flex flex-col gap-4 md:col-span-4">
              <div className="flex-1 rounded-xl border border-white/5 bg-black/40 p-4 font-mono text-[11px] leading-relaxed sm:text-xs">
                <p className="text-zinc-500">$ cat mohan.json</p>
                <p className="text-zinc-400">
                  role: <span className="text-zinc-200">&quot;Full Stack Engineer&quot;</span>
                </p>
                <p className="text-zinc-400">
                  org: <span className="text-zinc-200">&quot;Vynorix Technologies&quot;</span>
                </p>
                <p className="text-zinc-400">
                  stack: <span className="text-zinc-200">Next.js · Postgres · AWS</span>
                </p>
                <p className="mt-2 text-emerald-400">● 22 public GitHub repos</p>
                <p className="text-zinc-500">
                  $ <span className="animate-blink inline-block h-3 w-1.5 translate-y-0.5 bg-zinc-400" />
                </p>
              </div>
              <div className="rounded-xl border border-white/5 bg-white/[.03] p-4">
                <p className="text-xs text-zinc-400">TokenCare OPD</p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/5">
                  <div
                    className="h-full w-[90%] rounded-full bg-zinc-300"
                    style={{ animation: "fade-up 1.2s 1s both" }}
                  />
                </div>
                <p className="mt-2 text-[11px] text-zinc-500">Next.js 14 · Prisma · WebSockets · PWA</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* floating chips */}
      <div className="glass animate-float absolute -left-3 top-1/3 hidden items-center gap-3 rounded-2xl px-4 py-3 shadow-xl lg:-left-14 lg:flex">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/[.06]">
          <Trophy className="h-5 w-5 text-amber-300" />
        </span>
        <div>
          <p className="text-sm font-semibold text-white">Microsoft Hackathon</p>
          <p className="text-xs text-zinc-400">Regional Winner</p>
        </div>
      </div>
      <div
        className="glass animate-float absolute -right-3 bottom-10 hidden items-center gap-3 rounded-2xl px-4 py-3 shadow-xl lg:-right-12 lg:flex"
        style={{ animationDelay: "-3s" }}
      >
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/[.06]">
          <Code2 className="h-5 w-5 text-zinc-200" />
        </span>
        <div>
          <p className="text-sm font-semibold text-white">400+ DSA Solved</p>
          <p className="text-xs text-zinc-400">LC · GFG · Codeforces</p>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* subtle grid background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <a
            href="#contact"
            className="animate-fade-up glass group inline-flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-xs font-medium text-zinc-300 transition-colors hover:border-white/20 sm:text-sm"
          >
            <span className="relative flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to Opportunities
            </span>
            Full Stack Engineer · Vynorix Technologies
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>

          <h1
            className="animate-fade-up mt-8 text-balance text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "100ms" }}
          >
            Mohan Manjhi — building <br className="hidden sm:block" />
            <RotatingWord />
          </h1>

          <p
            className="animate-fade-up mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg"
            style={{ animationDelay: "200ms" }}
          >
            I&apos;m <span className="text-white">Mohan Manjhi</span> — Full Stack Engineer &amp; Lead Engineer at{" "}
            <span className="text-white">Vynorix Technologies</span>. From healthcare queue management to AI-powered
            tools used by <span className="text-white">10,000+ users monthly</span>, I ship real products in India.
          </p>

          <div
            className="animate-fade-up mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={{ animationDelay: "300ms" }}
          >
            <PrimaryButton
              href="Mohan_Manjhi_Resume.pdf"
              download="Mohan_Manjhi_Resume.pdf"
              className="w-full px-7 py-3.5 sm:w-auto"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </PrimaryButton>
            <GhostButton href="#projects" className="w-full px-7 py-3.5 sm:w-auto">
              <FolderOpen className="h-4 w-4" /> Explore My Work
            </GhostButton>
          </div>

          <div
            className="animate-fade-up mt-10 flex flex-col items-center justify-center gap-5 text-sm text-zinc-400 sm:flex-row sm:gap-8"
            style={{ animationDelay: "400ms" }}
          >
            <div className="flex items-center gap-3">
              <img
                src="assets/image.png"
                alt="Mohan Manjhi"
                className="h-9 w-9 rounded-full object-cover ring-2 ring-white/20"
              />
              <div className="text-left">
                <p className="text-xs font-medium text-white">Lead Full Stack Engineer</p>
                <p className="text-xs text-zinc-400">Token Care · Vynorix Technologies</p>
              </div>
            </div>
            <span className="hidden h-8 w-px bg-white/10 sm:block" />
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-zinc-400" />
              <span className="text-xs sm:text-sm">Indore, India · B.Tech SGSITS &apos;26</span>
            </div>
          </div>
        </div>

        <div className="animate-fade-up mt-16 sm:mt-20" style={{ animationDelay: "500ms" }}>
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
