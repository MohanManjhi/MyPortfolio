import { useState, type FormEvent } from "react";
import { Mail, Phone, Download, Send, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Reveal, cn } from "./ui";

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "mohanmanjhi1315@gmail.com",
    href: "mailto:mohanmanjhi1315@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 787-966-4973",
    href: "tel:+917879664973",
  },
];

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || "Visitor"}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:mohanmanjhi1315@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const input =
    "w-full rounded-xl border border-white/10 bg-white/[.03] px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none transition-all duration-300 focus:border-white/30 focus:bg-white/[.05] focus:ring-2 focus:ring-white/10";

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal>
          <div className="gradient-border relative overflow-hidden rounded-[2rem] bg-ink-2/80 backdrop-blur-xl">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="bg-grid absolute inset-0 opacity-60" />
            </div>

            <div className="relative grid gap-12 p-6 sm:p-10 lg:grid-cols-2 lg:p-14">
              <div className="flex flex-col">
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-400/20">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Open to Full-Time Roles
                </span>
                <h2 className="mt-6 text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl">
                  Let&apos;s build something <span className="font-serif font-normal italic text-gradient-anim">remarkable</span> together.
                </h2>
                <p className="mt-5 max-w-md leading-relaxed text-zinc-400">
                  I&apos;m actively looking for full-time opportunities as a Full Stack Engineer. If you&apos;re a
                  recruiter, hiring manager, or just want to chat about tech — I&apos;d love to hear from you.
                </p>

                <div className="mt-8 space-y-3">
                  {contacts.map((c) => (
                    <a
                      key={c.label}
                      href={c.href}
                      className="glass group flex items-center justify-between rounded-2xl p-4 transition-all hover:border-white/20"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/[.06] text-zinc-200">
                          <c.icon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-xs text-zinc-500">{c.label}</p>
                          <p className="text-sm font-medium text-white">{c.value}</p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                    </a>
                  ))}
                </div>

                <div className="mt-6">
                  <a
                    href="Mohan_Manjhi_Resume.pdf"
                    download="Mohan_Manjhi_Resume.pdf"
                    className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white transition-all hover:border-white/20 hover:bg-white/10"
                  >
                    <Download className="h-4 w-4 text-zinc-300" /> Download Resume (PDF)
                  </a>
                </div>
              </div>

              <div className="glass rounded-3xl p-6 sm:p-8">
                {sent ? (
                  <div className="animate-fade-up flex h-full min-h-[340px] flex-col items-center justify-center text-center" role="status">
                    <span className="relative grid h-16 w-16 place-items-center rounded-full bg-emerald-500/15">
                      <span className="animate-pulse-ring absolute inset-0 rounded-full bg-emerald-400/30" />
                      <CheckCircle2 className="h-8 w-8 text-emerald-400" />
                    </span>
                    <h3 className="mt-6 text-2xl font-semibold text-white">Opening your mail client</h3>
                    <p className="mt-3 max-w-xs text-zinc-400">
                      Or reach out directly at{" "}
                      <a href="mailto:mohanmanjhi1315@gmail.com" className="text-white underline">
                        mohanmanjhi1315@gmail.com
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="mt-8 text-sm text-zinc-300 underline-offset-4 hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} className="space-y-5">
                    <div>
                      <label htmlFor="c-name" className="mb-1.5 block text-xs font-medium text-zinc-300">
                        Full name
                      </label>
                      <input
                        id="c-name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className={input}
                      />
                    </div>
                    <div>
                      <label htmlFor="c-email" className="mb-1.5 block text-xs font-medium text-zinc-300">
                        Email
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className={input}
                      />
                    </div>
                    <div>
                      <label htmlFor="c-msg" className="mb-1.5 block text-xs font-medium text-zinc-300">
                        Message
                      </label>
                      <textarea
                        id="c-msg"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about the role, team, or project..."
                        className={cn(input, "resize-none")}
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn-shine group flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-zinc-950 transition-all duration-300 hover:-translate-y-0.5 hover:opacity-95"
                    >
                      <Send className="h-4 w-4" /> Send Me a Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
