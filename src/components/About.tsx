import { Building2, Layers, Cpu, Package } from "lucide-react";
import { Reveal, SectionHeading, SpotlightCard } from "./ui";

const highlights = [
  { icon: Building2, title: "Lead Full Stack Engineer", desc: "Vynorix Technologies" },
  { icon: Layers, title: "Full Stack Builder", desc: "Frontend to deployment" },
  { icon: Cpu, title: "AI & LLM", desc: "Gemini, Mistral, RAG, Whisper" },
  { icon: Package, title: "4+ Products", desc: "Shipped & serving users" },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="About Me"
          title={
            <>
              The story <span className="font-serif font-normal italic text-gradient">behind the code</span>
            </>
          }
          subtitle="From spotting real-world problems to shipping production-grade products."
        />

        <div className="mt-16 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-7">
            <Reveal>
              <div className="space-y-4 text-[15px] leading-relaxed text-zinc-400 sm:text-base">
                <p>
                  I&apos;m <strong className="font-semibold text-white">Mohan Manjhi</strong>, a Full Stack Engineer and{" "}
                  <strong className="font-semibold text-white">Lead Engineer of Vynorix Technologies</strong>. My journey
                  started when I noticed patients waiting hours in crowded clinics with no idea when their turn would
                  come. That frustration sparked <strong className="font-semibold text-white">Token Care</strong> — a smart
                  OPD queue management system now bringing order to waiting rooms across India.
                </p>
                <p>
                  Beyond Token Care, I&apos;ve built{" "}
                  <strong className="font-semibold text-white">200+ free online tools</strong> on Ira Magic Tools, a{" "}
                  <strong className="font-semibold text-white">multilingual AI voice assistant</strong> for government
                  schemes, and an <strong className="font-semibold text-white">AI-powered SQL chatbot</strong>. I also won
                  the <strong className="font-semibold text-white">Microsoft BhashaBandhu Regional Hackathon</strong> and
                  have solved <strong className="font-semibold text-white">400+ DSA problems</strong> across platforms.
                </p>
                <p>
                  I thrive on the 0-to-1 journey — from architecting multi-tenant SaaS platforms to deploying production
                  systems on AWS. I don&apos;t just write code; I{" "}
                  <strong className="font-semibold text-white">ship products that serve real users</strong>.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
              {highlights.map((h, i) => (
                <Reveal key={h.title} delay={i * 70}>
                  <SpotlightCard className="group h-full p-4 transition-all duration-500 hover:-translate-y-1 hover:border-white/15">
                    <h.icon className="h-5 w-5 text-zinc-300 transition-transform duration-500 group-hover:scale-110" />
                    <h3 className="mt-3 text-xs font-semibold text-white">{h.title}</h3>
                    <p className="mt-1 text-[11px] text-zinc-400">{h.desc}</p>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={140} className="lg:col-span-5">
            <div className="gradient-border rounded-3xl bg-ink-2/80 p-2 shadow-2xl backdrop-blur-xl">
              <div className="overflow-hidden rounded-[20px] border border-white/5 bg-[#0c0c0f]">
                <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
                  <span className="h-3 w-3 rounded-full bg-zinc-600/60" />
                  <span className="h-3 w-3 rounded-full bg-zinc-600/60" />
                  <span className="h-3 w-3 rounded-full bg-zinc-600/60" />
                  <span className="ml-2 font-mono text-xs text-zinc-500">mohan.json</span>
                </div>
                <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-zinc-300 sm:text-[13px]">
                  <code>{`{
  "name": "Mohan Manjhi",
  "role": "Full Stack Engineer",
  "company": "Vynorix Technologies",
  "location": "Indore, India",
  "products": [
    "Token Care",
    "Ira Magic Tools",
    "Yojna Saathi",
    "AI SQL Chatbot"
  ],
  "stack": [
    "Next.js", "React", "PostgreSQL",
    "AWS", "Gemini AI", "Docker"
  ],
  "motto": "Ship fast, learn faster"
}`}</code>
                </pre>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
