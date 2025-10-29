import React from "react";
import aboutImg from "../assets/images/about.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 flex flex-col md:flex-row items-center gap-12">
        {/* Bagian kiri: teks */}
        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center md:text-left">
            Tentang Saya
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Halo! Saya adalah seorang <strong>Desainer Kreatif</strong> dan{" "}
            <strong>Frontend Developer</strong> yang berfokus untuk menciptakan
            tampilan web yang indah, modern, dan responsif.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Saya suka mempelajari hal baru dalam dunia teknologi dan desain.
            Dengan kombinasi kreativitas dan logika, saya berusaha membuat
            pengalaman pengguna yang menarik dan fungsional.
          </p>
        </div>

        {/* Bagian kanan: gambar */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={aboutImg}
            alt="Tentang Saya"
            className="rounded-2xl shadow-lg w-80 h-80 object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;