/* CarCard component — displays a single car with image, name, price and action button */
/* Import the Car type for props type safety */
import { type Car } from "@/data/cars";

/* Define the props this component accepts */
interface CarCardProps {
  /* The car data object to render */
  car: Car;
  /* Callback when the "View Details" button is clicked */
  onViewDetails: (car: Car) => void;
}

/* Main CarCard functional component */
const CarCard = ({ car, onViewDetails }: CarCardProps) => {
  /* Render a card with image, name, price, and button */
  return (
    /* Card container with border, rounded corners, shadow, and hover effects */
    <div className="group overflow-hidden rounded-2xl border border-border bg-card shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {/* Image container with fixed aspect ratio */}
      <div className="relative h-48 overflow-hidden sm:h-56">
        {/* Car image — scales up slightly on hover for a zoom effect */}
        <img
          /* Car image source */
          src={car.image}
          /* Alt text with the car name */
          alt={car.name}
          /* Cover the container, smooth scale transition on group hover */
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          /* Lazy load images below the fold */
          loading="lazy"
          /* Explicit dimensions for layout stability */
          width={1024}
          height={768}
        />
      </div>

      {/* Card body with text content and button */}
      <div className="p-5">
        {/* Car name — bold, card foreground colour */}
        <h3 className="font-heading text-lg font-bold text-card-foreground">
          {car.name}
        </h3>

        {/* Price — gold primary colour */}
        <p className="mt-1 text-xl font-bold text-primary">
          {/* Euro sign and price value */}
          €{car.price}
          {/* Per day label */}
          <span className="text-sm font-normal text-muted-foreground"> / day</span>
        </p>

        {/* View Details button */}
        <button
          /* Call onViewDetails with this car when clicked */
          onClick={() => onViewDetails(car)}
          /* Full width, bordered, rounded, with hover fill effect */
          className="mt-4 w-full rounded-full border-2 border-primary bg-transparent py-2.5 text-sm font-semibold text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
        >
          {/* Button text */}
          View Details
        </button>
      </div>
    </div>
  );
};

/* Export the CarCard component */
export default CarCard;
