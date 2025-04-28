"use client";

import React from 'react';
import Image from 'next/image';

const Tech: React.FC = () => {
  const technologies = [
    { name: "WordPress", src: "/wordpress.png" },
    { name: "React", src: "/react.png" },
    { name: "Python", src: "/python.png" },
    { name: "JavaScript", src: "/js2.png" },
    { name: "Tailwind CSS", src: "/swift.png" },
  ];

  return (
    <section className="relative bg-gradient-to-b from-black to-gray-900 py-16 px-4 sm:px-6">
      {/* Decorative Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-transparent opacity-50"></div>

      <div className="relative container mx-auto text-center">
        {/* Header */}
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 animate-fade-in-up">
          Technologies We <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-200">Work</span> With
        </h2>

        {/* Decorative Line */}
        <div className="relative w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mb-12"></div>

        {/* Slideshow Container */}
        <div className="overflow-hidden">
          <div className="flex animate-slide hover:pause-slide">
            {[...technologies, ...technologies].map((tech, index) => (
              <div key={index} className="flex items-center">
                {/* Logo */}
                <div className="flex-shrink-0 w-24 md:w-32 mx-4 md:mx-8 opacity-70 hover:opacity-100 transition-all duration-300">
                  <Image
                    src={tech.src}
                    alt={tech.name}
                    width={80}
                    height={80}
                    className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                {/* Dashed Line (not added after the last logo) */}
                {index < technologies.length * 2 - 1 && (
                  <div className="w-8 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent dashed-line"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Custom Animation Styles */}
      <style jsx>{`
        .animate-fade-in {
          animation: fadeIn 1s ease-in-out;
        }

        .animate-fade-in-up {
          animation: fadeInUp 1s ease-in-out;
        }

        .animate-slide {
          display: flex;
          animation: slide 20s linear infinite;
        }

        .hover\:pause-slide:hover {
          animation-play-state: paused;
        }

        .dashed-line {
          background-image: linear-gradient(
            to right,
            transparent 30%,
            rgba(255, 215, 0, 0.5) 50%
          );
          background-size: 16px 1px;
          background-repeat: repeat-x;
        }

        @keyframes fadeIn {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @media (max-width: 640px) {
          .animate-slide {
            animation: slide 15s linear infinite; /* Faster on mobile for better UX */
          }

          .dashed-line {
            width: 4px; /* Smaller dash length on mobile */
            background-size: 8px 1px; /* Smaller dash pattern on mobile */
          }
        }
      `}</style>
    </section>
  );
};

export default Tech;