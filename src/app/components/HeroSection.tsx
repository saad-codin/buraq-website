"use client"

import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-b from-black to-gray-900 text-white text-center py-20 px-4 overflow-hidden">
      {/* Decorative Background Element */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-yellow-500/20 to-transparent animate-pulse"></div>
      </div>

      {/* Subheading */}
      <p className="text-sm sm:text-base text-yellow-300 font-medium mb-4 tracking-widest uppercase animate-fade-in">
        B2C & B2B Digital Marketing, Social Media & Web Design Agency
      </p>

      {/* Main Heading with Gradient and Underline */}
      <div className="relative">
        <h1 className="text-4xl sm:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-200 animate-fade-in-up">
          Leading Digital Marketing Agency
        </h1>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>
      </div>

      {/* Description */}
      <p className="max-w-3xl mx-auto text-gray-300 text-lg sm:text-xl mb-8 animate-fade-in-up animation-delay-200">
        Our services cover everything you need to grow your brand online. Whether you want to improve your social media presence, create a stunning website, run effective PPC ads, or optimize your SEO – we can help you achieve your goals with our skills and experience.
      </p>

      {/* CTA Button with Glow Effect */}
      <button className="relative bg-gradient-to-r from-yellow-400 to-yellow-300 text-black font-semibold px-6 py-3 rounded-full transition duration-300 group overflow-hidden animate-fade-in-up animation-delay-400">
        <span className="absolute inset-0 bg-yellow-200 opacity-0 group-hover:opacity-50 transition-opacity duration-300 rounded-full"></span>
        <span className="absolute inset-0 border-2 border-yellow-500/50 rounded-full animate-pulse"></span>
        <span className="relative z-10">Speak to an Expert!</span>
      </button>

      {/* Custom Animation Styles */}
      <style jsx>{`
        .animate-fade-in {
          animation: fadeIn 1s ease-in-out;
        }

        .animate-fade-in-up {
          animation: fadeInUp 1s ease-in-out;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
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
      `}</style>
    </section>
  );
};

export default HeroSection;