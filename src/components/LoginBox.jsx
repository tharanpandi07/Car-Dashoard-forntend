import { useState } from "react";
import axios from "axios";

function Login() {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    pickupLocation: "",
    car: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/bookings",
        form
      );
      alert("Booking Successful ✅");
      console.log(res.data);
    } catch (err) {
      console.log(err);
      alert("Booking Failed ❌");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="login-box">
      <h2>LOGIN / BOOKING</h2>

      <input name="name" placeholder="Name"
        value={form.name} onChange={handleChange} required />

      <input name="mobile" placeholder="Mobile No"
        value={form.mobile} onChange={handleChange} required />

      <input name="email" placeholder="Email"
        value={form.email} onChange={handleChange} required />

      <input name="pickupLocation" placeholder="Pickup Location"
        value={form.pickupLocation} onChange={handleChange} required />

      <select name="car" value={form.car}
        onChange={handleChange} required>
        <option value="">Select Car</option>
        <option value="Hatchback">Hatchback</option>
        <option value="Sedan">Sedan</option>
        <option value="SUV">SUV</option>
      </select>

      <button type="submit">Book Now</button>
    </form>
  );
}

export default Login;