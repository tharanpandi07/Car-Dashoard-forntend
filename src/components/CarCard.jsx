export default function CarCard({ title, price, seats, img }) {
  return (
    <div className="car-card">
      <img src={img} alt={title} />
      <h2>{title} CAR</h2>
      <p>PRICE PER DAY</p>
      <h3>₹{price}</h3>
    </div>
  );
}