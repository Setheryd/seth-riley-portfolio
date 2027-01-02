import { site } from "@/app/data";

export default function JsonLd() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Seth Riley",
    jobTitle: "Director of Data Engineering & AI Solutions",
    url: site.url,
    image: "https://seth-riley.com/assets/headshot.webp",
    email: site.email,
    worksFor: { "@type": "Organization", name: "Acceling Software" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Indiana University Indianapolis" },
    address: { "@type": "PostalAddress", addressLocality: "Zionsville", addressRegion: "IN", addressCountry: "US" },
    sameAs: [site.linkedin, site.github],
    knowsAbout: [
      "Site reliability engineering",
      "Platform engineering",
      "Data engineering",
      "Microsoft Azure",
      "Kubernetes",
      "PostgreSQL",
      "API design",
      "Observability",
    ],
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Seth Riley",
    url: site.url,
    description: site.description,
    publisher: { "@type": "Person", name: "Seth Riley" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
    </>
  );
}
