import CarCard from "./CarCard";
import hatchback from "../assets/images/hatchback.png";
import sedan from "../assets/images/sedan.png";
import suv from "../assets/images/suv.png";

export default function CarList() {
  return (
    <>
      <CarCard
        title="HATCHBACK"
        price="2000"
        seats="5"
        img={hatchback}
      />
      <CarCard
        title="SEDAN"
        price="2500"
        seats="5"
        img={sedan}
      />
      <CarCard
        title="SUV"
        price="4500"
        seats="7"
        img={suv}
      />
    </>
  );
}