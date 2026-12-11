import type { CaseStudy } from "@/lib/case-studies";
import { personalInfo, socialLinks, technologies } from "@/lib/data";
import { ogImage, siteDescription, siteName, siteUrl, siteTitle } from "@/lib/site";

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;
const email = personalInfo.email.replace(/^mailto:/, "");

export function homeSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: personalInfo.name,
        url: siteUrl,
        image: `${siteUrl}/profile.jpg`,
        jobTitle: personalInfo.roles[0],
        description: siteDescription,
        email,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
        worksFor: {
          "@type": "Organization",
          name: "TECHVED Consulting",
        },
        sameAs: socialLinks
          .filter((social) => social.name !== "Email")
          .map((social) => social.link),
        knowsAbout: technologies.map((tech) => tech.name),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: siteName,
        description: siteDescription,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profile`,
        url: siteUrl,
        name: siteTitle,
        description: siteDescription,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
      },
    ],
  };
}

export function caseStudySchema(study: CaseStudy) {
  const url = `${siteUrl}/projects/${study.slug}`;
  const stack =
    study.meta.find((item) => item.label === "Stack")?.value ?? "";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${url}/#article`,
        headline: study.title,
        name: study.title,
        description: study.summary,
        url,
        mainEntityOfPage: url,
        image: `${siteUrl}${ogImage.url}`,
        inLanguage: "en",
        articleSection: "Engineering case study",
        author: { "@id": personId },
        publisher: { "@id": personId },
        about: stack,
        keywords: [study.title, ...stack.split("·").map((part) => part.trim())]
          .filter(Boolean)
          .join(", "),
        isPartOf: { "@id": websiteId },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: study.title,
            item: url,
          },
        ],
      },
    ],
  };
}
