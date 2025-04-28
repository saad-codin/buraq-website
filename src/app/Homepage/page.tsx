"use client";

import React from 'react';
import Image from 'next/image';

interface Service {
  title: string;
  description: string;
  technologies: string[];
}

// About Section Component
const AboutSection: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-b from-black to-gray-900 py-16 px-4 sm:px-6">
      {/* Decorative Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-transparent opacity-50"></div>

      <div className="relative container mx-auto flex flex-col lg:flex-row items-center gap-8">
        {/* Left Side: Text Content */}
        <div className="lg:w-1/2 text-white animate-fade-in-up">
          <h2 className="text-blue-400 text-sm font-semibold mb-2">About Buraq</h2>
          <h1 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-4">
            Journey Leading Software Development Partner
          </h1>
          <div className="flex items-center mb-4">
            <div className="bg-gradient-to-r from-yellow-400 to-yellow-300 text-black px-4 py-2 rounded-lg font-bold text-lg mr-4">
              <span className="block text-2xl">4</span>
              Years Experience
            </div>
          </div>
          <p className="text-gray-300 mb-6 max-w-lg">
            Buraq is a leading software development company specializing in web and mobile solutions tailored to your business needs. We combine innovation and user-centric digital experiences with scalable technology. Our mission is to empower businesses to thrive in the digital era through cutting-edge technology.
          </p>
          <a
            href="#"
            className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-300 text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-200 transition duration-300"
          >
            Learn More About
          </a>
        </div>

        {/* Right Side: Image */}
        <div className="lg:w-1/2 flex justify-center animate-fade-in-up animation-delay-200">
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            <Image
              src="/work.png"
              alt="Team working together"
              layout="fill"
              objectFit="cover"
              className="rounded-full border-4 border-yellow-500/20 hover:border-yellow-500 transition-all duration-300"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const Header: React.FC = () => {
  return (
    <header className="relative text-white text-center py-16">
      {/* Decorative Background Ribbon */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-64 h-12 bg-gradient-to-r from-yellow-500/20 to-transparent -skew-x-12 animate-fade-in"></div>
      
      {/* Content */}
      <div className="relative">
        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-200 animate-fade-in-up">
          Our Services
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-gray-300 animate-fade-in-up animation-delay-200">
          Explore a diverse range of services designed to bring your ideas to life and empower your business with cutting-edge solutions.
        </p>
      </div>
    </header>
  );
};

const ServiceCard: React.FC<Service> = ({ title, description, technologies }) => {
  return (
    <div className="relative bg-gray-900 text-white p-6 rounded-lg shadow-xl border border-yellow-500/20 hover:border-yellow-500 transition-all duration-300 transform hover:scale-105 animate-fade-in-up">
      <h2 className="text-xl md:text-2xl font-semibold text-yellow-400">{title}</h2>
      <p className="mt-4 text-gray-300 text-sm md:text-base">{description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {technologies.map((tech, index) => (
          <span
            key={index}
            className="bg-yellow-500/20 text-yellow-300 text-xs font-medium px-3 py-1 rounded-full border border-yellow-500/50"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};

const HomePage: React.FC = () => {
  const services: Service[] = [
    {
      title: "Custom Management System",
      description:
        "Empowering your projects with expert precision and creativity, we deliver tailored solutions and seamless execution to maximize efficiency and meet your business needs.",
      technologies: ["WordPress", "Shopify", "Webflow"],
    },
    {
      title: "UI/UX Design",
      description:
        "We turn your ideas into eye-catching designs, with a focus on user-friendly interfaces that users love. This not only connects with your audience but also enhances how people see your brand.",
      technologies: ["Figma", "Adobe XD"],
    },
    {
      title: "Mobile Development",
      description:
        "We use Flutter to create high-performance, cross-platform mobile apps that work seamlessly on all devices. Our scalable and flexible solutions cater to industries of all sizes, from startups to enterprises.",
      technologies: ["Flutter", "React Native"],
    },
    {
      title: "Front-end Development",
      description:
        "We craft visually stunning, responsive front-end solutions with intuitive interfaces, delivering seamless experiences and flawless performance across all devices.",
      technologies: ["React js", "Next js", "Angular js", "Vue js"],
    },
    {
      title: "Back-end Development",
      description:
        "We build robust, secure, and scalable back-end systems that ensure seamless performance and data handling, empowering businesses to grow and adapt with the latest technologies.",
      technologies: ["Node js", "Laravel", "Django"],
    },
    {
      title: "Digital Marketing",
      description:
        "Boost your online presence with our smart digital marketing plans. We enhance visibility and engagement, attracting more customers to your brand and driving business growth in the digital landscape.",
      technologies: ["SEO"],
    },
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Add the About Section at the Top */}
      <AboutSection />
      <Header />
      <main className="container mx-auto py-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
              technologies={service.technologies}
            />
          ))}
        </div>
      </main>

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
    </div>
  );
};

export default HomePage;