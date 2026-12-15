import { ArticleList } from "@/components/articles/ArticleList";
import { Layout } from "@/components/Layout";
import { Article } from "@/lib/types";
import { graphql, type HeadProps, type PageProps } from "gatsby";
import { getImage } from "gatsby-plugin-image";
import { Seo } from "@/components/Seo";
import { absoluteUrl, cleanUrl, personId, personRef, website, websiteId } from "@/lib/site";
import * as React from "react";

const ArticlesPage: React.FC<
  PageProps<{ allArticlesJson: { nodes: Article[] } }>
> = ({ location, data }) => {
  const articles = data.allArticlesJson.nodes.map((article) => {
    const image = getImage(article.remoteImage ?? null);
    return {
      ...article,
      image: image,
    };
  });
  const articleCategories = articles.reduce((acc, article) => {
    article.categories.forEach((category) => {
      if (!acc.includes(category.name)) {
        acc.push(category.name);
      }
    });
    return acc;
  }, [] as string[]);
  const nestjsCompleteGuide = articles.find((article: Article) =>
    article.title.includes("NestJS - A Complete Guide")
  );
  return (
    <Layout activePath={location.pathname}>
      <h1 className="sr-only">Articles by Nikos Oikonomou</h1>
      <ArticleList
        articles={articles}
        featuredArticle={nestjsCompleteGuide}
        categories={articleCategories}
      />
    </Layout>
  );
};

export default ArticlesPage;

export const Head = ({
  location,
  data,
}: HeadProps<{ allArticlesJson: { nodes: Article[] } }>) => (
  <Seo
    title="Articles"
    description="Articles by Nikos Oikonomou on backend engineering with Node.js and NestJS: security, Elasticsearch, Redis, logging and monitoring."
    path={location.pathname}
    image="/og/articles.jpg"
    imageAlt="Articles by Nikos Oikonomou: backend engineering with Node.js and NestJS."
    jsonLd={[
      website,
      personRef,
      {
        "@type": "CollectionPage",
        "@id": absoluteUrl(location.pathname),
        url: absoluteUrl(location.pathname),
        name: "Articles by Nikos Oikonomou",
        isPartOf: { "@id": websiteId },
        author: { "@id": personId },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: [...data.allArticlesJson.nodes]
            .sort((a, b) => b.publishedAt - a.publishedAt)
            .map((article, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "BlogPosting",
                headline: article.title,
                url: cleanUrl(article.link),
                datePublished: new Date(article.publishedAt).toISOString(),
                image: article.imageURL || undefined,
                keywords: article.categories.map((c) => c.name).join(", "),
                author: { "@id": personId },
              },
            })),
        },
      },
    ]}
  />
);

// GraphQL query to fetch data and remote images
export const query = graphql`
  query {
    allArticlesJson {
      nodes {
        id
        title
        description
        shortHTML
        link
        publishedAt
        categories {
          name
          link
        }
        imageURL
        remoteImage {
          childImageSharp {
            gatsbyImageData(width: 600, placeholder: BLURRED)
          }
        }
      }
    }
  }
`;
