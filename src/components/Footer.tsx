/* Footer component — logo, social links, and copyright */
/* Import social media icons from Lucide */
import { Instagram, Facebook, Twitter } from "lucide-react";

/* Main Footer functional component */
const Footer = () => {
  /* Get the current year for the copyright notice */
  const currentYear = new Date().getFullYear();

  /* Render the footer */
  return (
    /* Footer element with dark background and top border */
    <footer className="border-t border-border bg-secondary py-12">
      {/* Container to center content */}
      <div className="container mx-auto flex flex-col items-center gap-6 px-4">
        {/* Logo text — serif heading font, gold colour */}
        <span className="font-heading text-xl font-bold text-primary">
          EliteCar Rentals
        </span>

        {/* Social media icon links */}
        <div className="flex gap-4">
          {/* Instagram link */}
          <a
            /* External link (placeholder) */
            href="#"
            /* Accessible label */
            aria-label="Instagram"
            /* Muted text with hover to primary gold */
            className="rounded-full bg-background p-2.5 text-muted-foreground transition-colors hover:text-primary"
          >
            {/* Instagram icon */}
            <Instagram className="h-5 w-5" />
          </a>

          {/* Facebook link */}
          <a
            href="#"
            aria-label="Facebook"
            className="rounded-full bg-background p-2.5 text-muted-foreground transition-colors hover:text-primary"
          >
            {/* Facebook icon */}
            <Facebook className="h-5 w-5" />
          </a>

          {/* Twitter/X link */}
          <a
            href="#"
            aria-label="Twitter"
            className="rounded-full bg-background p-2.5 text-muted-foreground transition-colors hover:text-primary"
          >
            {/* Twitter icon */}
            <Twitter className="h-5 w-5" />
          </a>
        </div>

        {/* Copyright text — muted, small */}
        <p className="text-sm text-muted-foreground">
          {/* Dynamic year and company name */}
          © {currentYear} EliteCar Rentals. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

/* Export the Footer component */
export default Footer;
