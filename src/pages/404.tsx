import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { HeadFC, Link, PageProps } from "gatsby";
import { Seo } from "@/components/Seo";
import * as React from "react";

const NotFoundPage: React.FC<PageProps> = ({ location }) => {
  return (
    <Layout activePath={location.pathname}>
      <section className="px-4 py-24 max-w-2xl w-full flex flex-col items-center text-center gap-3">
        <p className="font-serif text-8xl text-muted-foreground">404</p>
        <h1 className="text-4xl sm:text-5xl">Page not found</h1>
        <p className="text-muted-foreground">
          Sorry, I couldn't find what you were looking for.
        </p>
        <Button asChild variant="cta" size={null} className="mt-2 self-start">
          <Link to="/">Back to About</Link>
        </Button>
      </section>
    </Layout>
  );
};

export default NotFoundPage;

export const Head: HeadFC = ({ location }) => (
  <Seo
    title="Page not found"
    description="This page does not exist on nikooiko.com. Go back to the About page of Nikos Oikonomou."
    path={location.pathname}
    noindex
  />
);
