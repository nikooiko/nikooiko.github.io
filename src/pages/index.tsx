import { HobbiesSection } from "@/components/about/HobbiesSection";
import { PersonalDetailsSection } from "@/components/about/PersonalDetailsSection";
import { LatestWriting, type LatestArticle } from "@/components/home/LatestWriting";
import { NowSection } from "@/components/home/NowSection";
import { Layout } from "@/components/Layout";
import { Seo } from "@/components/Seo";
import { personSummary, personId, siteUrl, website, websiteId } from "@/lib/site";
import { graphql, type HeadProps, type PageProps } from "gatsby";
import * as React from "react";

type Data = { allArticlesJson: { nodes: LatestArticle[] } };

const IndexPage: React.FC<PageProps<Data>> = ({ location, data }) => {
  return (
    <Layout activePath={location.pathname}>
      <PersonalDetailsSection />
      <NowSection />
      <LatestWriting articles={data.allArticlesJson.nodes} />
      <HobbiesSection />
    </Layout>
  );
};

export const query = graphql`
  query {
    allArticlesJson(sort: { publishedAt: DESC }, limit: 3) {
      nodes {
        id
        title
        link
        publishedAt
      }
    }
  }
`;

export default IndexPage;

export const Head = ({ location }: HeadProps) => (
  <Seo
    title="Nikos Oikonomou: VP of Engineering and software engineer"
    description="Nikos Oikonomou: VP of Engineering at Kariera Group and software engineer in backend, distributed platforms and IoT. Founder of DTP Tech Studio, making independent games."
    path={location.pathname}
    type="profile"
    image="/og/home.jpg"
    imageAlt="Nikos Oikonomou: VP of Engineering and software engineer, founder of DTP Tech Studio, which makes independent games."
    jsonLd={[
      website,
      personSummary,
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profile`,
        url: `${siteUrl}/`,
        name: "Nikos Oikonomou",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
      },
    ]}
  />
);
