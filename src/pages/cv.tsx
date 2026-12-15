import { EducationSection } from "@/components/about/EducationSection";
import { ExperienceSection } from "@/components/about/ExperienceSection";
import { Layout } from "@/components/Layout";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { absoluteUrl, personRef, website, websiteId } from "@/lib/site";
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
          Software engineer with 10+ years in backend systems and distributed
          platforms, now leading engineering at Kariera Group.
        </p>
        <Button asChild variant="cta" size={null} className="self-start">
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
    description="CV of Nikos Oikonomou: VP of Engineering at Kariera Group, earlier roles in backend and IoT engineering, and education at the University of Thessaly."
    path={location.pathname}
    jsonLd={[
      website,
      personRef,
      {
        "@type": "WebPage",
        "@id": absoluteUrl(location.pathname),
        url: absoluteUrl(location.pathname),
        name: "CV of Nikos Oikonomou",
        isPartOf: { "@id": websiteId },
        about: { "@id": personRef["@id"] },
      },
    ]}
  />
);
