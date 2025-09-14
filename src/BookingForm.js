import React, { useState } from "react";
import "./styles.css";

function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    time: "",
    guests: 1,
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    let tempErrors = {};
    if (!formData.name) tempErrors.name = "Name is required";
    if (!formData.date) tempErrors.date = "Date is required";
    if (!formData.time) tempErrors.time = "Time is required";
    if (formData.guests < 1) tempErrors.guests = "At least 1 guest required";
    return tempErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return <p className="success">Booking confirmed for {formData.name}!</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="booking-form">
      <h2>Reserve a Table</h2>

      <label htmlFor="name">Name:</label>
      <input
        type="text"
        id="name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        aria-required="true"
      />
      {errors.name && <span className="error">{errors.name}</span>}

      <label htmlFor="date">Date:</label>
      <input
        type="date"
        id="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
        aria-required="true"
      />
      {errors.date && <span className="error">{errors.date}</span>}

      <label htmlFor="time">Time:</label>
      <input
        type="time"
        id="time"
        name="time"
        value={formData.time}
        onChange={handleChange}
        aria-required="true"
      />
      {errors.time && <span className="error">{errors.time}</span>}

      <label htmlFor="guests">Guests:</label>
      <input
        type="number"
        id="guests"
        name="guests"
        min="1"
        value={formData.guests}
        onChange={handleChange}
        aria-required="true"
      />
      {errors.guests && <span className="error">{errors.guests}</span>}

      <button type="submit">Book Table</button>
    </form>
  );
}

export default BookingForm;
