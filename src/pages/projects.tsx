import { Layout } from "@/components/Layout";
import {
  ProjectCard,
  ProjectCardProps,
} from "@/components/projects/ProjectCard";
import {
  GameProps,
  StudioCard,
  StudioCardProps,
} from "@/components/projects/StudioCard";
import { type HeadProps, type PageProps } from "gatsby";
import { Seo } from "@/components/Seo";
import {
  absoluteUrl,
  assetUrl,
  personId,
  personRef,
  website,
  websiteId,
} from "@/lib/site";
import * as React from "react";
import brandoorLogo from "../images/projects/brandoor.svg";
import gsatelierLogo from "../images/projects/gsatelier.png";
import mnemiLogo from "../images/projects/mnemi.png";
import dtptechLogo from "../images/projects/dtp/dtptech-icon.png";
import remanenceScreen from "../images/projects/dtp/remanence.webp";
import shutteredHearthArt from "../images/projects/dtp/shuttered-hearth.webp";

const studioId = "https://dtptech.studio/#organization";

const studio: StudioCardProps = {
  name: "DTP Tech Studio",
  tagline: "Independent game & technology studio.",
  url: "https://dtptech.studio",
  logo: dtptechLogo,
  description: (
    <>
      <p>
        An independent studio in Greece that I founded, creating original
        games and digital experiences through creative direction,
        engineering and thoughtful design.
      </p>
      <p>
        My focus: technical and creative direction, game architecture,
        engineering, tooling and product vision.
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
        <h1 className="text-4xl sm:text-5xl">Projects</h1>
        <p className="text-muted-foreground mt-1">
          Things I build outside my day job: a game studio and a few products.
        </p>
      </section>
      <section id="studio" className="px-4 mt-6 max-w-2xl w-full scroll-mt-4">
        <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-3 font-normal">
          Studio
        </h2>
        <StudioCard {...studio} />
      </section>
      <section className="px-4 mt-8 max-w-2xl w-full">
        <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-3 font-normal">
          Side projects
        </h2>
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

const game = (g: GameProps, genre: string, platform?: string) => ({
  "@type": "VideoGame",
  name: g.name,
  description: g.description,
  genre,
  ...(platform ? { gamePlatform: platform } : {}),
  ...(g.url ? { url: g.url } : {}),
  image: assetUrl(g.image.src),
  creativeWorkStatus: g.status,
  author: { "@id": studioId },
  publisher: { "@id": studioId },
});

export const Head = ({ location }: HeadProps) => (
  <Seo
    title="Projects"
    description="Projects by Nikos Oikonomou: DTP Tech Studio's games (Shuttered Hearth, REMANENCE) and side projects Brandoor, Mnemi and GS Atelier."
    path={location.pathname}
    image="/og/projects.jpg"
    imageAlt="Projects by Nikos Oikonomou: DTP Tech Studio's games and side projects."
    jsonLd={[
      website,
      personRef,
      {
        "@type": "Organization",
        "@id": studioId,
        name: studio.name,
        alternateName: "DTP Tech",
        url: studio.url,
        logo: assetUrl(studio.logo),
        description: "Independent game and technology studio in Greece.",
        founder: { "@id": personId },
      },
      {
        "@type": "CollectionPage",
        "@id": absoluteUrl(location.pathname),
        url: absoluteUrl(location.pathname),
        name: "Projects by Nikos Oikonomou",
        isPartOf: { "@id": websiteId },
        author: { "@id": personId },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: [
            { "@id": studioId },
            game(studio.games[0], "Adventure"),
            game(studio.games[1], "Puzzle", "Mobile"),
            ...projects.map((p) => ({
              "@type": "WebSite",
              name: p.name,
              url: p.url,
              description: p.tagline,
              image: assetUrl(p.logo),
              creator: { "@id": personId },
            })),
          ].map((item, i) => ({ "@type": "ListItem", position: i + 1, item })),
        },
      },
    ]}
  />
);
