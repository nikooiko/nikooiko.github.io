import { EducationSection } from "@/components/about/EducationSection";
import { ExperienceSection } from "@/components/about/ExperienceSection";
import { Layout } from "@/components/Layout";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { absoluteUrl, person, personId, website, websiteId } from "@/lib/site";
import { type HeadProps, type PageProps } from "gatsby";
import { Download } from "lucide-react";
import { Summary } from "@/components/Summary";
import { cn } from "@/lib/utils";
import {
  contacts,
  expertise,
  headline,
  interests,
  languages,
  location,
  projects,
  technologies,
} from "@/data/cv";
import * as React from "react";

// The CV, and the only one: this page is what "Download as PDF" prints (tools/make-cv-pdf.mjs
// runs after the build). Experience and education come from the same components as before.
// Wide screens and print (the wide: variant): two columns (main: summary, experience; side: expertise,
// projects, technologies, education, languages). Narrow screens: one column, in the order set by the order-* classes.
const CvSection: React.FC<{
  title: string;
  side?: boolean;
  className?: string;
  children: React.ReactNode;
}> = ({ title, side, className, children }) => (
  <section
    className={cn(
      "px-4 mt-10 sm:mt-14 max-w-2xl w-full",
      side && "wide:mt-8 wide:first:mt-0 wide:px-0",
      className,
    )}
  >
    <h2 className={cn("text-3xl sm:text-4xl py-2", side && "wide:text-2xl")}>
      {title}
    </h2>
    {children}
  </section>
);

const CvPage: React.FC<PageProps> = ({ location: { pathname } }) => {
  return (
    <Layout activePath={pathname} wide>
      <header className="px-4 pt-8 print:pt-0 w-full max-w-2xl lg:max-w-5xl print:max-w-none flex flex-col gap-3">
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
      <div
        className="w-full max-w-2xl lg:max-w-5xl print:max-w-none flex flex-col items-center wide:grid wide:items-stretch lg:grid-cols-[minmax(0,1fr)_17rem] print:grid-cols-[minmax(0,1fr)_14rem] lg:gap-x-10 print:gap-x-4"
      >
        <div className="contents wide:block">
          <CvSection title="Summary" className="order-1">
            <Summary />
          </CvSection>
          <div className="order-3 w-full flex flex-col items-center wide:block">
            <ExperienceSection />
          </div>
        </div>
        <aside className="contents wide:block wide:border-s border-border lg:ps-8 print:ps-4 lg:mt-14">
          <CvSection title="Areas of Expertise" side className="order-2">
            <ul className="list-disc ps-5 flex flex-col gap-1 wide:text-sm">
              {expertise.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </CvSection>
          <CvSection title="Projects" side className="order-5">
            <ul className="flex flex-col gap-3 wide:text-sm">
              {projects.map((p) => (
                <li key={p.name}>
                  <a href={p.href} className="font-medium underline hover:text-primary">
                    {p.name}
                  </a>
                  {p.role && <span className="text-muted-foreground">, {p.role}</span>}
                  <span className="block text-muted-foreground">{p.what}</span>
                  <span className="hidden print:block font-mono text-xs">{p.label}</span>
                </li>
              ))}
            </ul>
          </CvSection>
          <CvSection title="Technologies" side className="order-6">
            <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-[12rem_1fr] wide:block wide:text-sm">
              {technologies.map((t) => (
                <React.Fragment key={t.group}>
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground pt-1 wide:pt-2">
                    {t.group}
                  </dt>
                  <dd>{t.items}</dd>
                </React.Fragment>
              ))}
            </dl>
          </CvSection>
          {/* In the side column the timeline line and logo go, to give the text the width. */}
          <div className="order-4 w-full flex flex-col items-center wide:block wide:mt-8 wide:text-sm wide:[&_section]:mt-0 wide:[&_section]:px-0 wide:[&_h2]:text-2xl wide:[&_h3]:text-lg wide:[&_ol]:m-0 wide:[&_ol]:border-0 wide:[&_li]:m-0 wide:[&_li>span]:hidden wide:[&_li>div]:text-sm">
            <EducationSection />
          </div>
          <CvSection title="Languages and Interests" side className="order-7 wide:text-sm">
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
        </aside>
      </div>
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
