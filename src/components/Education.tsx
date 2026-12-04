import { GraduationCap, Award, Trophy, Code2, Star } from "lucide-react";
import { Reveal, SectionHeading, SpotlightCard } from "./ui";

const education = [
  {
    icon: GraduationCap,
    degree: "B.Tech in Computer Engineering",
    school: "SGSITS, Indore",
    period: "Expected Graduation: 2026",
    highlight: "DSA, DBMS, OS, Computer Networks",
  },
  {
    icon: Award,
    degree: "Diploma in Computer Engineering",
    school: "Govt. Polytechnic College, Raghogarh",
    period: "Graduated 2023",
    highlight: "CGPA: 9.11 / 10",
  },
];

const awards = [
  {
    icon: Trophy,
    title: "Microsoft BhashaBandhu Hackathon Regional Winner",
    desc: "Built a multilingual solution recognized by Microsoft for innovation in Indian language technology.",
  },
  {
    icon: Code2,
    title: "400+ DSA Problems Solved",
    desc: "Consistent problem solver on LeetCode, GeeksForGeeks, and Codeforces.",
  },
  {
    icon: Star,
    title: "Student of the Year",
    desc: "Awarded during Diploma program for academic excellence and outstanding leadership.",
  },
];

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="Education & Awards"
          title={
            <>
              Academic background &amp; <span className="font-serif font-normal italic text-gradient">recognition</span>
            </>
          }
        />

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {education.map((ed, i) => (
            <Reveal key={ed.degree} delay={i * 80}>
              <SpotlightCard className="group h-full p-7 transition-all duration-500 hover:-translate-y-1 hover:border-white/15 sm:p-8">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/[.05] text-zinc-200 ring-1 ring-white/10">
                  <ed.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-white">{ed.degree}</h3>
                <p className="mt-1 text-sm font-medium text-zinc-400">{ed.school}</p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-white/[.05] px-3 py-1 font-mono text-xs text-zinc-300 ring-1 ring-white/10">
                    {ed.period}
                  </span>
                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-400/20">
                    {ed.highlight}
                  </span>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {awards.map((a, i) => (
            <Reveal key={a.title} delay={160 + i * 80}>
              <SpotlightCard className="group h-full p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/15 sm:p-7">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/[.05] text-zinc-200 ring-1 ring-white/10">
                  <a.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-base font-semibold leading-snug text-white">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{a.desc}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
