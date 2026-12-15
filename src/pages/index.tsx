import { EducationSection } from "@/components/about/EducationSection";
import { ExperienceSection } from "@/components/about/ExperienceSection";
import { HobbiesSection } from "@/components/about/HobbiesSection";
import { PersonalDetailsSection } from "@/components/about/PersonalDetailsSection";
import { Layout } from "@/components/Layout";
import { Seo } from "@/components/Seo";
import { person, personId, siteUrl, website, websiteId } from "@/lib/site";
import { type HeadProps, type PageProps } from "gatsby";
import * as React from "react";

const IndexPage: React.FC<PageProps> = ({ location }) => {
  return (
    <Layout activePath={location.pathname}>
      <PersonalDetailsSection />
      <ExperienceSection />
      <EducationSection />
      <HobbiesSection />
    </Layout>
  );
};

export default IndexPage;

export const Head = ({ location }: HeadProps) => (
  <Seo
    title="Nikos Oikonomou: VP of Engineering and software engineer"
    description="Nikos Oikonomou: VP of Engineering at Kariera Group and software engineer, founder of the DTP Tech game studio. Backend systems, distributed platforms and IoT."
    path={location.pathname}
    type="profile"
    image="/og/home.jpg"
    imageAlt="Nikos Oikonomou: VP of Engineering and software engineer, founder of DTP Tech, an independent game studio."
    jsonLd={[
      website,
      person,
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profile`,
        url: `${siteUrl}/`,
        name: "About Nikos Oikonomou",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
      },
    ]}
  />
);
