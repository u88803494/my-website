import { absoluteUrl, siteConfig } from "@/constants/siteConfig";

interface PersonJsonLdProps {
  jobTitle: string;
  url: string;
}

const PersonJsonLd: React.FC<PersonJsonLdProps> = ({ jobTitle, url }) => {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    image: absoluteUrl(siteConfig.portrait.path),
    jobTitle,
    name: siteConfig.name,
    sameAs: [siteConfig.social.github, siteConfig.social.linkedin, siteConfig.social.medium],
    url,
    worksFor: {
      "@type": "Organization",
      name: siteConfig.organization,
    },
  };

  return <script dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} type="application/ld+json" />;
};

export default PersonJsonLd;
