import { EducationSection } from "@/components/about/EducationSection";
import { ExperienceSection } from "@/components/about/ExperienceSection";
import { Layout } from "@/components/Layout";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { absoluteUrl, person, personId, website, websiteId } from "@/lib/site";
import { type HeadProps, type PageProps } from "gatsby";
import { Download } from "lucide-react";
import { Summary } from "@/components/Summary";
import {
  contacts,
  expertise,
  headline,
  interests,
  languages,
  location,
  technologies,
} from "@/data/cv";
import * as React from "react";

// The CV, and the only one: this page is what "Download as PDF" prints (tools/make-cv-pdf.mjs
// runs after the build). Experience and education come from the same components as before.
const CvSection: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => (
  <section className="px-4 mt-10 sm:mt-14 max-w-2xl w-full">
    <h2 className="text-3xl sm:text-4xl py-2">{title}</h2>
    {children}
  </section>
);

const CvPage: React.FC<PageProps> = ({ location: { pathname } }) => {
  return (
    <Layout activePath={pathname}>
      <header className="px-4 pt-8 max-w-2xl w-full flex flex-col gap-3">
        <h1 className="text-4xl sm:text-5xl">Nikos Oikonomou</h1>
        <p className="font-medium">{headline}</p>
        <p className="text-sm text-muted-foreground flex flex-wrap gap-x-3 gap-y-1">
          <span>{location}</span>
          {contacts.map((c) => (
            <a key={c.href} href={c.href} className="underline hover:text-foreground">
              {c.label}
            </a>
          ))}
        </p>
        <Button asChild variant="cta" size={null} className="self-start print:hidden">
          <a href="/CV.pdf" download="Nikos-Oikonomou-CV.pdf">
            <Download className="w-4 h-4" />
            Download as PDF
          </a>
        </Button>
      </header>
      <CvSection title="Summary">
        <Summary />
      </CvSection>
      <CvSection title="Areas of Expertise">
        <ul className="list-disc ps-5 flex flex-col gap-1">
          {expertise.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      </CvSection>
      <ExperienceSection />
      <EducationSection />
      <CvSection title="Technologies">
        <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-[12rem_1fr]">
          {technologies.map((t) => (
            <React.Fragment key={t.group}>
              <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground pt-1">
                {t.group}
              </dt>
              <dd>{t.items}</dd>
            </React.Fragment>
          ))}
        </dl>
      </CvSection>
      <CvSection title="Languages and Interests">
        <p>
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Languages
          </span>{" "}
          {languages}
        </p>
        <p className="mt-1">
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Interests
          </span>{" "}
          {interests}
        </p>
      </CvSection>
    </Layout>
  );
};

export default CvPage;

export const Head = ({ location }: HeadProps) => (
  <Seo
    title="CV"
    description="CV of Nikos Oikonomou, software engineer and engineering leader: VP of Engineering at Kariera Group, earlier at Centaur Analytics. Also as PDF."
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
