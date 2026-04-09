/* CarsSection component — grid of all available luxury cars */
import { useState } from "react";
/* Import the car data array and Car type */
import { cars, type Car } from "@/data/cars";
/* Import the CarCard component for each car */
import CarCard from "./CarCard";
/* Import the CarModal component for detail view */
import CarModal from "./CarModal";

/* Main CarsSection functional component */
const CarsSection = () => {
  /* State to track which car is selected for the modal (null = no modal open) */
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  /* Handler to open the modal with a specific car */
  const handleViewDetails = (car: Car) => {
    /* Set the selected car to show in the modal */
    setSelectedCar(car);
  };

  /* Handler to close the modal */
  const handleCloseModal = () => {
    /* Reset selected car to null to hide the modal */
    setSelectedCar(null);
  };

  /* Render the cars section with grid and modal */
  return (
    /* Section with ID for navigation and vertical padding */
    <section id="cars" className="py-20 sm:py-28">
      {/* Container to center and constrain content */}
      <div className="container mx-auto px-4">
        {/* Section heading — centered */}
        <div className="mb-12 text-center">
          {/* Small label above the heading */}
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Our Fleet
          </p>
          {/* Main section title */}
          <h2 className="mt-2 font-heading text-3xl font-bold text-foreground sm:text-4xl">
            Luxury Cars for Every Occasion
          </h2>
        </div>

        {/* Responsive grid — 1 column on mobile, 2 on tablet, 3 on desktop, 4 on large screens */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {/* Map through each car and render a CarCard */}
          {cars.map((car) => (
            <CarCard
              /* Unique key for React reconciliation */
              key={car.id}
              /* Pass the car data */
              car={car}
              /* Pass the view details handler */
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>
      </div>

      {/* Render the CarModal — only visible when selectedCar is not null */}
      <CarModal car={selectedCar} onClose={handleCloseModal} />
    </section>
  );
};

/* Export the CarsSection component */
export default CarsSection;
