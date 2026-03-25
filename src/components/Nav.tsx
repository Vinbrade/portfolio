import { useState, useEffect } from "react";

interface Page {
  label: string;
  href: string;
}

interface NavProps {
  pages: Page[];
  currentPath: string;
}

export default function Nav({ pages, currentPath }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between bg-[rgba(10,10,11,0.85)] backdrop-blur-[20px] border-b transition-[border-color,padding] duration-300 max-[900px]:px-6 ${
          scrolled
            ? "border-border px-12 py-[14px] max-[900px]:py-3"
            : "border-transparent px-12 py-5 max-[900px]:py-4"
        }`}
      >
        <a
          href="/"
          className="font-display text-2xl text-text tracking-[-0.02em] no-underline"
        >
          S<span className="text-accent">.</span>Alfred
        </a>

        <div className="flex gap-2 max-[900px]:hidden">
          {pages.map((p) => (
            <a
              key={p.href}
              href={p.href}
              className={`px-4 py-2 rounded-lg text-sm tracking-[0.01em] no-underline inline-block transition-all duration-200 ${
                currentPath === p.href
                  ? "text-accent bg-[var(--accent-dim)]"
                  : "text-muted hover:text-text hover:bg-surface"
              }`}
            >
              {p.label}
            </a>
          ))}
        </div>

        <a
          href="/Resume_Sandeep_Alfred.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-[10px] text-sm font-medium text-bg bg-accent no-underline transition-all duration-[250ms] tracking-[0.01em] hover:-translate-y-px hover:shadow-[0_4px_20px_var(--accent-glow)] max-[900px]:hidden"
        >
          Resume
        </a>

        <button
          className="hidden max-[900px]:flex flex-col gap-[5px] bg-transparent border-none cursor-pointer p-2"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <span className="block w-[22px] h-0.5 bg-text rounded-sm transition-all duration-300" />
          <span className="block w-[22px] h-0.5 bg-text rounded-sm transition-all duration-300" />
          <span className="block w-[22px] h-0.5 bg-text rounded-sm transition-all duration-300" />
        </button>
      </nav>

      <div
        style={{ display: mobileOpen ? "flex" : "none" }}
        className="fixed inset-0 bg-[rgba(10,10,11,0.97)] z-[200] flex-col items-center justify-center gap-3"
      >
        <button
          className="absolute top-6 right-6 bg-transparent border-none text-text text-[28px] cursor-pointer leading-none"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        >
          ✕
        </button>
        {pages.map((p) => (
          <a
            key={p.href}
            href={p.href}
            className={`text-[28px] font-display no-underline block px-6 py-3 transition-colors duration-200 ${
              currentPath === p.href ? "text-accent" : "text-muted hover:text-accent"
            }`}
            onClick={() => setMobileOpen(false)}
          >
            {p.label}
          </a>
        ))}
      </div>
    </>
  );
}
