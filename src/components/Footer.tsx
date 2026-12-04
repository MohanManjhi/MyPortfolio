import { ArrowUp, Mail, Globe } from "lucide-react";
import { Logo } from "./Navbar";

type IconProps = { className?: string };
const Linkedin = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
  </svg>
);
const Github = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" />
  </svg>
);

const cols = [
  {
    h: "Navigation",
    l: [
      ["About", "#about"],
      ["Skills", "#skills"],
      ["Experience", "#experience"],
      ["Projects", "#projects"],
    ],
  },
  {
    h: "Projects",
    l: [
      ["Token Care", "https://tokencare.in/"],
      ["Vynorix Technologies", "https://vynorix.in/"],
      ["Ira Magic Tools", "https://www.iramagictools.in/"],
      ["Yojna Saathi", "https://github.com/MohanManjhi/YojnaSaathi"],
    ],
  },
  {
    h: "Connect",
    l: [
      ["mohanmanjhi1315@gmail.com", "mailto:mohanmanjhi1315@gmail.com"],
      ["+91 787-966-4973", "tel:+917879664973"],
      ["Education", "#education"],
      ["Resume (PDF)", "Mohan_Manjhi_Resume.pdf"],
    ],
  },
];

const socials = [
  { i: Linkedin, l: "LinkedIn", h: "https://www.linkedin.com/in/mohan-manjhi/" },
  { i: Github, l: "GitHub", h: "https://github.com/MohanManjhi" },
  { i: Globe, l: "Vynorix", h: "https://vynorix.in/" },
  { i: Mail, l: "Email", h: "mailto:mohanmanjhi1315@gmail.com" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 pt-16 pb-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-500">
              Full Stack Engineer &amp; Lead Engineer at Vynorix Technologies. Building smart digital products in India.
            </p>
            <div className="mt-6 flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.l}
                  href={s.h}
                  target={s.h.startsWith("http") ? "_blank" : undefined}
                  rel={s.h.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={s.l}
                  className="glass grid h-10 w-10 place-items-center rounded-xl text-zinc-400 transition-all duration-300 hover:-translate-y-0.5 hover:text-white"
                >
                  <s.i className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <h3 className="text-sm font-semibold text-white">{c.h}</h3>
              <ul className="mt-4 space-y-3">
                {c.l.map(([t, h]) => (
                  <li key={t}>
                    <a
                      href={h}
                      target={h.startsWith("http") ? "_blank" : undefined}
                      rel={h.startsWith("http") ? "noopener noreferrer" : undefined}
                      download={h.endsWith(".pdf") ? "Mohan_Manjhi_Resume.pdf" : undefined}
                      className="text-sm text-zinc-500 transition-colors hover:text-white"
                    >
                      {t}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div aria-hidden className="mt-16 select-none overflow-hidden">
          <p className="footer-watermark bg-clip-text text-center text-[16vw] font-bold leading-none tracking-tighter text-transparent lg:text-[10rem]">
            Mohan Manjhi
          </p>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-xs text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Mohan Manjhi. All rights reserved.</p>
          <p>Indore, India · Full Stack Engineer</p>
          <a href="#top" className="group inline-flex items-center gap-1.5 hover:text-white">
            Back to top <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
