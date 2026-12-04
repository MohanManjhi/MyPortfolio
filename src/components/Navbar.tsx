import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { cn } from "./ui";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export function Logo() {
  return (
    <a href="#top" className="group flex items-center gap-2.5" aria-label="Mohan Manjhi — home">
      <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/15 bg-white/[0.06] text-xs font-bold text-white transition-transform duration-300 group-hover:scale-105">
        MM
      </span>
      <span className="text-[15px] font-semibold tracking-tight text-white">
        Mohan Manjhi
      </span>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Main"
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 sm:px-5",
          scrolled ? "glass shadow-[0_10px_30px_-10px_rgba(0,0,0,.35)]" : "border border-transparent"
        )}
      >
        <Logo />
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-sm transition-colors duration-300 hover:text-white",
                  active === l.href.slice(1) ? "text-white" : "text-zinc-400"
                )}
              >
                {active === l.href.slice(1) && (
                  <span className="absolute inset-0 -z-10 rounded-full bg-white/[.07] ring-1 ring-white/10" />
                )}
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href="Mohan_Manjhi_Resume.pdf"
            download="Mohan_Manjhi_Resume.pdf"
            className="btn-shine group hidden items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-zinc-950 transition-all hover:opacity-90 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
            Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-xl text-white ring-1 ring-white/10 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          "glass mx-auto mt-2 max-w-6xl origin-top overflow-hidden rounded-2xl transition-all duration-500 md:hidden",
          open ? "max-h-[480px] opacity-100" : "pointer-events-none max-h-0 opacity-0"
        )}
      >
        <ul className="flex flex-col p-3">
          {links.map((l, i) => (
            <li
              key={l.href}
              style={{ transitionDelay: `${i * 40}ms` }}
              className={cn("transition-all duration-500", open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0")}
            >
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-base text-zinc-200 hover:bg-white/5"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="mt-2 p-1">
            <a
              href="Mohan_Manjhi_Resume.pdf"
              download="Mohan_Manjhi_Resume.pdf"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 font-semibold text-zinc-950"
            >
              <Download className="h-4 w-4" /> Download Resume
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
