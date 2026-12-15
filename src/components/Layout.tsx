import { cn } from "@/lib/utils";
import { Link } from "gatsby";
import { Github, Linkedin } from "@/components/icons/BrandIcons";
import * as React from "react";

import { ChangeTheme } from "./ChangeTheme";
import { ThemeProvider } from "./ThemeProvider";

export const Layout: React.FC<{
  children: React.ReactNode;
  activePath: string;
}> = ({ children, activePath }) => {
  const links = [
    { href: "/", label: "About" },
    { href: "/articles/", label: "Articles" },
    { href: "/projects/", label: "Projects" },
  ];
  return (
    <main className="flex flex-col justify-center items-center w-full h-full bg-background">
      <ThemeProvider defaultTheme="light">
        <div className="w-full min-h-screen flex flex-col items-center">
          <header className="w-full max-w-2xl px-4 pt-5 pb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border">
            <Link
              to="/"
              className="font-serif text-xl leading-none tracking-tight"
            >
              Nikos <em className="text-muted-foreground">Oikonomou</em>
            </Link>
            <nav aria-label="Main" className="flex items-center gap-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  aria-current={activePath === link.href ? "page" : undefined}
                  className={cn(
                    "font-mono text-xs uppercase tracking-wider py-2 underline-offset-[6px] decoration-1",
                    activePath === link.href
                      ? "text-foreground underline"
                      : "text-muted-foreground transition-colors hover:text-foreground hover:underline",
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <ChangeTheme />
            </nav>
          </header>
          <div className="flex-1 w-full flex flex-col items-center">
            {children}
          </div>
          <footer className="w-full max-w-2xl px-4 py-6 mt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-3 font-mono text-xs text-muted-foreground">
            <span>
              © <span suppressHydrationWarning>{new Date().getFullYear()}</span>{" "}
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
