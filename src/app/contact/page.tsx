"use client";
import Image from "next/image";
import React from "react";

const Contact: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h2 className="text-3xl font-bold mb-4 text-indigo-600">Contact Me</h2>
        <p className="text-lg text-gray-700 mb-6">
          Interested in working together or just want to say hello?  
          Drop me a message and I’ll get back to you as soon as possible.
        </p>
        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 border rounded-lg focus:outline-indigo-600"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-3 border rounded-lg focus:outline-indigo-600"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="p-3 border rounded-lg focus:outline-indigo-600"
          ></textarea>
          <button
            type="submit"
            className="bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition"
          >
            Send Message
          </button>
        </form>
      </div>
      <div>
        <Image
          src="/contact.jpg"
          alt="Contact illustration"
          width={500}
          height={400}
          className="rounded-xl shadow-md"
        />
      </div>
    </section>
  );
};

export default Contact;
