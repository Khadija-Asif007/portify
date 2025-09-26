"use client";
import Image from "next/image";
import React from "react";

const Home: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h2 className="text-4xl font-bold mb-4 text-indigo-600">Hi, I'm Khadija 👋</h2>
        <p className="text-lg text-gray-700 mb-6">
          I am a passionate web developer specializing in building modern, 
          responsive, and user-friendly web applications. My focus is on 
          creating digital experiences that make an impact.
        </p>
        <a
          href="/contact"
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg shadow hover:bg-indigo-700 transition"
        >
          Get in Touch
        </a>
      </div>
      <div>
        <Image
          src="/home.jpg"
          alt="Profile picture"
          width={500}
          height={500}
          className="rounded-2xl shadow-lg"
        />
      </div>
    </section>
  );
};

export default Home;
