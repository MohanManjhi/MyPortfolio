import { useState } from "react";
import {
  Activity,
  Building2,
  Wand2,
  Mic,
  Database,
  Check,
  ArrowUpRight,
  ExternalLink,
  Layers,
  Globe,
  FileText,
  Image as ImageIcon,
  Code2,
  RefreshCw,
} from "lucide-react";
import { Reveal, SectionHeading, cn } from "./ui";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" />
  </svg>
);

type Project = {
  id: string;
  label: string;
  icon: typeof Activity;
  badge: string;
  title: string;
  subtitle: string;
  desc: string;
  points: string[];
  stack: string[];
  url: string;
  cta: string;
  isGithub?: boolean;
  hasLivePreview?: boolean;
  windowUrl: string;
};

const projects: Project[] = [
  {
    id: "tokencare",
    label: "Token Care",
    icon: Activity,
    badge: "Flagship Product",
    title: "Token Care",
    subtitle: "Smart OPD & Queue Management",
    desc: "Chaos in the waiting room is a thing of the past. Token Care simplifies outpatient departments for clinics and hospitals by digitizing the queue system.",
    points: [
      "Reduces patient waiting time significantly",
      "Organizes queues with simple digital tokens",
      "Gives doctors a real-time patient flow dashboard",
      "Improves patient satisfaction and calm",
    ],
    stack: ["Next.js 14", "PostgreSQL", "Prisma ORM", "WebSockets", "PWA", "Razorpay", "AWS", "Neon"],
    url: "https://tokencare.in/",
    cta: "Visit tokencare.in",
    hasLivePreview: true,
    windowUrl: "tokencare.in",
  },
  {
    id: "vynorix",
    label: "Vynorix",
    icon: Building2,
    badge: "Our Company",
    title: "Vynorix Technologies",
    subtitle: "Smart Solutions That Simplify Your Daily Life",
    desc: "The official company website showcasing our products, team, and vision. Features a modern dark design, product landing pages with interactive mockups, team profile, and company blog.",
    points: [
      "Modern dark theme with interactive UI",
      "Product showcase with browser mockups",
      "SEO optimized & blazing fast on Cloudflare Pages",
      "Team profile & company blog",
    ],
    stack: ["Next.js", "Tailwind CSS", "TypeScript", "Cloudflare Pages", "SEO"],
    url: "https://vynorix.in/",
    cta: "Visit vynorix.in",
    hasLivePreview: true,
    windowUrl: "vynorix.in",
  },
  {
    id: "ira",
    label: "Ira Magic Tools",
    icon: Wand2,
    badge: "200+ Free Tools",
    title: "Ira Magic Tools",
    subtitle: "Your All-in-One Digital Toolbox",
    desc: "A comprehensive web-based platform with over 200+ free online tools. Simplify digital workflows for everyone — from students to enterprise professionals.",
    points: [
      "Complete Document & PDF Suite (Merge, Split, Convert)",
      "Advanced Image Tools & Format Conversion",
      "Developer Utilities (Formatters, Encoders, SEO)",
      "AI-Powered Content Generation & Analysis",
    ],
    stack: ["Next.js 14", "TypeScript", "WebAssembly", "Cloudflare Pages"],
    url: "https://www.iramagictools.in/",
    cta: "Visit iramagictools.in",
    hasLivePreview: true,
    windowUrl: "iramagictools.in",
  },
  {
    id: "yojna",
    label: "Yojna Saathi",
    icon: Mic,
    badge: "Regional Hackathon Winner",
    title: "Yojna Saathi",
    subtitle: "Multilingual Government Scheme Assistant",
    desc: "Voice-based AI assistant that helps citizens discover and apply for government schemes in their native language. Won the Microsoft BhashaBandhu Regional Hackathon.",
    points: [
      "Hindi & Marathi voice input with Whisper",
      "Fine-tuned Mistral-7B for intent recognition",
      "RAG pipeline over government scheme documents",
      "Real-time eligibility & application status",
    ],
    stack: ["Mistral-7B", "OpenAI Whisper", "Gemini API", "RAG", "React"],
    url: "https://github.com/MohanManjhi/YojnaSaathi",
    cta: "Source Code",
    isGithub: true,
    windowUrl: "github.com/MohanManjhi/YojnaSaathi",
  },
  {
    id: "sql",
    label: "AI SQL Chatbot",
    icon: Database,
    badge: "AI Project",
    title: "AI SQL Chatbot",
    subtitle: "Natural Language to SQL Analytics",
    desc: "AI-powered chatbot that translates plain English into SQL queries and generates dynamic data visualizations. Enables non-technical users to run analytics effortlessly.",
    points: [
      "Natural Language to SQL translation",
      "Auto-generated charts & visualizations",
      "Gemini LLM with 20% faster response",
      "Data table export (PDF, CSV)",
    ],
    stack: ["Flask", "React", "SQL", "Gemini LLM", "Python"],
    url: "https://github.com/MohanManjhi/ai-powered-sql-chatbot",
    cta: "Source Code",
    isGithub: true,
    windowUrl: "github.com/MohanManjhi/ai-powered-sql-chatbot",
  },
];

