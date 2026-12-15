import { EducationSection } from "@/components/about/EducationSection";
import { ExperienceSection } from "@/components/about/ExperienceSection";
import { HobbiesSection } from "@/components/about/HobbiesSection";
import { PersonalDetailsSection } from "@/components/about/PersonalDetailsSection";
import { Layout } from "@/components/Layout";
import { type PageProps } from "gatsby";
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

export const Head = () => (
  <>
    <html lang="en" />
    <title>About Nikos Oikonomou</title>
    <meta
      name="description"
      content="Nikos Oikonomou: VP of Engineering at Kariera Group and game developer at DTP Tech. Backend systems, distributed platforms, IoT and engineering leadership."
    />
  </>
);
