import React from 'react'
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaChevronUp } from "react-icons/fa";

export default function Footer() {
  return (
    <>
      <footer className="bg-teal-900 text-white py-12">
        <div className="max-w-6xl mx-auto md:px-6 sm:px-4 px-3 grid md:grid-cols-5 gap-10">

          {/* Logo and Socials */}
          <div>
            <h2 className="text-2xl font-bold mb-4">HealthCare</h2>
            <p className="text-gray-300 text-sm mb-4">Together Better Care</p>
            <div className="flex space-x-4">
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full bg-white text-teal-900 hover:bg-teal-700 hover:text-white transition">
                <FaFacebookF />
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full bg-white text-teal-900 hover:bg-teal-700 hover:text-white transition">
                <FaTwitter />
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full bg-white text-teal-900 hover:bg-teal-700 hover:text-white transition">
                <FaLinkedinIn />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="hover:text-white">Dentistry</li>
              <li className="hover:text-white">Cardiology</li>
              <li className="hover:text-white">Neurology</li>
              <li className="hover:text-white">Orthopedics</li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="hover:text-white">Our Doctors</li>
              <li className="hover:text-white">Appointment</li>
              <li className="hover:text-white">Emergency</li>
              <li className="hover:text-white">Health Tips</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="hover:text-white">FAQs</li>
              <li className="hover:text-white">Privacy Policy</li>
              <li className="hover:text-white">Terms & Conditions</li>
              <li className="hover:text-white">Help Center</li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li className="flex items-center gap-2">
                <FaMapMarkerAlt /> 123 Main Street, Dholpur, India
              </li>
              <li className="flex items-center gap-2">
                <FaPhoneAlt /> +91 9876543210
              </li>
              <li className="flex items-center gap-2">
                <FaEnvelope /> info@healthcare.com
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm">
          © 2025 HealthCare. All rights reserved.
          <div onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className=' z-[999] fixed md:bottom-5 sm:bottom-4 bottom-2 md:right-10 sm:right-4 right-2 bg-[#28a091] md:p-4 sm:p-3 p-2 text-white text-xl rounded-full' >
            <FaChevronUp />
          </div>
        </div>
      </footer>
    </>
  )
}
