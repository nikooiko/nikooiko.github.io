import { Layout } from "@/components/Layout";
import {
  ProjectCard,
  ProjectCardProps,
} from "@/components/projects/ProjectCard";
import {
  StudioCard,
  StudioCardProps,
} from "@/components/projects/StudioCard";
import { type PageProps } from "gatsby";
import * as React from "react";
import brandoorLogo from "../images/projects/brandoor.svg";
import gsatelierLogo from "../images/projects/gsatelier.png";
import mnemiLogo from "../images/projects/mnemi.png";
import dtptechLogo from "../images/projects/dtp/dtptech-icon.png";
import remanenceScreen from "../images/projects/dtp/remanence.webp";
import shutteredHearthArt from "../images/projects/dtp/shuttered-hearth.webp";

const studio: StudioCardProps = {
  name: "DTP Tech",
  tagline: "Independent game & technology studio.",
  url: "https://dtptech.studio",
  logo: dtptechLogo,
  description: (
    <>
      <p>
        My independent studio, based in Greece, creating original games and
        digital experiences through creative direction, engineering and
        thoughtful design.
      </p>
      <p>
        I lead technical and creative direction: game architecture, engineering,
        tooling and product vision.
      </p>
    </>
  ),
  games: [
    {
      name: "Shuttered Hearth",
      kicker: "Wordless 2D adventure",
      tagline:
        "A fragile world folds upon itself, not to change what was, but to remember it differently.",
      description:
        "A short, wordless adventure set in a child's handmade paper world. Through folding, tearing and mending, players experience a poetic story about memory, displacement, loss and the meaning of home.",
      status: "In development",
      url: "https://shutteredhearth.com",
      image: {
        src: shutteredHearthArt,
        variant: "wide",
        caption: "Concept art",
        alt: "Concept art for Shuttered Hearth: a boy in a red paper scarf beside a white paper rabbit beneath a glowing lantern, looking across torn-paper hills toward a village at dusk.",
      },
    },
    {
      name: "REMANENCE",
      kicker: "Minimalist mobile puzzle",
      tagline: "Every move leaves something behind.",
      description:
        "A puzzle game built around light that stays. Every ray you cast remains on the board, becoming a wall, a trigger or a constraint for the rays that follow.",
      status: "In development",
      image: {
        src: remanenceScreen,
        variant: "phone",
        alt: "REMANENCE in-game screen: a puzzle board where glowing cyan rays run between emitters, deflectors and portals.",
      },
    },
  ],
};

const projects: ProjectCardProps[] = [
  {
    name: "Brandoor",
    tagline: "Remote jobs at companies that matter.",
    url: "https://brandoor.io",
    description:
      "A curated collection of remote opportunities at recognizable, respected companies that strengthen your career credibility. No ads, no paid placements, just honest job discovery.",
    highlights: [
      "Curated, vetted companies for reputation and remote culture",
      "Independent & ad-free platform",
    ],
    logo: brandoorLogo,
  },
  {
    name: "GS Atelier",
    tagline: "Handcrafted art, made with time and attention.",
    url: "https://gsatelier.gr",
    description:
      "An artisan portfolio and shop for Gianna Sovanterli, a Greek maker who crafts jewelry, home decor, and paintings by hand. Each piece is one-of-a-kind, using cotton, wood, and natural materials.",
    highlights: [
      "Original jewelry, home decor, paintings, and custom commissions",
      "Built for a solo artisan to showcase and sell handmade work",
    ],
    logo: gsatelierLogo,
  },
  {
    name: "Mnemi",
    tagline: "Your private AI memory companion.",
    url: "https://mnemi.app",
    description:
      "Capture moments, revisit memories, find meaning. Write or speak to capture memories, get AI-powered insights, and chat with your past self to discover patterns.",
    highlights: [
      "Voice and text memory capture with instant transcription",
      "AI-powered summaries, keywords, and action items",
      "Private by design with secure authentication",
    ],
    logo: mnemiLogo,
  },
];

const ProjectsPage: React.FC<PageProps> = ({ location }) => {
  return (
    <Layout activePath={location.pathname}>
      <section className="px-4 mt-6 max-w-2xl w-full">
        <h1 className="text-2xl font-bold">Projects</h1>
        <p className="text-muted-foreground mt-1">
          Things I build outside my day job: a game studio and a few products.
        </p>
      </section>
      <section className="px-4 mt-6 max-w-2xl w-full">
        <h2 className="text-lg font-semibold mb-3">Studio</h2>
        <StudioCard {...studio} />
      </section>
      <section className="px-4 mt-8 max-w-2xl w-full">
        <h2 className="text-lg font-semibold mb-3">Side projects</h2>
        <div className="flex flex-col gap-4">
          {projects.map((project) => (
            <ProjectCard key={project.name} {...project} />
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default ProjectsPage;

export const Head = () => (
  <>
    <html lang="en" />
    <title>Projects by Nikos Oikonomou</title>
    <meta
      name="description"
      content="Projects by Nikos Oikonomou: DTP Tech, an independent game studio working on Shuttered Hearth and REMANENCE, plus side projects including Brandoor (curated remote job board), Mnemi (AI memory companion), and GS Atelier (handcrafted art shop)."
    />
  </>
);
