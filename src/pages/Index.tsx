/* Index page — the main one-page layout for EliteCar Rentals */
/* Import the Header component (sticky navigation bar) */
import Header from "@/components/Header";
/* Import the HeroSection component (full-screen hero with background image) */
import HeroSection from "@/components/HeroSection";
/* Import the CarsSection component (grid of luxury cars) */
import CarsSection from "@/components/CarsSection";
/* Import the AboutSection component (company description and features) */
import AboutSection from "@/components/AboutSection";
/* Import the ContactSection component (contact form) */
import ContactSection from "@/components/ContactSection";
/* Import the Footer component (logo, social links, copyright) */
import Footer from "@/components/Footer";

/* Main Index page functional component */
const Index = () => {
  /* Render all sections in order */
  return (
    /* Wrapper div with minimum height for full viewport coverage */
    <div className="min-h-screen bg-background font-body">
      {/* Sticky header with navigation and theme toggle */}
      <Header />
      {/* Full-screen hero section with luxury car background */}
      <HeroSection />
      {/* Grid of luxury cars with modal details */}
      <CarsSection />
      {/* About section with company info and feature highlights */}
      <AboutSection />
      {/* Contact form section */}
      <ContactSection />
      {/* Footer with logo, social links, and copyright */}
      <Footer />
    </div>
  );
};

/* Export the Index page as the default export */
export default Index;
