import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-10 py-6 bg-white shadow-md fixed w-full top-0 z-50">
      <h1 className="text-2xl font-bold text-[#6A5ACD]">MyPortfolio</h1>
      <ul className="flex space-x-8 text-gray-700 font-medium">
        <li className="hover:text-[#6A5ACD] cursor-pointer">About</li>
        <li className="hover:text-[#6A5ACD] cursor-pointer">Skills</li>
        <li className="hover:text-[#6A5ACD] cursor-pointer">Portfolio</li>
        <li className="hover:text-[#6A5ACD] cursor-pointer">Contact</li>
      </ul>
    </nav>
  );
};

export default Navbar;
