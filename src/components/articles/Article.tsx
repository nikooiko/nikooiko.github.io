import { Article as ArticleType } from "@/lib/types";
import { formatDate } from "date-fns";
import { GatsbyImage } from "gatsby-plugin-image";
import * as React from "react";
import Placeholder from "../../images/article-placeholder.svg";
import { badgeVariants } from "../ui/badge";

const ArticleCategories: React.FC<{ article: ArticleType }> = ({ article }) => {
  if (!article.categories.length) {
    return null;
  }
  return (
    <div className="flex gap-1 mt-2 flex-wrap">
      {article.categories.map((category) => (
        <p
          key={category.name}
          className={`${badgeVariants({
            variant: "outline",
          })} hover:bg-secondary hover:text-secondary-foreground shrink-0`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            window.open(category.link, "_blank", "noopener,noreferrer");
          }}
        >
          {category.name}
        </p>
      ))}
    </div>
  );
};

const ArticleCard: React.FC<{ article: ArticleType }> = ({ article }) => {
  return (
    <article
      className="group border-t border-border pt-4"
      id={article.id}
      data-external-content="medium"
    >
      <a
        href={article.link}
        className="block"
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="h-48 md:h-60 overflow-hidden">
          {article.image ? (
            <GatsbyImage
              image={article.image}
              alt="Article Image"
              objectFit="cover"
              className="h-full w-full object-cover transition-all group-hover:scale-105 aspect-600/400"
            />
          ) : (
            <img
              src={Placeholder}
              alt="Article image"
              width={600}
              height={400}
              className="h-full w-full object-cover transition-all group-hover:scale-105 aspect-600/400"
            />
          )}
        </div>
        <div className="pt-4 pb-2">
          <h2 className="font-serif text-2xl leading-tight transition-colors group-hover:text-muted-foreground">
            {article.title}
          </h2>
          <time className="mt-2 text-sm font-normal text-muted-foreground">
            {formatDate(article.publishedAt, "dd MMM. yyyy")}
          </time>
          <ArticleCategories article={article} />
          <div className="mt-2 line-clamp-3 text-muted-foreground">
            <p dangerouslySetInnerHTML={{ __html: article.shortHTML }} />
          </div>
        </div>
      </a>
    </article>
  );
};

export const Article: React.FC<{ article: ArticleType }> = ({ article }) => {
  return (
    <>
      <ArticleCard article={article} />
    </>
  );
};
