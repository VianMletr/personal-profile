import React from "react";
import profile from "../assets/images/profile.jpg"; // pastikan file ini ada

function Header() {
  return (
    <section className="bg-gradient-to-r from-purple-100 to-pink-100 py-20 px-6 md:px-16 flex flex-col-reverse md:flex-row items-center justify-between">
      {/* Kiri: Text */}
      <div className="text-center md:text-left space-y-4 max-w-xl">
        <p className="text-lg text-gray-700">Hello, I’m</p>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          Creative Designer <br /> & Frontend Developer
        </h1>
        <p className="text-gray-600 max-w-md">
          I build beautiful and functional interfaces for the web.
        </p>

        {/* Tombol */}
        <div className="flex gap-4 justify-center md:justify-start pt-4">
          <button className="bg-purple-500 text-white px-6 py-2 rounded-lg hover:bg-purple-600 transition">
            Hire Me
          </button>
          <button className="border border-purple-500 text-purple-500 px-6 py-2 rounded-lg hover:bg-purple-500 hover:text-white transition">
            Download CV
          </button>
        </div>
      </div>

      {/* Kanan: Gambar */}
      <div className="mb-8 md:mb-0">
        <img
          src={profile}
          alt="Profile"
          className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover border-4 border-purple-400 shadow-lg"
        />
      </div>
    </section>
  );
}

export default Header;
