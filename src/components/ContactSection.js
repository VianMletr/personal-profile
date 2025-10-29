import React from "react";

function ContactSection() {
  return (
    <section id="contact" className="bg-purple-50 py-20 px-6 md:px-20">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-semibold text-gray-800 mb-10">
          Contact Me
        </h2>
        <div className="flex flex-col md:flex-row gap-10">
          <div className="md:w-1/2 text-left">
            <p className="text-gray-600 mb-4">
              Let’s connect and collaborate! Feel free to reach out for
              discussions, opportunities, or questions.
            </p>
            <p className="text-gray-600 mb-2">📧 vianptrmahndr@gmail.com</p>
            <p className="text-gray-600">📍 Surabaya, Indonesia</p>
          </div>
          <form className="md:w-1/2 bg-white p-6 rounded-xl shadow-md">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-gray-300 rounded-lg p-3 mb-4"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full border border-gray-300 rounded-lg p-3 mb-4"
            />
            <textarea
              placeholder="Your Message"
              rows="4"
              className="w-full border border-gray-300 rounded-lg p-3 mb-4"
            ></textarea>
            <button className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-2 rounded-lg hover:opacity-90 transition w-full">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
