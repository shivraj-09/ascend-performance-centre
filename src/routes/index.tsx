import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/ascend/Nav";
import { Hero } from "@/components/ascend/Hero";
import { Ascension } from "@/components/ascend/Ascension";
import { Assessment } from "@/components/ascend/Assessment";
import { Programs } from "@/components/ascend/Programs";
import { Coaches } from "@/components/ascend/Coaches";
import { Stories } from "@/components/ascend/Stories";
import { Facility } from "@/components/ascend/Facility";
import { Recovery } from "@/components/ascend/Recovery";
import { Community } from "@/components/ascend/Community";
import { Membership } from "@/components/ascend/Membership";
import { FinalCta } from "@/components/ascend/FinalCta";
import { Footer } from "@/components/ascend/Footer";

const title = "ASCEND — Become Stronger Than Yesterday | Goa";
const description =
  "ASCEND is a performance center in Goa: elite coaching, strength, calisthenics, endurance and recovery for people who refuse average.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HealthAndBeautyBusiness",
          name: "ASCEND Performance Center",
          slogan: "Become Stronger Than Yesterday.",
          description,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Assagao",
            addressRegion: "Goa",
            postalCode: "403507",
            addressCountry: "IN",
          },
          openingHours: "Mo-Su 05:00-23:00",
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "5",
            reviewCount: "2500",
          },
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <div className="bg-void">
      <Nav />
      <main>
        <Hero />
        <Ascension />
        <Assessment />
        <Programs />
        <Coaches />
        <Stories />
        <Facility />
        <Recovery />
        <Community />
        <Membership />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
