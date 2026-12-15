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
  address: {
    "@type": "PostalAddress",
    addressLocality: "Volos",
    addressCountry: "GR",
  },
  knowsAbout: [
    "Distributed systems",
    "Backend engineering",
    "Platform architecture",
    "Search and indexing",
    "SEO and web performance",
    "Event-driven architecture",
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
