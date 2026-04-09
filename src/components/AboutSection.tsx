/* AboutSection component — professional description of EliteCar Rentals */
/* Import icons for feature highlights */
import { Shield, Clock, MapPin } from "lucide-react";

/* Main AboutSection functional component */
const AboutSection = () => {
  /* Render the about section */
  return (
    /* Section with ID for navigation, secondary background */
    <section id="about" className="bg-secondary py-20 sm:py-28">
      {/* Container to center content */}
      <div className="container mx-auto px-4">
        {/* Section heading — centered */}
        <div className="mb-12 text-center">
          {/* Small label */}
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            About Us
          </p>
          {/* Main title */}
          <h2 className="mt-2 font-heading text-3xl font-bold text-foreground sm:text-4xl">
            Why Choose EliteCar Rentals?
          </h2>
        </div>

        {/* Description paragraph — centered, constrained width */}
        <p className="mx-auto max-w-2xl text-center text-muted-foreground leading-relaxed">
          EliteCar Rentals is Europe's premier luxury car rental service. We offer an
          unparalleled fleet of the world's finest automobiles, from sleek sports cars to
          elegant sedans. With over a decade of experience, we deliver a seamless rental
          experience defined by excellence, discretion, and attention to detail.
        </p>

        {/* Feature highlights grid — 3 columns */}
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {/* Feature 1: Insurance */}
          <div className="flex flex-col items-center gap-4 rounded-2xl bg-card p-8 text-center shadow-sm transition-shadow hover:shadow-md">
            {/* Shield icon in gold */}
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <Shield className="h-7 w-7 text-primary" />
            </div>
            {/* Feature title */}
            <h3 className="font-heading text-lg font-bold text-card-foreground">Full Insurance</h3>
            {/* Feature description */}
            <p className="text-sm text-muted-foreground">
              Every rental includes comprehensive insurance for complete peace of mind.
            </p>
          </div>

          {/* Feature 2: 24/7 Support */}
          <div className="flex flex-col items-center gap-4 rounded-2xl bg-card p-8 text-center shadow-sm transition-shadow hover:shadow-md">
            {/* Clock icon in gold */}
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <Clock className="h-7 w-7 text-primary" />
            </div>
            {/* Feature title */}
            <h3 className="font-heading text-lg font-bold text-card-foreground">24/7 Support</h3>
            {/* Feature description */}
            <p className="text-sm text-muted-foreground">
              Our dedicated concierge team is available around the clock to assist you.
            </p>
          </div>

          {/* Feature 3: Europe-wide delivery */}
          <div className="flex flex-col items-center gap-4 rounded-2xl bg-card p-8 text-center shadow-sm transition-shadow hover:shadow-md">
            {/* Map icon in gold */}
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <MapPin className="h-7 w-7 text-primary" />
            </div>
            {/* Feature title */}
            <h3 className="font-heading text-lg font-bold text-card-foreground">Europe-Wide Delivery</h3>
            {/* Feature description */}
            <p className="text-sm text-muted-foreground">
              We deliver your dream car to any location across Europe, hassle-free.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

/* Export the AboutSection component */
export default AboutSection;
