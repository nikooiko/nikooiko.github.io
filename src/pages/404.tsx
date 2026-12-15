import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { HeadFC, Link, PageProps } from "gatsby";
import * as React from "react";

const NotFoundPage: React.FC<PageProps> = ({ location }) => {
  return (
    <Layout activePath={location.pathname}>
      <section className="px-4 py-24 max-w-2xl w-full flex flex-col items-center text-center gap-3">
        <p className="text-6xl font-bold text-stone-300 dark:text-stone-700">
          404
        </p>
        <h1 className="text-2xl font-bold">Page not found</h1>
        <p className="text-muted-foreground">
          Sorry, I couldn't find what you were looking for.
        </p>
        <Button asChild className="mt-2">
          <Link to="/">Back to About</Link>
        </Button>
      </section>
    </Layout>
  );
};

export default NotFoundPage;

export const Head: HeadFC = () => (
  <>
    <html lang="en" />
    <title>Not found | Nikos Oikonomou</title>
    <meta name="robots" content="noindex" />
  </>
);
