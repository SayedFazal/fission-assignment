import React from "react";
import { motion } from "framer-motion";

function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold text-gray-900">Fission</div>

        {/* Menu */}
        <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <li className="hover:text-blue-600 cursor-pointer transition">Home</li>
          <li className="hover:text-blue-600 cursor-pointer transition">About</li>
          <li className="hover:text-blue-600 cursor-pointer transition">Services</li>
          <li className="hover:text-blue-600 cursor-pointer transition">Contact</li>
        </ul>

        {/* CTA Button */}
        <button className="hidden md:inline-block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
          Get Started
        </button>

        {/* Mobile Menu Icon */}
        <div className="md:hidden text-gray-900 text-3xl cursor-pointer">☰</div>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="relative flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 pt-20 overflow-hidden">
      <motion.div
        className="text-center px-6 md:px-12"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        {/* Headline */}
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Crafting <span className="text-blue-600">Digital Experiences</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          We design and develop modern, responsive, and interactive websites to help brands grow online.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="mt-8 flex justify-center space-x-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-blue-700 transition">
            Get Started
          </button>
          <button className="border border-gray-400 text-gray-800 px-6 py-3 rounded-lg text-lg font-medium hover:bg-gray-100 transition">
            Learn More
          </button>
        </motion.div>
      </motion.div>

      {/* Background animation */}
      <motion.div
        className="absolute top-10 left-10 w-40 h-40 bg-blue-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30"
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
      ></motion.div>

      <motion.div
        className="absolute bottom-20 right-20 w-56 h-56 bg-purple-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30"
        animate={{ y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 8 }}
      ></motion.div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
    </>
  );
}
