import React from "react";
import app1 from "../assets/images/portfolio1.png";
import app2 from "../assets/images/portfolio2.png";
import app3 from "../assets/images/portfolio3.png";

const projects = [
  { image: app1, title: "Runer Up Futsal", desc: "Futsal" },
  { image: app2, title: "mengikuti acara", desc: "pemilu" },
  { image: app3, title: "Mengikuti seminar", desc: "trading & Finance" },
];

function PortfolioSection() {
  return (
    <section id="portfolio" className="bg-white py-20 px-6 md:px-20">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-semibold text-gray-800 mb-10">
          Portfolio
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <div
              key={i}
              className="bg-gray-50 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
            >
              <img src={p.image} alt={p.title} className="w-full object-cover" />
              <div className="p-4 text-left">
                <h3 className="font-semibold text-gray-800">{p.title}</h3>
                <p className="text-gray-500 text-sm">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <button className="mt-10 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-2 rounded-lg hover:opacity-90 transition">
          See More Projects
        </button>
      </div>
    </section>
  );
}

export default PortfolioSection;
