import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import RatingStrip from "@/components/RatingStrip";
import Services from "@/components/Services";
import PhotoProcess from "@/components/PhotoProcess";
import PullQuote from "@/components/PullQuote";
import Standards from "@/components/Standards";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "The Grass Crew Landscaping",
    description:
      "Full-service landscaping in Brampton including lawn cutting, edging, garden cleanup, and complete outdoor space transformations.",
    telephone: "437-246-9572",
    areaServed: "Brampton",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Brampton",
      addressRegion: "Ontario",
      addressCountry: "CA",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      closes: "21:00",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      reviewCount: "1",
    },
    image: "/images/photo1.jpg",
    priceRange: "$$",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav />
      <main>
        <Hero />
        <RatingStrip />
        <Services />
        <PhotoProcess />
        <PullQuote />
        <Standards />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
