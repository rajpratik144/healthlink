import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const specializations = [
  'Cardiology', 'Dermatology', 'Neurology', 'Pediatrics', 'Gynecology', 'Orthopedics',
];

const featuredDoctors = [
  {
    name: 'Dr. John Smith',
    specialization: 'Cardiology',
    experience: 12,
    img: '/Dr. john smith.jpg',
  },
  {
    name: 'Dr. Emily Doe',
    specialization: 'Dermatology',
    experience: 8,
    img: 'Dr. Emily Doe.webp',
  },
  {
    name: 'Dr. Alice Wong',
    specialization: 'Neurology',
    experience: 15,
    img: '/Dr. Alice Wong.jpg',
  },
];

const Home = () => {
  return (
    <div className="home-container">

      {/* Hero Section */}
      <section className="hero-section">
        <h1>Welcome to Health-Link</h1>
        <p>Connecting you with trusted doctors near you</p>
        <div className="search-bar">
          <input type="text" placeholder="Search doctors or specializations..." />
          <button>Search</button>
        </div>
      </section>

      {/* Specializations Section */}
      <section className="specializations-section">
        <h2>Popular Specializations</h2>
        <div className="specializations-grid">
          {specializations.map(spec => (
            <Link key={spec} to={`/search?specialization=${spec}`} className="spec-card">
              {spec}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Doctors */}
      <section className="featured-doctors">
        <h2>Featured Doctors</h2>
        <div className="doctors-grid">
          {featuredDoctors.map(doc => (
            <div key={doc.name} className="doctor-card">
              <img src={doc.img} alt={doc.name} />
              <div className="doctor-info">
                <h3>{doc.name}</h3>
                <p>{doc.specialization}</p>
                <p>{doc.experience} years experience</p>
                <button className="book-appointment-btn">
                  <Link
                    to="/book-appointment"
                    state={{ doctor: doc }}
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    Book Appointment
                  </Link>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps-grid">
          <div className="step">
            <h3>1. Register</h3>
            <p>Create your profile as a patient or doctor easily.</p>
          </div>
          <div className="step">
            <h3>2. Search</h3>
            <p>Find doctors and specializations tailored to your needs.</p>
          </div>
          <div className="step">
            <h3>3. Book Consult</h3>
            <p>Schedule appointments quickly and conveniently.</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <h2>What Our Users Say</h2>
        <p><em>"Health-Link helped me find the perfect cardiologist quickly and easily!"</em> - Jane D.</p>
        <p><em>"Great platform for doctors to showcase their experience and reach patients."</em> - Dr. Smith</p>
      </section>
    </div>
  );
}

export default Home;

