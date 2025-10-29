import React from "react";
import { Code2, Palette, Smartphone, Globe } from "lucide-react";

const skills = [
  {
    icon: <Code2 size={40} />,
    title: "Frontend Development",
    desc: "Menguasai HTML, CSS, JavaScript, dan React untuk membangun antarmuka modern.",
  },
  {
    icon: <Palette size={40} />,
    title: "UI/UX Design",
    desc: "Membuat desain antarmuka yang estetik dan ramah pengguna menggunakan Figma.",
  },
  {
    icon: <Smartphone size={40} />,
    title: "Responsive Design",
    desc: "Menjamin tampilan website tetap optimal di berbagai ukuran layar.",
  },
  {
    icon: <Globe size={40} />,
    title: "Web Optimization",
    desc: "Mengoptimalkan performa website agar cepat dan efisien.",
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Keahlian Saya
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="p-6 text-center rounded-2xl border hover:shadow-lg transition duration-300"
            >
              <div className="flex justify-center mb-4 text-purple-600">
                {skill.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{skill.title}</h3>
              <p className="text-gray-600 text-sm">{skill.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
