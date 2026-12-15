import { absoluteUrl, siteName, social } from "@/lib/site";
import * as React from "react";
import ogVersions from "@/data/og-versions.json";

type SeoProps = {
  /** Page title, without the site name. */
  title: string;
  /** 50 to 170 characters; must describe what the page actually shows. */
  description: string;
  /** Path of the page, e.g. "/projects/". */
  path: string;
  /** Share image under static/, 1200x630. */
  image?: string;
  imageAlt?: string;
  type?: "website" | "profile";
  /** schema.org objects; wrapped in one @graph. */
  jsonLd?: object[];
  noindex?: boolean;
};

export const Seo: React.FC<SeoProps> = ({
  title,
  description,
  path,
  image = "/og/home.jpg",
  imageAlt = "Nikos Oikonomou: VP of Engineering and software engineer, founder of DTP Tech Studio, which makes independent games.",
  type = "website",
  jsonLd,
  noindex,
}) => {
  // The home title already starts with the name; other pages get it as a suffix.
  const fullTitle = title.startsWith(siteName)
    ? title
    : `${title} | ${siteName}`;
  const url = absoluteUrl(path);
  // The content hash makes social sites fetch a changed image again (tools/make-images.mjs).
  const version = (ogVersions as Record<string, string>)[image];
  const imageUrl = absoluteUrl(image) + (version ? `?v=${version}` : "");
  return (
    <>
      <html lang="en" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="author" content={siteName} />
      {noindex ? (
        <meta name="robots" content="noindex" />
      ) : (
        <link rel="canonical" href={url} />
      )}

      {!noindex && (
        <>
          <meta property="og:type" content={type} />
          <meta property="og:site_name" content={siteName} />
          <meta property="og:locale" content="en_US" />
          <meta property="og:title" content={fullTitle} />
          <meta property="og:description" content={description} />
          <meta property="og:url" content={url} />
          <meta property="og:image" content={imageUrl} />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:image:alt" content={imageAlt} />
          {type === "profile" && (
            <>
              <meta property="profile:first_name" content="Nikos" />
              <meta property="profile:last_name" content="Oikonomou" />
            </>
          )}

          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={fullTitle} />
          <meta name="twitter:description" content={description} />
          <meta name="twitter:image" content={imageUrl} />
          <meta name="twitter:image:alt" content={imageAlt} />
        </>
      )}

      {/* The site opens in light mode whatever the OS setting, so one colour. */}
      <meta name="theme-color" content="#fafaf9" />
      <link rel="icon" href="/favicon.ico" sizes="48x48" />
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      <link rel="manifest" href="/site.webmanifest" />
      <link rel="me" href={social.github} />
      <link rel="me" href={social.medium} />

      {jsonLd && jsonLd.length > 0 && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": jsonLd,
          })}
        </script>
      )}
    </>
  );
};