function TokenCareMock() {
  const pts = "0,65 40,55 80,58 120,42 160,46 200,28 240,32 280,16 320,20 360,8";
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between rounded-lg bg-white/[.04] px-3 py-2.5 ring-1 ring-white/5">
        <div>
          <p className="text-xs font-semibold text-white">Dr. Sharma&apos;s Clinic</p>
          <p className="text-[11px] text-zinc-500">Live OPD Status · WebSocket Sync</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> LIVE
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        <div className="animate-fade-up rounded-lg bg-white/[.06] p-3 ring-1 ring-white/15">
          <span className="block text-[10px] uppercase tracking-wider text-zinc-400">Now Serving</span>
          <span className="mt-1 block font-mono text-2xl font-bold text-white">#A07</span>
        </div>
        <div className="animate-fade-up rounded-lg bg-white/[.04] p-3 ring-1 ring-white/5" style={{ animationDelay: "80ms" }}>
          <span className="block text-[10px] uppercase tracking-wider text-zinc-400">Queue Size</span>
          <span className="mt-1 block font-mono text-2xl font-bold text-white">12</span>
        </div>
      </div>
      <div className="rounded-lg bg-white/[.03] p-2.5 ring-1 ring-white/5">
        <svg viewBox="0 0 360 72" className="h-16 w-full" aria-hidden>
          <defs>
            <linearGradient id="tc-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#a1a1aa" stopOpacity=".28" />
              <stop offset="100%" stopColor="#a1a1aa" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points={`0,72 ${pts} 360,72`} fill="url(#tc-fill)" />
          <polyline
            points={pts}
            fill="none"
            stroke="#e4e4e7"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="500"
            strokeDashoffset="500"
            style={{ animation: "dash 1.4s ease forwards" }}
          />
        </svg>
      </div>
      <div className="flex items-center justify-between rounded-lg bg-white/[.04] px-3 py-2.5 ring-1 ring-white/5">
        <div className="flex items-center gap-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-white/10 font-mono text-xs font-bold text-white">
            08
          </span>
          <div>
            <p className="text-xs font-medium text-white">Next: Rajesh Kumar</p>
            <p className="text-[10px] text-zinc-500">Est. wait ~4 min</p>
          </div>
        </div>
        <span className="rounded-md bg-white px-2.5 py-1 text-[11px] font-semibold text-zinc-950">Call</span>
      </div>
    </div>
  );
}

