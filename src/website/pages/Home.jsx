import React from 'react'
import {
  FaUserMd, FaSearch, FaPlay, FaSyringe,
  FaAmbulance, FaHospitalAlt, FaHeartbeat, FaXRay, FaUserNurse,
  FaStethoscope, FaProcedures, FaCheckCircle
} from "react-icons/fa";
import doctor from "../../assets/IMG/d_image.png"
import img1 from "../../assets/IMG/img1.webp"
import img2 from "../../assets/IMG/img2.webp"
import img3 from "../../assets/IMG/img3.webp"
import img4 from "../../assets/IMG/img4.webp"
import img5 from "../../assets/IMG/img5.webp"
import img6 from "../../assets/IMG/img6.webp"
import img7 from "../../assets/IMG/img7.webp"
import img8 from "../../assets/IMG/img8.webp"
import img9 from "../../assets/IMG/operationIMG.webp"
import operation from "../../assets/IMG/operationIMG.webp"
import InfiniteSlider from './InfiniteSlider';
import TestemonialSlider from './TestemonialSlider';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion"




export default function Home() {

  const services = [
    {
      icon: <FaHeartbeat className="text-4xl text-teal-600" />,
      title: "Cardiology",
      desc: "Expert heart care with modern equipment and 24/7 monitoring.",
    },
    {
      icon: <FaXRay className="text-4xl text-teal-600" />,
      title: "Radiology",
      desc: "Advanced imaging and diagnostic services with quick results.",
    },
    {
      icon: <FaUserNurse className="text-4xl text-teal-600" />,
      title: "Nursing Care",
      desc: "Compassionate and professional nursing staff always available.",
    },
    {
      icon: <FaStethoscope className="text-4xl text-teal-600" />,
      title: "General Medicine",
      desc: "Comprehensive healthcare solutions for all age groups.",
    },
    {
      icon: <FaProcedures className="text-4xl text-teal-600" />,
      title: "Emergency Ward",
      desc: "Quick response and life-saving treatment for emergencies.",
    },
    {
      icon: <FaAmbulance className="text-4xl text-teal-600" />,
      title: "24/7 Ambulance",
      desc: "Fast and reliable ambulance services anytime, anywhere.",
    },
  ];

  const points = [
    "Comprehensive insurance support and guidance",
    "Easy billing process with transparency",
    "24/7 assistance for queries",
    "Support for multiple insurance providers",
    "Quick and hassle-free claim settlement",
  ];

  const teamMembers = [
    {
      name: "Dr. John Stone",
      role: "Cardiac Specialist",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Dr. Bella Adanya",
      role: "Gynecologist",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Dr. Pulok",
      role: "Neurologist",
      image: "https://randomuser.me/api/portraits/men/65.jpg",
    },
  ];

  const galleryImages = [
    img1,
    img2,
    img3,
    img4,
    img5,
    img6,
    img7,
    img8,
    img9

  ];

  const HandleBook = (e)=>{
    e.preventDefault()
    const name = e.target.name.value 
    const email = e.target.email.value 
    const phone = e.target.phone.value 
    const service = e.target.service.value 

    if(name && email && phone && service){
      alert("Your Booking Is confirmed, We will connect You Soon")
      e.target.reset()
    }else{
      alert("All fields are required")
    }
  }

  return (
    <>
      {/* home section start */}
      <section id="home" className="w-full bg-gradient-to-r from-cyan-50 to-[#14B8A6] pt-40 md:pb-20 pb-20">
        <div className="max-w-6xl mx-auto  grid md:grid-cols-2 items-center gap-10">

          {/* Left Content */}
          <div className="space-y-6 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Exceptional Care,{" "}
              <span className="text-cyan-600">Every Time</span>
            </h1>
            <p className="text-gray-600 text-lg">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Vitae et varius sagittis dignissim malesuada nisl sed.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center sm:justify-start gap-4">
              <button className="bg-cyan-600 text-white px-6 py-3 rounded-md shadow hover:bg-cyan-700 transition">
                Learn More
              </button>
              <button className="flex items-center gap-2 border border-gray-300 px-6 py-3 rounded-md shadow hover:bg-gray-100 transition">
                <FaSearch /> Find Doctor
              </button>
            </div>

            {/* Avatars + Stats */}
            <div className="flex items-center justify-center md:justify-start gap-4 mt-6">
              <div className="flex -space-x-3">
                <img
                  className="w-10 h-10 rounded-full border-2 border-white"
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  alt="user"
                />
                <img
                  className="w-10 h-10 rounded-full border-2 border-white"
                  src="https://randomuser.me/api/portraits/men/45.jpg"
                  alt="user"
                />
                <img
                  className="w-10 h-10 rounded-full border-2 border-white"
                  src="https://randomuser.me/api/portraits/women/46.jpg"
                  alt="user"
                />
                <img
                  className="w-10 h-10 rounded-full border-2 border-white"
                  src="https://randomuser.me/api/portraits/men/47.jpg"
                  alt="user"
                />
              </div>
              <p className="text-gray-600">
                <span className="font-bold">95k+</span> Join in already
              </p>
            </div>
          </div>

          {/* Right Image Section */}
          <div className="relative flex justify-center md:justify-end">
            <div className="bg-cyan-600 py-5  rounded-full ">
              <img
                src={doctor}
                alt="doctor"
                className="scale-110 h-96 mr-20 object-cover rounded-lg"
              />
            </div>

            {/* Video Play Button */}
            <button className="absolute animate-bounce bottom-6 right-6 flex items-center gap-2 bg-white shadow-md px-4 py-2 rounded-full hover:bg-gray-100 transition">
              <FaPlay className="text-cyan-600" /> Contact Doctor
            </button>
          </div>
        </div>
      </section>
      {/* home section end */}

      {/* boooking section start */}
      <section className="bg-teal-500 py-16  text-center text-white">
        <div className="max-w-6xl md:px-0 sm:px-3 px-2 mx-auto">
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Easily Book Your Doctor
          </h2>
          <p className="text-teal-100 max-w-2xl mx-auto mb-12">
            Lorem ipsum dolor sit amet consectetur. Deserunt porta libero nisl
            elementum sit.
          </p>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="bg-transparent rounded-lg p-6 group hover:bg-white hover:text-teal-600 transition cursor-pointer">
              <div className="flex justify-center mb-4">
                <FaSyringe className="text-5xl" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Vaccination</h3>
              <p className="text-sm text-teal-100 group-hover:text-gray-500">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>

            {/* Card 2 (Highlighted) */}
            <div className="bg-white text-teal-600 rounded-lg shadow-lg p-6 transition cursor-pointer">
              <div className="flex justify-center mb-4">
                <FaAmbulance className="text-5xl" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Emergency</h3>
              <p className="text-sm text-gray-600">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-transparent rounded-lg p-6 group hover:bg-white hover:text-teal-600 transition cursor-pointer">
              <div className="flex justify-center mb-4">
                <FaHospitalAlt className="text-5xl" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Medical Center</h3>
              <p className="text-sm text-teal-100 group-hover:text-gray-500">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-transparent rounded-lg p-6 group hover:bg-white hover:text-teal-600 transition cursor-pointer">
              <div className="flex justify-center mb-4">
                <FaUserMd className="text-5xl" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Doctor Specialist</h3>
              <p className="text-sm text-teal-100 group-hover:text-gray-500">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* boooking section end */}

      {/* service section start */}
      <section id="service" className="bg-gray-50 md:py-16 sm:py-12 py-10">
        <div className="max-w-6xl md:px-0 sm:px-4 px-2 mx-auto text-center">
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Our Hospital <span className="text-teal-600">Services</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12">
            We provide world-class healthcare services with modern facilities and
            expert medical staff, ensuring patient well-being at every step.
          </p>

          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white shadow-md rounded-lg p-6 hover:shadow-xl transition"
              >
                <div className="flex justify-center mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* service section end */}

      {/*slider start  */}
      <InfiniteSlider />
      {/*slider end  */}

      {/* billing section staat */}
      <section id="about" className="py-16  bg-white">
        <div className="max-w-6xl md:px-0 sm:px-4 px-2 mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-14">

          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <img
              src={operation}
              alt="Hospital Billing"
              className="rounded-xl md:h-96 h-60 border-4 border-teal-500 shadow-lg"
            />
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              <span className="text-teal-600">Health Insurance</span> and Billing Information
            </h2>

            <ul className="space-y-3 mb-6">
              {points.map((point, index) => (
                <li key={index} className="flex items-start gap-3 text-gray-700">
                  <FaCheckCircle className="text-teal-600 mt-1" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <button className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg shadow-md transition">
              Learn More
            </button>
          </motion.div>
        </div>
      </section>
      {/* billing section end */}

      {/* testemonials start */}
      <TestemonialSlider />
      {/* testemonials end */}

      {/* gallery section start */}
      <section className="md:py-12 sm:py-12 py-10 bg-gray-50">
        <div className="max-w-6xl mx-auto md:px-0 sm:px-4 px-2">
          {/* Heading */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our <span className="text-teal-500">Gallery</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A glimpse of our hospital facilities, doctors, and services for our patients.
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {galleryImages.map((src, index) => (
              <div
                key={index}
                className="relative group overflow-hidden rounded-xl shadow-lg"
              >
                <img
                  src={src}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                  <p className="text-white text-lg font-semibold">View More</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* gallery section end */}

      {/*team section start   */}
      <section id="team" className="md:py-10 sm:py-12 py-10 bg-white">
        <div className="max-w-6xl mx-auto md:px-6 sm:px-4 px-2 text-center">
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Meet <span className="text-teal-500">Our Team</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus nec
            arcu ut augue tincidunt volutpat. Sed nec mauris sit amet lorem.
          </p>

          {/* Team Grid */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-gradient-to-b from-teal-400 to-teal-500 text-white rounded-xl shadow-lg p-6 flex flex-col items-center"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 object-cover rounded-full border-4 border-white mb-4"
                />
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="text-sm opacity-80">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/*team section end  */}

      {/* contact sectio start */}
      <section id='contact' className="md:py-16 sm:py-12 py-8 bg-gray-50">
        <div className="max-w-6xl mx-auto md:px-0 sm:px-4 px-2 grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: false, amount: 0.3 }}
            className="bg-white md:p-8 sm:p-4 p-3 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">
              Book a <span className="text-teal-500">Service</span>
            </h2>
            <form className="space-y-4" onSubmit={HandleBook} >
              <div>
                <label className="block text-gray-600 mb-2">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  name="name"
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-teal-400 outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-600 mb-2">Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  name="email"
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-teal-400 outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-600 mb-2">Phone</label>
                <input
                  type="text"
                  name="phone"
                  placeholder="Enter your phone number"
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-teal-400 outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-600 mb-2">Select Service</label>
                <select name="service" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-teal-400 outline-none">
                  <option>General Checkup</option>
                  <option>Emergency Care</option>
                  <option>Specialist Consultation</option>
                  <option>Lab Test</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full bg-teal-500 text-white py-3 rounded-lg hover:bg-teal-600 transition"
              >
                Book Appointment
              </button>
            </form>
          </motion.div>

          {/* Hospital Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: false, amount: 0.3 }}
            className="flex flex-col justify-center bg-white md:p-8 sm:p-4 p-3 rounded-xl shadow-lg">
            <h2 className="text-3xl  animate-bounce font-bold mb-6 text-gray-800">
              Contact <span className="text-teal-500">Us</span>
            </h2>
            <p className="text-gray-600 mb-4">
              Reach out to us for any inquiries, appointments, or emergencies.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-700">
                <FaMapMarkerAlt className="text-teal-500 text-xl" />
                123 HealthCare Street, Dholpur, Rajasthan
              </li>
              <li className="flex items-center gap-3 text-gray-700">
                <FaPhoneAlt className="text-teal-500 text-xl" />
                +91 98765 43210
              </li>
              <li className="flex items-center gap-3 text-gray-700">
                <FaEnvelope className="text-teal-500 text-xl" />
                contact@healthcare.com
              </li>
            </ul>
          </motion.div>
        </div>
      </section>
      {/* contact sectio end */}
    </>
  )
}
