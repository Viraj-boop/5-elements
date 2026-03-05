import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import MenuHighlights from "@/components/MenuHighlights";
import WhyChooseUs from "@/components/WhyChooseUs";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import GalleryGrid from "@/components/GalleryGrid";
import ReservationForm from "@/components/ReservationForm";
import ContactLocation from "@/components/ContactLocation";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { Helmet } from "react-helmet-async";

const Index = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "The Five Elements",
    image: "",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Lane No 744/1, Near City Centre Mall, Mahatma Nagar, Untwadi Road",
      addressLocality: "Nashik",
      addressRegion: "Maharashtra",
      postalCode: "422008",
      addressCountry: "IN",
    },
    telephone: "+918460433863",
    servesCuisine: ["Indian", "Chinese", "Continental", "Multicuisine"],
    priceRange: "₹₹",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.4",
      reviewCount: "16466",
    },
    openingHours: "Mo-Su 11:00-23:00",
    acceptsReservations: "True",
  };

  return (
    <>
      <Helmet>
        <title>The Five Elements | Best Multicuisine Restaurant in Nashik</title>
        <meta name="description" content="Experience the finest multicuisine dining at The Five Elements, Nashik. Rated 4.4★ by 16,466+ guests. Dine-in, delivery & takeaway. Reserve your table today!" />
        <meta property="og:title" content="The Five Elements | Premium Multicuisine Restaurant, Nashik" />
        <meta property="og:description" content="Nashik's premier dining destination. Indian, Chinese, Continental & more. 4.4★ rated. Book your table now!" />
        <meta property="og:type" content="restaurant" />
        <meta property="og:locale" content="en_IN" />
        <meta name="geo.region" content="IN-MH" />
        <meta name="geo.placename" content="Nashik" />
        <link rel="canonical" href="https://thefiveelements.in" />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>
      <Navbar />
      <Hero />
      <About />
      <MenuHighlights />
      <WhyChooseUs />
      <ReviewsCarousel />
      <GalleryGrid />
      <ReservationForm />
      <ContactLocation />
      <Footer />
      <FloatingButtons />
    </>
  );
};

export default Index;