function VynorixMock() {
  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-md bg-white/10 text-[10px] font-bold text-white">
            V
          </span>
          <span className="text-xs font-semibold text-white">Vynorix Technologies</span>
        </div>
        <span className="rounded-full bg-white/[.05] px-2.5 py-0.5 font-mono text-[10px] text-zinc-400">vynorix.in</span>
      </div>
      <div className="rounded-xl bg-white/[.03] p-4 ring-1 ring-white/5">
        <p className="text-base font-semibold leading-snug text-white">
          Smart solutions that <span className="font-serif italic text-zinc-300">simplify</span> your daily life
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
          Building intuitive, secure software products deployed globally on Cloudflare Pages.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {[
          { name: "Token Care", sub: "OPD Queue Platform", status: "Live" },
          { name: "Ira Magic Tools", sub: "200+ Online Utilities", status: "10K+ / mo" },
        ].map((item, i) => (
          <div
            key={item.name}
            className="animate-fade-up rounded-xl bg-white/[.04] p-3 ring-1 ring-white/5"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-white">{item.name}</span>
              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">
                {item.status}
              </span>
            </div>
            <p className="mt-1.5 text-[11px] text-zinc-400">{item.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function IraMock() {
  const tools = [
    { icon: FileText, name: "PDF Suite", sub: "Merge · Split · Compress" },
    { icon: ImageIcon, name: "Image Tools", sub: "Resize · WebP · Convert" },
    { icon: Code2, name: "Dev Utilities", sub: "JSON · JWT · Formatters" },
    { icon: RefreshCw, name: "Converters", sub: "Units · Text · SEO" },
  ];
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between rounded-lg bg-white/[.04] px-3 py-2 ring-1 ring-white/5">
        <span className="text-xs font-semibold text-white">Ira Magic Tools</span>
        <span className="rounded-full bg-white/[.06] px-2.5 py-0.5 font-mono text-[10px] text-zinc-300">
          200+ Free Tools
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {tools.map((t, i) => (
          <div
            key={t.name}
            className="animate-fade-up rounded-xl bg-white/[.03] p-3 ring-1 ring-white/5"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <t.icon className="h-4 w-4 text-zinc-300" />
            <p className="mt-2 text-xs font-semibold text-white">{t.name}</p>
            <p className="mt-0.5 text-[11px] text-zinc-400">{t.sub}</p>
          </div>
        ))}
      </div>
      <div className="rounded-lg bg-white/[.04] px-3 py-2 text-center text-[11px] font-medium text-zinc-300 ring-1 ring-white/10">
        Zero sign-up · Instant browser processing via WebAssembly
      </div>
    </div>
  );
}

function YojnaMock() {
  return (
    <div className="flex h-full flex-col gap-3 text-[13px]">
      <div className="animate-fade-up ml-auto max-w-[84%] rounded-2xl rounded-br-sm bg-white px-3.5 py-2.5 font-medium text-zinc-950">
        मुझे PM-Kisan योजना के बारे में जानकारी चाहिए।
      </div>
      <div
        className="animate-fade-up max-w-[90%] rounded-2xl rounded-bl-sm bg-white/[.06] px-3.5 py-3 text-zinc-200 ring-1 ring-white/5"
        style={{ animationDelay: "180ms" }}
      >
        <p className="font-semibold text-white">PM-Kisan Samman Nidhi Yojana</p>
        <p className="mt-1 text-xs text-zinc-300">किसानों को प्रति वर्ष ₹6,000 की सहायता · 3 किस्तों में सीधे बैंक खाते में</p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          <span className="rounded-md bg-white/[.06] px-2 py-0.5 text-[10px] text-zinc-300">Whisper ASR</span>
          <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">Mistral-7B RAG</span>
        </div>
      </div>
      <div className="mt-auto flex items-center gap-2 rounded-xl bg-white/[.04] px-3 py-2.5 ring-1 ring-white/5">
        <Mic className="h-4 w-4 text-zinc-300" />
        <span className="text-xs text-zinc-500">Speak in Hindi, Marathi, or English…</span>
      </div>
    </div>
  );
}

function SqlMock() {
  const bars = [
    { label: "Electronics", h: 86 },
    { label: "Apparel", h: 66 },
    { label: "Home", h: 52 },
    { label: "Books", h: 38 },
  ];
  return (
    <div className="space-y-3">
      <div className="animate-fade-up ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-white px-3.5 py-2 text-xs font-medium text-zinc-950">
        Show revenue by product category for Q3
      </div>
      <div className="animate-fade-up rounded-xl bg-black/50 p-3 font-mono text-[11px] leading-relaxed text-zinc-200 ring-1 ring-white/5" style={{ animationDelay: "120ms" }}>
        SELECT Category, SUM(Revenue)
        <br />
        FROM Sales WHERE Quarter = &apos;Q3&apos;
        <br />
        GROUP BY Category;
      </div>
      <div className="rounded-xl bg-white/[.03] p-3 ring-1 ring-white/5">
        <div className="flex h-24 items-end gap-3">
          {bars.map((b, i) => (
            <div key={b.label} className="flex flex-1 flex-col items-center gap-1.5">
              <div
                className="w-full origin-bottom rounded-t-md bg-gradient-to-t from-zinc-600/50 to-zinc-200/90"
                style={{
                  height: `${b.h}%`,
                  animation: `bar-grow 1s cubic-bezier(.16,1,.3,1) ${200 + i * 80}ms both`,
                }}
              />
              <span className="text-[10px] text-zinc-400">{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState(0);
  const [viewMode, setViewMode] = useState<"mockup" | "live">("mockup");
  const c = projects[active];
  const showLive = Boolean(c.hasLivePreview && viewMode === "live");

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="Selected Work"
          title={
            <>
              Real products. <span className="font-serif font-normal italic text-gradient">Shipped end-to-end.</span>
            </>
          }
          subtitle="Products and systems I designed, built, and shipped into production."
        />

        <Reveal delay={100}>
          <div
            role="tablist"
            aria-label="Featured projects"
            className="glass mx-auto mt-12 flex w-full max-w-3xl gap-1 overflow-x-auto rounded-2xl p-1.5"
          >
            {projects.map((cs, i) => (
              <button
                key={cs.id}
                role="tab"
                id={`tab-${cs.id}`}
                aria-selected={active === i}
                aria-controls={`panel-${cs.id}`}
                onClick={() => setActive(i)}
                className={cn(
                  "flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-300",
                  active === i ? "bg-white text-zinc-950 shadow-lg" : "text-zinc-400 hover:bg-white/5 hover:text-white"
                )}
              >
                <cs.icon className="h-4 w-4 shrink-0" />
                {cs.label}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div
            key={c.id}
            role="tabpanel"
            id={`panel-${c.id}`}
            aria-labelledby={`tab-${c.id}`}
            className="gradient-border mt-10 grid items-center gap-8 rounded-3xl bg-ink-2/70 p-6 backdrop-blur-xl sm:p-10 lg:grid-cols-2 lg:gap-12"
          >
            <div className="animate-fade-up flex flex-col">
              <p className="text-sm text-zinc-400">
                <span className="font-semibold text-white">{c.badge}</span> · {c.subtitle}
              </p>
              <h3 className="mt-3 text-balance text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
                {c.title}
              </h3>
              <p className="mt-4 leading-relaxed text-zinc-400">{c.desc}</p>
              <ul className="mt-6 space-y-2.5">
                {c.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm text-zinc-300">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/[.06]">
                      <Check className="h-3 w-3 text-zinc-300" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {c.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md bg-white/[.04] px-2 py-1 font-mono text-[11px] text-zinc-400 ring-1 ring-white/5"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <div className="mt-8">
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 transition-all hover:-translate-y-0.5 hover:opacity-90"
                >
                  {c.isGithub && <GithubIcon className="h-4 w-4" />}
                  {c.cta}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="h-full min-h-[340px] rounded-2xl border border-white/10 bg-[#0c0c0f] p-4 shadow-2xl sm:p-5">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="ml-2 truncate font-mono text-[11px] text-zinc-500">{c.windowUrl}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {c.hasLivePreview && (
                      <div className="flex rounded-lg border border-white/10 bg-white/[.04] p-0.5 text-[11px]">
                        <button
                          type="button"
                          onClick={() => setViewMode("mockup")}
                          className={cn(
                            "inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium transition-colors",
                            viewMode === "mockup" ? "bg-white text-zinc-950" : "text-zinc-400 hover:text-white"
                          )}
                        >
                          <Layers className="h-3 w-3" /> Preview
                        </button>
                        <button
                          type="button"
                          onClick={() => setViewMode("live")}
                          className={cn(
                            "inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium transition-colors",
                            viewMode === "live" ? "bg-white text-zinc-950" : "text-zinc-400 hover:text-white"
                          )}
                        >
                          <Globe className="h-3 w-3" /> Live
                        </button>
                      </div>
                    )}
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${c.title} in new tab`}
                      className="rounded-md p-1 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {showLive ? (
                  <div className="relative h-[280px] w-full overflow-hidden rounded-xl bg-white">
                    <iframe
                      key={c.url}
                      src={c.url}
                      title={`${c.title} live preview`}
                      className="h-[200%] w-[200%] origin-top-left scale-50 border-0"
                      loading="lazy"
                      sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                    />
                  </div>
                ) : (
                  <>
                    {c.id === "tokencare" && <TokenCareMock />}
                    {c.id === "vynorix" && <VynorixMock />}
                    {c.id === "ira" && <IraMock />}
                    {c.id === "yojna" && <YojnaMock />}
                    {c.id === "sql" && <SqlMock />}
                  </>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        {/* GitHub Activity */}
        <Reveal delay={200}>
          <div className="glass mt-8 flex flex-col items-center justify-between gap-6 rounded-3xl p-6 sm:flex-row sm:p-8">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/[.06] text-white ring-1 ring-white/10">
                <GithubIcon className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-white">GitHub Activity</h3>
                <p className="text-sm text-zinc-400">Active open-source builder with consistent contributions</p>
              </div>
            </div>
            <div className="flex items-center gap-8">
              <div className="text-center">
                <p className="text-2xl font-semibold text-white">22</p>
                <p className="text-xs text-zinc-500">Public Repos</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-semibold text-white">7+</p>
                <p className="text-xs text-zinc-500">Languages</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-semibold text-white">3+</p>
                <p className="text-xs text-zinc-500">Years Active</p>
              </div>
            </div>
            <a
              href="https://github.com/MohanManjhi"
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white transition-all hover:border-white/20 hover:bg-white/10"
            >
              View Profile <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
