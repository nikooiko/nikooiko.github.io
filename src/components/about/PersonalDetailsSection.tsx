import { Link } from "gatsby";
import { Button } from "@/components/ui/button";
import { Github, Linkedin } from "@/components/icons/BrandIcons";
import { Download } from "lucide-react";
import { careerStart, yearsOfExperience } from "@/lib/career";
import * as React from "react";
import Me from "../../images/nikos.webp";

export const PersonalDetailsSection: React.FC = () => {
  return (
    <section className="p-4 flex flex-col sm:flex-row justify-start sm:justify-center items-center gap-4 sm:gap-8 max-w-2xl">
      <div className="flex flex-col justify-center w-fit h-fit shrink-0">
        <img
          src={Me}
          alt="Paper illustration of Nikos Oikonomou"
          width={144}
          height={144}
          className="h-36 w-36 shrink-0 rounded-full object-cover"
        />
        <div className="flex flex-row justify-around mt-4">
          <a
            href="https://github.com/nikooiko"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Navigate to github page"
          >
            <Github size="32" aria-label="github icon" />
          </a>
          <a
            href="https://nikooiko.medium.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Navigate to medium.com page"
            className="w-8 h-8 dark:text-foreground"
          >
            <svg
              viewBox="0 0 1043.63 592.71"
              className="w-8 h-8"
              aria-label="medium.com icon"
              fill="none"
            >
              <g data-name="Layer 2">
                <g data-name="Layer 1">
                  <path
                    fill="currentColor"
                    d="M588.67 296.36c0 163.67-131.78 296.35-294.33 296.35S0 460 0 296.36 131.78 0 294.34 0s294.33 132.69 294.33 296.36M911.56 296.36c0 154.06-65.89 279-147.17 279s-147.17-124.94-147.17-279 65.88-279 147.16-279 147.17 124.9 147.17 279M1043.63 296.36c0 138-23.17 249.94-51.76 249.94s-51.75-111.91-51.75-249.94 23.17-249.94 51.75-249.94 51.76 111.9 51.76 249.94"
                  ></path>
                </g>
              </g>
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/in/nikos-oikonomou/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Navigate to linkedin page"
          >
            <Linkedin size="32" aria-label="linkedin icon" />
          </a>
        </div>
      </div>
      <div className="flex flex-col gap-2 h-fit">
        <h1 className="font-serif text-4xl sm:text-5xl leading-[1.05] tracking-tight mb-2">
          <span className="block font-mono text-xs uppercase tracking-wider text-muted-foreground mb-3">
            Hi, I'm
          </span>
          Nikos <em className="text-muted-foreground">Oikonomou</em>
        </h1>
        <p>
          <b>VP of Engineering</b> at Kariera Group and a software engineer with{" "}
          {/* Computed from the experience dates; check.mjs verifies it. */}
          <span
            data-career-start={careerStart.toISOString().slice(0, 10)}
            suppressHydrationWarning
          >
            {`${yearsOfExperience()}+ years`}
          </span>{" "}
          building scalable <b>backend systems</b> and{" "}
          <b>distributed platforms</b>. At Kariera Group I focus on technical
          strategy and team excellence, and I'm passionate about <b>IoT</b> and{" "}
          <b>cloud infrastructure</b>. I founded{" "}
          <Link to="/projects/#studio" className="underline hover:text-primary">
            DTP Tech
          </Link>
          , an independent game studio.
        </p>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 mt-2">
          <Button asChild>
            <a
              href="https://www.linkedin.com/in/nikos-oikonomou/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="w-4 h-4 mr-2" />
              Connect on LinkedIn
            </a>
          </Button>
          <Button asChild variant="cta" size={null}>
            <a href="/CV.pdf" download>
              <Download className="w-4 h-4" />
              Download CV
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
