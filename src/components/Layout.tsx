import { cn } from "@/lib/utils";
import { Link } from "gatsby";
import { Github, Linkedin } from "@/components/icons/BrandIcons";
import * as React from "react";
import { useNow } from "@/lib/now";

import { BrandMark } from "./BrandMark";
import { ChangeTheme } from "./ChangeTheme";
import { ThemeProvider } from "./ThemeProvider";

export const Layout: React.FC<{
  children: React.ReactNode;
  activePath: string;
  /** Wider frame on large screens, for the two-column CV. */
  wide?: boolean;
}> = ({ children, activePath, wide }) => {
  const now = useNow();
  const links = [
    { href: "/", label: "Home" },
    { href: "/cv/", label: "CV" },
    { href: "/projects/", label: "Projects" },
    { href: "/articles/", label: "Articles" },
  ];
  return (
    <main className="flex flex-col justify-center items-center w-full h-full bg-background">
      <ThemeProvider defaultTheme="light">
        <div className="w-full min-h-screen flex flex-col items-center">
          <header className={cn("print:hidden w-full max-w-2xl px-4 py-2 sm:pt-4 flex items-center gap-x-3 sm:gap-x-6 border-b border-border", wide && "lg:max-w-5xl")}>
            <Link
              to="/"
              aria-label="Nikos Oikonomou, home"
              className="mr-auto -ml-2 flex h-11 w-11 shrink-0 items-center justify-center text-foreground"
            >
              <BrandMark className="h-6 w-6 sm:h-7 sm:w-7" />
            </Link>
            <nav
              aria-label="Main"
              className="flex items-center gap-4 sm:gap-5"
            >
              {links.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  aria-current={activePath === link.href ? "page" : undefined}
                  className={cn(
                    "relative py-3 font-mono text-xs uppercase tracking-wide sm:tracking-wider transition-colors",
                    link.href === "/" && "hidden sm:block",
                    "after:absolute after:inset-x-0 after:bottom-2 after:h-px after:bg-current after:origin-right after:scale-x-0 after:transition-transform after:duration-300 after:ease-[cubic-bezier(.2,.7,.2,1)] hover:after:origin-left hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 motion-reduce:after:transition-none",
                    activePath === link.href
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="-mr-2 shrink-0">
              <ChangeTheme />
            </div>
          </header>
          <div className="flex-1 w-full flex flex-col items-center">
            {children}
          </div>
          <footer className={cn("print:hidden w-full max-w-2xl px-4 py-6 mt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-3 font-mono text-xs text-muted-foreground", wide && "lg:max-w-5xl")}>
            <span>
              © <span>{now.getFullYear()}</span>{" "}
              Nikos Oikonomou ·{" "}
              <Link
                to="/privacy/"
                className="hover:text-foreground transition-colors"
              >
                Privacy
              </Link>
            </span>
            <div className="flex gap-4 items-center">
              <a
                href="https://github.com/nikooiko"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hover:text-foreground transition-colors"
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/nikos-oikonomou/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-foreground transition-colors"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://nikooiko.medium.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Medium"
                className="hover:text-foreground transition-colors"
              >
                <svg
                  viewBox="0 0 1043.63 592.71"
                  className="w-[18px] h-[18px]"
                  aria-label="medium.com icon"
                  fill="currentColor"
                >
                  <g data-name="Layer 2">
                    <g data-name="Layer 1">
                      <path d="M588.67 296.36c0 163.67-131.78 296.35-294.33 296.35S0 460 0 296.36 131.78 0 294.34 0s294.33 132.69 294.33 296.36M911.56 296.36c0 154.06-65.89 279-147.17 279s-147.17-124.94-147.17-279 65.88-279 147.16-279 147.17 124.9 147.17 279M1043.63 296.36c0 138-23.17 249.94-51.76 249.94s-51.75-111.91-51.75-249.94 23.17-249.94 51.75-249.94 51.76 111.9 51.76 249.94" />
                    </g>
                  </g>
                </svg>
              </a>
            </div>
          </footer>
        </div>
      </ThemeProvider>
    </main>
  );
};
