/* Header component — sticky navigation bar with logo, links, and theme toggle */
import { useState } from "react";
/* Import the ThemeToggle component */
import ThemeToggle from "./ThemeToggle";
/* Import the logo image */
import logo from "@/assets/logo.png";
/* Import the Menu and X icons for mobile hamburger menu */
import { Menu, X } from "lucide-react";

/* Array of navigation link objects with label and target section ID */
const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Cars", href: "#cars" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

/* Main Header functional component */
const Header = () => {
  /* State to track whether the mobile menu is open */
  const [mobileOpen, setMobileOpen] = useState(false);

  /* Render the sticky header */
  return (
    /* Header element: sticky at top, blurred background, border bottom */
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-lg">
      {/* Container to center and constrain content width */}
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo text — uses serif heading font and gold colour */}
        {/* Logo image linking to the home section */}
        <a href="#home" className="flex items-center">
          {/* Display the uploaded logo image */}
          <img src={logo} alt="EliteCar Rentals logo" className="h-12 w-auto" />
        </a>

        {/* Desktop navigation links — hidden on mobile */}
        <nav className="hidden md:flex items-center gap-8">
          {/* Map through each nav link and render an anchor */}
          {navLinks.map((link) => (
            <a
              /* Use the href as the unique key */
              key={link.href}
              /* Link to the section ID */
              href={link.href}
              /* Styling: muted text with hover transition to foreground */
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              {/* Display the link label */}
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right side: theme toggle and mobile menu button */}
        <div className="flex items-center gap-2">
          {/* Render the dark/light mode toggle */}
          <ThemeToggle />
          {/* Mobile menu button — only visible on small screens */}
          <button
            /* Toggle the mobile menu open/close state */
            onClick={() => setMobileOpen(!mobileOpen)}
            /* Only show on mobile (hidden on md and above) */
            className="md:hidden rounded-md p-2 text-foreground hover:bg-accent transition-colors"
            /* Accessible label */
            aria-label="Toggle menu"
          >
            {/* Show X icon when menu is open, Menu icon when closed */}
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown — only rendered when mobileOpen is true */}
      {mobileOpen && (
        /* Full-width dropdown with background and border */
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-lg">
          {/* Vertical list of links with padding */}
          <nav className="flex flex-col gap-2 px-4 py-4">
            {/* Map through each nav link for mobile */}
            {navLinks.map((link) => (
              <a
                /* Unique key for each link */
                key={link.href}
                /* Navigate to the section */
                href={link.href}
                /* Close mobile menu when a link is clicked */
                onClick={() => setMobileOpen(false)}
                /* Styling for mobile links */
                className="text-sm font-medium text-muted-foreground hover:text-foreground py-2 transition-colors"
              >
                {/* Display the link label */}
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

/* Export the Header component */
export default Header;
