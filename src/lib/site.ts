// Facts about the site and its owner, used by the Seo component and structured data.
// Keep in step with the visible pages and the CV (AGENTS.md, docs/cv-sync.md).

export const siteUrl = "https://nikooiko.com";
export const siteName = "Nikos Oikonomou";

export const social = {
  github: "https://github.com/nikooiko",
  linkedin: "https://www.linkedin.com/in/nikos-oikonomou/",
  medium: "https://nikooiko.medium.com",
};

export const absoluteUrl = (path: string) => new URL(path, siteUrl).toString();

/**
 * URL of a bundled asset for structured data. Webpack inlines small files as data: URIs,
 * which are not valid in JSON-LD, so those are left out (undefined is dropped by JSON.stringify).
 */
export const assetUrl = (src: string) => (src.startsWith("data:") ? undefined : absoluteUrl(src));

export const personId = `${siteUrl}/#person`;
export const websiteId = `${siteUrl}/#website`;

export const person = {
  "@type": "Person",
  "@id": personId,
  name: "Nikos Oikonomou",
  givenName: "Nikos",
  familyName: "Oikonomou",
  url: `${siteUrl}/`,
  image: absoluteUrl("/nikos-oikonomou.jpg"),
  jobTitle: "VP of Engineering",
  worksFor: {
    "@type": "Organization",
    name: "Kariera Group",
    url: "https://www.karieragroup.com/",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Thessaly",
    url: "https://uth.gr",
  },
  // Only what the About page says. Location is left out until Nikos confirms it (BACKLOG).
  knowsAbout: [
    "Backend engineering",
    "Distributed platforms",
    "Search and indexing",
    "SEO",
    "Kubernetes",
    "IoT",
    "Engineering leadership",
  ],
  sameAs: [social.github, social.linkedin, social.medium],
};

export const website = {
  "@type": "WebSite",
  "@id": websiteId,
  url: `${siteUrl}/`,
  name: siteName,
  inLanguage: "en",
  publisher: { "@id": personId },
};

/** Person as the home page shows it: no education or CV skills, which live on /cv/. */
export const personSummary = {
  "@type": "Person",
  "@id": personId,
  name: person.name,
  givenName: person.givenName,
  familyName: person.familyName,
  url: person.url,
  image: person.image,
  jobTitle: person.jobTitle,
  worksFor: person.worksFor,
  knowsAbout: ["Backend engineering", "Distributed platforms", "IoT", "Cloud infrastructure"],
  sameAs: person.sameAs,
};

/** Short Person node for pages other than About, so references resolve within each page's graph. */
export const personRef = {
  "@type": "Person",
  "@id": personId,
  name: person.name,
  url: person.url,
};

/** Strips tracking query strings (e.g. Medium's ?source=rss...) from outside links. */
export const cleanUrl = (link: string) => {
  const u = new URL(link);
  return u.origin + u.pathname;
};
