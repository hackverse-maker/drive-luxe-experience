/* HeroSection component — full-screen hero with background image and CTA */
/* Import the hero car background image */
import heroCar from "@/assets/hero-car.jpg";

/* Main HeroSection functional component */
const HeroSection = () => {
  /* Render the full-screen hero section */
  return (
    /* Section element with ID for navigation, full viewport height */
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background image — absolute positioned, covers entire section */}
      <img
        /* Source of the hero car image */
        src={heroCar}
        /* Alt text for accessibility */
        alt="Luxury sports car at sunset"
        /* Cover the entire section, positioned behind content */
        className="absolute inset-0 h-full w-full object-cover"
        /* Width and height attributes for performance */
        width={1920}
        height={1080}
      />

      {/* Dark overlay to ensure text is readable over the image */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

      {/* Text content container — centered, above the overlay */}
      <div className="relative z-10 flex flex-col items-center gap-6 px-4 text-center">
        {/* Main heading — large, bold, serif font */}
        <h1 className="font-heading text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl md:text-6xl lg:text-7xl animate-fade-in">
          {/* The hero title text */}
          Drive Luxury. Experience Excellence.
        </h1>

        {/* Subtitle — slightly smaller, muted white */}
        <p className="max-w-xl text-lg text-primary-foreground/80 sm:text-xl animate-fade-in" style={{ animationDelay: "0.2s" }}>
          {/* The hero subtitle text */}
          Premium car rentals across Europe
        </p>

        {/* Call-to-action button — gold gradient with hover scale effect */}
        <a
          /* Link to the cars section */
          href="#cars"
          /* Gold background, dark text, rounded, padding, hover scale, transition */
          className="mt-4 inline-block rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl animate-fade-in"
          /* Delayed animation for staggered entrance */
          style={{ animationDelay: "0.4s" }}
        >
          {/* Button text */}
          Browse Cars
        </a>
      </div>
    </section>
  );
};

/* Export the HeroSection component */
export default HeroSection;
