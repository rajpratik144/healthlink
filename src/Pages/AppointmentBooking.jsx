import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import './AppointmentBooking.css';

function AppointmentBooking() {
  const location = useLocation();
  const doctor = (location.state && location.state.doctor) || {};

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    contactNumber: '',
    date: '',
    time: '',
    reason: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple validation
    if (!formData.fullName || !formData.email || !formData.contactNumber ||
        !formData.date || !formData.time || !formData.reason) {
      setError('Please fill all fields before submitting!');
      return;
    }
    setError('');
    alert('Appointment request sent!');
    setFormData({
      fullName: '',
      email: '',
      contactNumber: '',
      date: '',
      time: '',
      reason: '',
    });
  };

  return (
    <div className="booking-wrapper">
      <h2>Book Appointment</h2>
      <div className="doctor-summary">
        <img src={doctor.img} alt={doctor.name} />
        <div>
          <h3>{doctor.name}</h3>
          <p>{doctor.specialization}</p>
          <p>{doctor.experience} years experience</p>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="booking-form">
        <label>Full Name</label>
        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Contact Number</label>
        <input
          type="tel"
          name="contactNumber"
          value={formData.contactNumber}
          onChange={handleChange}
          required
        />

        <label>Preferred Date</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <label>Preferred Time</label>
        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          required
        />

        <label>Reason for Visit</label>
        <textarea
          name="reason"
          value={formData.reason}
          onChange={handleChange}
          required
        />

        {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}

        <button type="submit">Send Booking Request</button>
      </form>
    </div>
  );
}

export default AppointmentBooking;
