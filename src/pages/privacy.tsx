import { Layout } from "@/components/Layout";
import { Seo } from "@/components/Seo";
import { social } from "@/lib/site";
import { type HeadProps, type PageProps } from "gatsby";
import * as React from "react";

const updated = "15 December 2026";

const PrivacyPage: React.FC<PageProps> = ({ location }) => {
  return (
    <Layout activePath={location.pathname}>
      <article className="px-4 py-8 max-w-2xl w-full flex flex-col gap-4 leading-relaxed">
        <h1 className="text-2xl font-bold">Privacy</h1>
        <p className="text-muted-foreground text-sm">Last updated {updated}</p>
        <p>
          This is the personal website of Nikos Oikonomou. It does not collect personal data about
          you, and it does not track you.
        </p>
        <h2 className="text-lg font-semibold mt-2">What this site does not do</h2>
        <ul className="list-disc ps-6 flex flex-col gap-1">
          <li>No cookies.</li>
          <li>No analytics, advertising or tracking of any kind.</li>
          <li>No forms, accounts or comments.</li>
          <li>
            No requests to other services while you browse: fonts, images and
            files are all served from this site.
          </li>
        </ul>
        <h2 className="text-lg font-semibold mt-2">What your browser stores</h2>
        <p>
          If you switch between light and dark mode, your choice is saved in
          your browser's local storage (key <code>ui-theme</code>) so the site
          remembers it. It never leaves your device. You can remove it by
          clearing this site's data in your browser.
        </p>
        <h2 className="text-lg font-semibold mt-2">Hosting</h2>
        <p>
          The site is hosted on GitHub Pages. To deliver pages and keep the
          service secure, GitHub processes technical data such as your IP
          address. See the{" "}
          <a
            href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
            className="underline hover:text-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub General Privacy Statement
          </a>
          . I do not receive or see these logs.
        </p>
        <h2 className="text-lg font-semibold mt-2">Links to other sites</h2>
        <p>
          Links to other sites, such as GitHub, LinkedIn, Medium, the
          publications my articles appear in and my projects, take you to sites
          with their own privacy policies.
        </p>
        <h2 className="text-lg font-semibold mt-2">Contact</h2>
        <p>
          Questions about this page: reach me on{" "}
          <a
            href={social.linkedin}
            className="underline hover:text-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          .
        </p>
      </article>
    </Layout>
  );
};

export default PrivacyPage;

export const Head = ({ location }: HeadProps) => (
  <Seo
    title="Privacy"
    description="Privacy on nikooiko.com: no cookies, no analytics, no tracking. What the site stores in your browser and what the hosting provider processes."
    path={location.pathname}
  />
);
