import { Code2, Server, Database, Cloud, BrainCircuit, Wrench, ArrowUpRight } from "lucide-react";
import { Reveal, SectionHeading, SpotlightCard } from "./ui";

const categories = [
  {
    icon: Code2,
    title: "Frontend Development",
    desc: "Responsive, fast React & Next.js interfaces with TypeScript and Tailwind CSS.",
    tags: ["React.js", "Next.js 14", "TypeScript", "Tailwind CSS", "ES6+"],
    span: "md:col-span-2",
  },
  {
    icon: Server,
    title: "Backend & APIs",
    desc: "REST APIs, WebSockets, authentication, and role-based access control.",
    tags: ["Next.js API", "WebSockets", "Flask", "RBAC"],
    span: "",
  },
  {
    icon: Database,
    title: "Databases & ORM",
    desc: "Relational data modeling, transactional queries, and schema migrations.",
    tags: ["PostgreSQL", "Prisma ORM", "MySQL", "SQL"],
    span: "",
  },
  {
    icon: BrainCircuit,
    title: "AI & LLM Engineering",
    desc: "Multilingual voice pipelines, RAG over documents, and natural-language analytics.",
    tags: ["Gemini API", "Mistral-7B", "Whisper", "RAG", "TensorFlow.js"],
    span: "md:col-span-2",
  },
  {
    icon: Cloud,
    title: "DevOps & Cloud",
    desc: "Production deployments, containerization, and automated CI/CD workflows.",
    tags: ["AWS EC2", "Docker", "GitHub Actions", "Cloudflare Pages"],
    span: "md:col-span-2",
  },
  {
    icon: Wrench,
    title: "Tools & Languages",
    desc: "Core programming languages and daily developer tooling.",
    tags: ["C++", "Java", "Python", "Bash", "Linux", "Git"],
    span: "",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="Tech Stack"
          title={
            <>
              Skills &amp; <span className="font-serif font-normal italic text-gradient">technologies</span>
            </>
          }
          subtitle="The tools and technologies I use to take ideas from zero to production."
        />

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {categories.map((s, i) => (
            <Reveal key={s.title} delay={i * 80} className={s.span}>
              <SpotlightCard className="group h-full p-7 transition-all duration-500 hover:-translate-y-1 hover:border-white/15 sm:p-8">
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/[.05] text-zinc-200 ring-1 ring-white/10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-6deg]">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-zinc-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight text-white">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">{s.desc}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/[.05] px-2.5 py-1 text-xs text-zinc-300 ring-1 ring-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
