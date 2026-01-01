import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './Pages/Home.jsx'
import Search from './Pages/Search.jsx'
import './App.css'
import Login from './Pages/Login.jsx'
import Signup from './Pages/Signup.jsx'
import DoctorRegistration from './Pages/DoctorRegistration.jsx'
import AppointmentBooking from './Pages/AppointmentBooking.jsx'
import DoctorsPage from './Pages/DoctorsPage.jsx'
import ContactUs from './Pages/ContactUs.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/DoctorsPage' element={<DoctorsPage />} />
        <Route path='/ContactUs' element={<ContactUs />} />
        <Route path='/Login' element={<Login />} />
        <Route path='/Signup' element={<Signup />} />
        <Route path='/DoctorRegistration' element={<DoctorRegistration />} />
        <Route path='/book-appointment' element={<AppointmentBooking />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App