"use client";

import React from 'react';
import { FaCogs, FaDollarSign, FaUser, FaClock } from 'react-icons/fa';

interface Reason {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const Choose: React.FC = () => {
  const reasons: Reason[] = [
    {
      icon: <FaCogs className="text-yellow-400 text-4xl mb-4" />,
      title: "Reliable Service",
      description: "We offer reliable service with a seamless, efficient, and exceptional experience tailored to your needs.",
    },
    {
      icon: <FaDollarSign className="text-yellow-400 text-4xl mb-4" />,
      title: "Affordable Pricing",
      description: "We deliver quality with affordable pricing, ensuring maximum value for your investment.",
    },
    {
      icon: <FaUser className="text-yellow-400 text-4xl mb-4" />,
      title: "Customer Support",
      description: "Our 24/7 support teams are ready to assist you with any queries, ensuring your success.",
    },
    {
      icon: <FaClock className="text-yellow-400 text-4xl mb-4" />,
      title: "Swift Delivery",
      description: "We ensure timely and high-quality delivery of projects to keep your business on track.",
    },
  ];

  return (
    <section className="relative bg-gradient-to-b from-black to-gray-900 py-16 px-4 sm:px-6">
      {/* Decorative Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-transparent opacity-50"></div>

      <div className="relative container mx-auto text-center">
        {/* Header */}
        <h2 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in-up">
          Why <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-200">Choose</span> Us?
        </h2>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-300 mb-12 animate-fade-in-up animation-delay-200">
          We deliver innovation, reliability, and tailored solutions for your business needs.
        </p>

        {/* Grid of Reasons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-gray-900 text-white p-6 rounded-lg shadow-xl border border-yellow-500/20 hover:border-yellow-500 transition-all duration-300 transform hover:scale-105 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {reason.icon}
              <h3 className="text-xl font-semibold text-yellow-400 mb-2">{reason.title}</h3>
              <p className="text-gray-300 text-sm md:text-base">{reason.description}</p>
            </div>
          ))}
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

        .animation-delay-200 {
          animation-delay: 0.2s;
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

export default Choose;