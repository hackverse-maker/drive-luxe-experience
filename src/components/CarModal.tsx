/* CarModal component — displays detailed car information in a modal overlay */
/* Import the Car type for type safety */
import { type Car } from "@/data/cars";
/* Import the X icon for the close button */
import { X, Fuel, Users, Cog, Gauge } from "lucide-react";

/* Define the props this component accepts */
interface CarModalProps {
  /* The car object to display — null when modal is closed */
  car: Car | null;
  /* Callback function to close the modal */
  onClose: () => void;
}

/* Main CarModal functional component */
const CarModal = ({ car, onClose }: CarModalProps) => {
  /* If no car is provided, don't render anything */
  if (!car) return null;

  /* Render the modal overlay and content */
  return (
    /* Full-screen overlay — dark semi-transparent background */
    <div
      /* Fixed positioning to cover entire viewport */
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      /* Close the modal when clicking the backdrop */
      onClick={onClose}
    >
      {/* Backdrop with blur effect */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />

      {/* Modal content container — stops click propagation so clicking inside doesn't close */}
      <div
        /* Prevent clicks inside the modal from closing it */
        onClick={(e) => e.stopPropagation()}
        /* Card styling with scale-in animation */
        className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl animate-scale-in"
      >
        {/* Close button — positioned top-right corner */}
        <button
          /* Call onClose when clicked */
          onClick={onClose}
          /* Rounded button with hover effect */
          className="absolute right-4 top-4 z-20 rounded-full bg-background/80 p-2 text-foreground hover:bg-accent transition-colors"
          /* Accessible label */
          aria-label="Close modal"
        >
          {/* X icon */}
          <X className="h-5 w-5" />
        </button>

        {/* Car image — larger display */}
        <div className="relative h-64 sm:h-80 overflow-hidden">
          <img
            /* Car image source */
            src={car.image}
            /* Alt text with car name */
            alt={car.name}
            /* Cover the image container fully */
            className="h-full w-full object-cover"
            /* Image dimensions */
            width={1024}
            height={768}
          />
          {/* Gradient overlay at bottom of image for text readability */}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-card to-transparent" />
        </div>

        {/* Car details section with padding */}
        <div className="p-6 sm:p-8">
          {/* Car name heading */}
          <h2 className="font-heading text-2xl font-bold text-card-foreground sm:text-3xl">
            {car.name}
          </h2>

          {/* Price display — gold colour, prominent */}
          <p className="mt-2 text-2xl font-bold text-primary">
            {/* Format price with euro sign and per-day label */}
            €{car.price}
            {/* Per day label in smaller muted text */}
            <span className="text-sm font-normal text-muted-foreground"> / day</span>
          </p>

          {/* Specifications grid — 2 columns on mobile, 4 on larger screens */}
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {/* Engine spec card */}
            <div className="flex flex-col items-center gap-2 rounded-xl bg-secondary p-4">
              {/* Engine icon */}
              <Gauge className="h-5 w-5 text-primary" />
              {/* Label */}
              <span className="text-xs text-muted-foreground">Engine</span>
              {/* Value */}
              <span className="text-xs font-semibold text-card-foreground text-center">{car.engine}</span>
            </div>

            {/* Seats spec card */}
            <div className="flex flex-col items-center gap-2 rounded-xl bg-secondary p-4">
              {/* Seats icon */}
              <Users className="h-5 w-5 text-primary" />
              {/* Label */}
              <span className="text-xs text-muted-foreground">Seats</span>
              {/* Value */}
              <span className="text-xs font-semibold text-card-foreground">{car.seats}</span>
            </div>

            {/* Fuel spec card */}
            <div className="flex flex-col items-center gap-2 rounded-xl bg-secondary p-4">
              {/* Fuel icon */}
              <Fuel className="h-5 w-5 text-primary" />
              {/* Label */}
              <span className="text-xs text-muted-foreground">Fuel</span>
              {/* Value */}
              <span className="text-xs font-semibold text-card-foreground">{car.fuel}</span>
            </div>

            {/* Transmission spec card */}
            <div className="flex flex-col items-center gap-2 rounded-xl bg-secondary p-4">
              {/* Transmission icon */}
              <Cog className="h-5 w-5 text-primary" />
              {/* Label */}
              <span className="text-xs text-muted-foreground">Transmission</span>
              {/* Value */}
              <span className="text-xs font-semibold text-card-foreground">{car.transmission}</span>
            </div>
          </div>

          {/* Book Now button — full width, gold background */}
          <button
            /* Close the modal when booking (placeholder action) */
            onClick={onClose}
            /* Full width, gold, rounded, with hover effect */
            className="mt-6 w-full rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
          >
            {/* Button text */}
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

/* Export the CarModal component */
export default CarModal;
