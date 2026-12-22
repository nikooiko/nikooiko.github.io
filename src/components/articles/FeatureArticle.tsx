import { Article } from "@/lib/types";
import { GatsbyImage, StaticImage } from "gatsby-plugin-image";
import { ArrowUpRight } from "lucide-react";
import * as React from "react";
import { Button } from "../ui/button";

export const FeaturedArticle: React.FC<{ article: Article }> = ({
  article,
}) => {
  // TODO: maybe add image placeholder?
  return (
    <section className="sm:mb-4 container lg:max-w-5xl px-4 hidden md:block">
      <article
        data-external-content="medium"
        className="my-4 sm:my-6 sm:mx-8 lg:mx-0 grid grid-cols-1 lg:grid-cols-2 gap-2 sm:gap-8 items-center"
      >
        <div>
          <h2 className="text-3xl sm:text-5xl leading-tight mb-2 sm:mb-4">
            {article.title}
          </h2>
          <p
            className="text-xl text-muted-foreground mb-4"
            dangerouslySetInnerHTML={{ __html: article.shortHTML }}
          />
          <Button variant="cta" size={null} asChild>
            <a href={article.link} target="_blank" rel="noopener noreferrer">
              Read full article
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </Button>
        </div>
        {article.image ? (
          <GatsbyImage
            image={article.image}
            alt="Featured Article Image"
            objectFit="cover"
            className="w-full h-full order-first sm:order-last aspect-600/400"
          />
        ) : (
          <StaticImage
            src="../../images/article-placeholder.svg"
            alt={"Featured Article Image"}
            objectFit="cover"
            className="w-full h-full order-first sm:order-last"
            style={{ aspectRatio: "600/400", objectFit: "cover" }}
          />
        )}
      </article>
    </section>
  );
};
