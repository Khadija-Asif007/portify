"use client";
import Image from "next/image";
import React from "react";

const About: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <Image
          src="/about.jpg"
          alt="Team working"
          width={500}
          height={400}
          className="rounded-xl shadow-md"
        />
      </div>
      <div>
        <h2 className="text-3xl font-bold mb-4 text-indigo-600">About Me</h2>
        <p className="text-lg text-gray-700 mb-4">
          I am an enthusiastic learner who enjoys exploring web development and 
          building creative projects. My goal is to keep improving my skills and 
          grow step by step in the tech field.
        </p>
        <p className="text-lg text-gray-700">
          Apart from coding, I like spending time learning new ideas, 
          experimenting with designs, and exploring how technology can 
          make everyday life easier.
        </p>
      </div>
    </section>
  );
};

export default About;
