import React from 'react';
import { Link } from 'react-router-dom';
import './DoctorsPage.css';

// Example doctor data (use real data or fetch from backend/local storage)
const doctorsList = [
    {
        name: 'Dr. John Smith',
        specialization: 'Cardiology',
        experience: 12,
        img: '/Dr.john_smith.jpg',
    },
    {
        name: 'Dr. Emily Doe',
        specialization: 'Dermatology',
        experience: 8,
        img: '/Dr.emily_doe.jpg',
    },
    {
        name: 'Dr. Alice Wong',
        specialization: 'Neurology',
        experience: 15,
        img: '/Dr.alice_wong.jpg',
    },
    {
        name: 'Dr. Michael Lee',
        specialization: 'Pediatrics',
        experience: 9,
        img: '/Dr.michael_lee.jpg',
    },
    {
        name: 'Dr. Sarah Kumar',
        specialization: 'Gynecology',
        experience: 11,
        img: '/Dr.sarah_kumar.jpg',
    },
    {
        name: 'Dr. David Patel',
        specialization: 'Orthopedics',
        experience: 13,
        img: '/Dr.david_patel.jpg',
    },
    {
        name: 'Dr. Maria Garcia',
        specialization: 'Endocrinology',
        experience: 14,
        img: '/Dr.maria_garcia.jpg',
    },
    {
        name: 'Dr. Ahmed Hassan',
        specialization: 'Internal Medicine',
        experience: 10,
        img: '/Dr.ahmed_hassan.jpg',
    },
    {
        name: 'Dr. Lisa Chen',
        specialization: 'Ophthalmology',
        experience: 7,
        img: '/Dr.lisa_chen.jpg',
    },
    {
        name: 'Dr. Robert Johnson',
        specialization: 'Pulmonology',
        experience: 16,
        img: '/Dr.robert_johnson.jpg',
    },
    {
        name: 'Dr. Nina Singh',
        specialization: 'Psychiatry',
        experience: 12,
        img: '/Dr.nina_singh.jpg',
    },
    {
        name: 'Dr. Tom Wilson',
        specialization: 'Dermatology',
        experience: 9,
        img: '/Dr.tom_wilson.jpg',
    },
    {
        name: 'Dr. Emma Brown',
        specialization: 'Cardiology',
        experience: 15,
        img: '/Dr.emma_brown.jpg',
    },
    {
        name: 'Dr. Carlos Martinez',
        specialization: 'Neurology',
        experience: 11,
        img: '/Dr.carlos_martinez.jpg',
    },
    {
        name: 'Dr. Sophie Dubois',
        specialization: 'Pediatrics',
        experience: 8,
        img: '/Dr.sophie_dubois.jpg',
    },
    {
        name: 'Dr. Hiroshi Tanaka',
        specialization: 'Orthopedics',
        experience: 14,
        img: '/Dr.hiroshi_tanaka.jpg',
    },
    {
        name: 'Dr. Aisha Mohammed',
        specialization: 'Gynecology',
        experience: 10,
        img: '/Dr.aisha_mohammed.jpg',  
    },
    {
        name: 'Dr. James Anderson',
        specialization: 'Endocrinology',
        experience: 13,
        img: '/Dr.james_anderson.jpg',  
    },
    {
        name: 'Dr. Elena Petrova',
        specialization: 'Internal Medicine',
        experience: 12,
        img: '/Dr.elena_petrova.jpg',
    },
    {  
        name: 'Dr. Samuel Green',
        specialization: 'Ophthalmology',
        experience: 9,
        img: '/Dr.samuel_green.jpg',
    },
    {
        name: 'Dr. Olivia White',
        specialization: 'Pulmonology',
        experience: 15,
        img: '/Dr.olivia_white.jpg',
    },
    {
        name: 'Dr. Daniel Kim',
        specialization: 'Psychiatry',
        experience: 11,
        img: '/Dr.daniel_kim.jpg',
    },
    {
        name: 'Dr. Isabella Rossi',
        specialization: 'Dermatology',
        experience: 8,
        img: '/Dr.isabella_rossi.jpg',
    },
    {
        name: 'Dr. Matthew Clark',
        specialization: 'Cardiology',
        experience: 14,
        img: '/Dr.matthew_clark.jpg',   
    },
    {
        name: 'Dr. Grace Lee',
        specialization: 'Neurology',
        experience: 10,
        img: '/Dr.grace_lee.jpg',
    },
    {
        name: 'Dr. Benjamin Scott',
        specialization: 'Pediatrics',
        experience: 13,
        img: '/Dr.benjamin_scott.jpg',
    },
    {
        name: 'Dr. Chloe Wilson',
        specialization: 'Orthopedics',
        experience: 9,
        img: '/Dr.chloe_wilson.jpg',
    },
];


function DoctorsPage() {
    return (
        <div className="doctors-page-wrapper">
            <h2>Our Doctors</h2>
            <div className="doctors-grid">
                {doctorsList.map(doc => (
                    <div key={doc.name} className="doctor-card">
                        <img src={doc.img} alt={doc.name} />
                        <div className="doctor-info">
                            <h3>{doc.name}</h3>
                            <p>{doc.specialization}</p>
                            <p>{doc.experience} years experience</p>
                            <Link
                                to="/book-appointment"
                                state={{ doctor: doc }}
                                className="book-appointment-btn"
                            >
                                Book Appointment
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default DoctorsPage;
