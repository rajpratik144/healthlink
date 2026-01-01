import React, { useState } from 'react';
import './DoctorRegistration.css';

function DoctorRegistration() {
  const [formData, setFormData] = useState({
    fullName: '',
    dob: '',
    gender: '',
    contactNumber: '',
    email: '',
    licenseNumber: '',
    licenseAuthority: '',
    licenseExpiry: '',
    experience: '',
    specialization: '',
    subSpecialization: '',
    qualifications: '',
    medicalSchool: '',
    graduationYear: '',
    workplace: '',
    workAddress: '',
    consultationFees: '',
    languagesSpoken: '',
    bio: '',
    availability: '',
    consultationTypes: {
      online: false,
      inPerson: false,
      homeVisit: false,
    },
    profilePicture: null,
    idProof: null,
    qualificationDocuments: null,
    addressProof: null,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === 'checkbox') {
      setFormData(prevData => ({
        ...prevData,
        consultationTypes: {
          ...prevData.consultationTypes,
          [name]: checked,
        }
      }));
    } else if (type === 'file') {
      setFormData(prevData => ({
        ...prevData,
        [name]: e.target.files[0]
      }));
    } else {
      setFormData(prevData => ({
        ...prevData,
        [name]: value
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add validation and submission logic here
    console.log('Doctor Registration Data:', formData);
    alert('Registration submitted (check console)');

    // Reset form
    setFormData({
      fullName: '',
      dob: '',
      gender: '',
      contactNumber: '',
      email: '',
      licenseNumber: '',
      licenseAuthority: '',
      licenseExpiry: '',
      experience: '',
      specialization: '',
      subSpecialization: '',
      qualifications: '',
      medicalSchool: '',
      graduationYear: '',
      workplace: '',
      workAddress: '',
      consultationFees: '',
      languagesSpoken: '',
      bio: '',
      availability: '',
      consultationTypes: {
        online: false,
        inPerson: false,
        homeVisit: false,
      },
      profilePicture: null,
      idProof: null,
      qualificationDocuments: null,
      addressProof: null,
    });
  };

  return (
    <div className="registration-wrapper">
      <h2>Doctor Registration</h2>
      <form onSubmit={handleSubmit}>

        <label>Full Name</label>
        <input name="fullName" type="text" value={formData.fullName} onChange={handleChange} required />

        <label>Date of Birth</label>
        <input name="dob" type="date" value={formData.dob} onChange={handleChange} required />

        <label>Gender</label>
        <select name="gender" value={formData.gender} onChange={handleChange} required >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <label>Contact Number</label>
        <input name="contactNumber" type="tel" value={formData.contactNumber} onChange={handleChange} required />

        <label>Email</label>
        <input name="email" type="email" value={formData.email} onChange={handleChange} required />

        <label>Medical License Number</label>
        <input name="licenseNumber" type="text" value={formData.licenseNumber} onChange={handleChange} required />

        <label>Issuing License Authority</label>
        <input name="licenseAuthority" type="text" value={formData.licenseAuthority} onChange={handleChange} required />

        <label>License Expiry Date</label>
        <input name="licenseExpiry" type="date" value={formData.licenseExpiry} onChange={handleChange} required />

        <label>Years of Experience</label>
        <input name="experience" type="number" min="0" value={formData.experience} onChange={handleChange} required />

        <label>Medical Specialization</label>
        <input name="specialization" type="text" value={formData.specialization} onChange={handleChange} required />

        <label>Sub-specialization (optional)</label>
        <input name="subSpecialization" type="text" value={formData.subSpecialization} onChange={handleChange} />

        <label>Qualifications</label>
        <input name="qualifications" type="text" value={formData.qualifications} onChange={handleChange} required />

        <label>Medical School / University Attended</label>
        <input name="medicalSchool" type="text" value={formData.medicalSchool} onChange={handleChange} required />

        <label>Year of Graduation</label>
        <input name="graduationYear" type="number" min="1900" max="2100" value={formData.graduationYear} onChange={handleChange} required />

        <label>Current Workplace</label>
        <input name="workplace" type="text" value={formData.workplace} onChange={handleChange} required />

        <label>Work Address</label>
        <textarea name="workAddress" value={formData.workAddress} onChange={handleChange} required />

        <label>Consultation Fees (optional)</label>
        <input name="consultationFees" type="number" min="0" value={formData.consultationFees} onChange={handleChange} />

        <label>Languages Spoken</label>
        <input name="languagesSpoken" type="text" value={formData.languagesSpoken} onChange={handleChange} required />

        <label>Brief Biography / About Me</label>
        <textarea name="bio" value={formData.bio} onChange={handleChange} required />

        <label>Availability / Working Hours</label>
        <input name="availability" type="text" value={formData.availability} onChange={handleChange} required />

        <label>Consultation Types</label>
        <div>
          <label>
            <input type="checkbox" name="online" checked={formData.consultationTypes.online} onChange={handleChange} />
            Online
          </label>
          <label>
            <input type="checkbox" name="inPerson" checked={formData.consultationTypes.inPerson} onChange={handleChange} />
            In-person
          </label>
          <label>
            <input type="checkbox" name="homeVisit" checked={formData.consultationTypes.homeVisit} onChange={handleChange} />
            Home Visit
          </label>
        </div>

        <label>Profile Picture</label>
        <input type="file" name="profilePicture" accept="image/*" onChange={handleChange} />

        <label>Identity Proof Upload</label>
        <input type="file" name="idProof" onChange={handleChange} />

        <label>Qualification Documents Upload</label>
        <input type="file" name="qualificationDocuments" onChange={handleChange} />

        <label>Proof of Address</label>
        <input type="file" name="addressProof" onChange={handleChange} />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default DoctorRegistration;
