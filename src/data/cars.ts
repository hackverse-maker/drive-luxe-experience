/* Car data file — contains all luxury car information for the fleet */

/* Import car images from assets folder */
import carBmw from "@/assets/car-bmw.jpg";
import carAudi from "@/assets/car-audi.jpg";
import carMercedes from "@/assets/car-mercedes.jpg";
import carFerrari from "@/assets/car-ferrari.jpg";
import carLamborghini from "@/assets/car-lamborghini.jpg";
import carPorsche from "@/assets/car-porsche.jpg";
import carRollsRoyce from "@/assets/car-rollsroyce.jpg";
import carBentley from "@/assets/car-bentley.jpg";

/* TypeScript interface defining the shape of a Car object */
export interface Car {
  /* Unique identifier for each car */
  id: number;
  /* Display name of the car */
  name: string;
  /* Daily rental price in euros */
  price: number;
  /* Path to the car image */
  image: string;
  /* Engine description */
  engine: string;
  /* Number of seats */
  seats: number;
  /* Fuel type (Petrol, Diesel, etc.) */
  fuel: string;
  /* Transmission type (Automatic, Manual) */
  transmission: string;
}

/* Array of all available luxury cars */
export const cars: Car[] = [
  {
    id: 1,
    name: "BMW M8 Competition",
    price: 320,
    image: carBmw,
    engine: "4.4L V8 Twin-Turbo",
    seats: 4,
    fuel: "Petrol",
    transmission: "Automatic",
  },
  {
    id: 2,
    name: "Audi RS7 Sportback",
    price: 350,
    image: carAudi,
    engine: "4.0L V8 Twin-Turbo",
    seats: 5,
    fuel: "Petrol",
    transmission: "Automatic",
  },
  {
    id: 3,
    name: "Mercedes-AMG GT",
    price: 420,
    image: carMercedes,
    engine: "4.0L V8 Biturbo",
    seats: 2,
    fuel: "Petrol",
    transmission: "Automatic",
  },
  {
    id: 4,
    name: "Ferrari 488 GTB",
    price: 890,
    image: carFerrari,
    engine: "3.9L V8 Twin-Turbo",
    seats: 2,
    fuel: "Petrol",
    transmission: "Automatic",
  },
  {
    id: 5,
    name: "Lamborghini Huracán",
    price: 950,
    image: carLamborghini,
    engine: "5.2L V10",
    seats: 2,
    fuel: "Petrol",
    transmission: "Automatic",
  },
  {
    id: 6,
    name: "Porsche 911 Turbo S",
    price: 480,
    image: carPorsche,
    engine: "3.8L Flat-6 Twin-Turbo",
    seats: 4,
    fuel: "Petrol",
    transmission: "Automatic",
  },
  {
    id: 7,
    name: "Rolls-Royce Ghost",
    price: 1200,
    image: carRollsRoyce,
    engine: "6.75L V12 Twin-Turbo",
    seats: 5,
    fuel: "Petrol",
    transmission: "Automatic",
  },
  {
    id: 8,
    name: "Bentley Continental GT",
    price: 680,
    image: carBentley,
    engine: "6.0L W12 Twin-Turbo",
    seats: 4,
    fuel: "Petrol",
    transmission: "Automatic",
  },
];
