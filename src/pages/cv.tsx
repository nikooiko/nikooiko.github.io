import { EducationSection } from "@/components/about/EducationSection";
import { ExperienceSection } from "@/components/about/ExperienceSection";
import { Layout } from "@/components/Layout";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { absoluteUrl, person, personId, website, websiteId } from "@/lib/site";
import { type HeadProps, type PageProps } from "gatsby";
import { Download } from "lucide-react";
import * as React from "react";

// The CV: work experience and education, kept in sync with the PDF (docs/cv-sync.md).
const CvPage: React.FC<PageProps> = ({ location }) => {
  return (
    <Layout activePath={location.pathname}>
      <header className="px-4 pt-8 max-w-2xl w-full flex flex-col gap-3">
        <h1 className="text-4xl sm:text-5xl">CV</h1>
        <p className="text-muted-foreground">
          Software engineer working on backend systems and distributed
          platforms, now VP of Engineering at Kariera Group.
        </p>
        <Button asChild variant="cta" size={null} className="self-start print:hidden">
          <a href="/CV.pdf" download>
            <Download className="w-4 h-4" />
            Download as PDF
          </a>
        </Button>
      </header>
      <ExperienceSection />
      <EducationSection />
    </Layout>
  );
};

export default CvPage;

export const Head = ({ location }: HeadProps) => (
  <Seo
    title="CV"
    description="CV of Nikos Oikonomou: VP of Engineering at Kariera Group, earlier engineering roles at Centaur Analytics (AgTech IoT), and education at the University of Thessaly."
    path={location.pathname}
    jsonLd={[
      website,
      // The full Person (education, skills) lives here, next to the timeline that shows it.
      person,
      {
        "@type": "ProfilePage",
        "@id": absoluteUrl(location.pathname),
        url: absoluteUrl(location.pathname),
        name: "CV of Nikos Oikonomou",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
      },
    ]}
  />
);
