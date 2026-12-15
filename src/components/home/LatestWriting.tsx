import { Link } from "gatsby";
import { formatDate } from "date-fns";
import { ArrowRight } from "lucide-react";
import * as React from "react";

export type LatestArticle = { id: string; title: string; link: string; publishedAt: number };

// The three most recent articles as plain rows; the full list lives on /articles/.
export const LatestWriting: React.FC<{ articles: LatestArticle[] }> = ({
  articles,
}) => (
  <section className="px-4 mt-10 sm:mt-14 max-w-2xl w-full">
    <h2 className="text-3xl sm:text-4xl mb-4">Latest articles</h2>
    <ul data-external-content="medium">
      {articles.map((a) => (
        <li key={a.id} className="border-t border-border">
          <a
            href={a.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-6"
          >
            <time className="font-mono text-xs uppercase tracking-wider text-muted-foreground pt-1.5">
              {formatDate(a.publishedAt, "dd MMM yyyy")}
            </time>
            <span className="font-serif text-xl leading-snug transition-colors group-hover:text-muted-foreground">
              {a.title}
            </span>
          </a>
        </li>
      ))}
    </ul>
    <Link
      to="/articles/"
      className="mt-2 inline-flex items-center gap-2 border-b border-current py-1 text-[0.9375rem] transition-[gap] duration-300 hover:gap-3 motion-reduce:transition-none"
    >
      All articles
      <ArrowRight className="h-4 w-4" />
    </Link>
  </section>
);
