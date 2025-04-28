"use client"
import Image from 'next/image';
import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaEnvelope } from 'react-icons/fa';

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-gradient-to-t from-black to-gray-900 text-white px-6 py-12">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-yellow-500/20 to-transparent animate-pulse"></div>
      </div>

      {/* Top section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 border-b border-yellow-500/20 pb-8">
        {/* Logo & description */}
        <div className="animate-fade-in-up">
              <Image
                      src="/logo.png"
                      alt="Buraq Logo"
                      width={100}
                      height={100}
                      className="sm:w-32 sm:h-32 w-24 h-24 object-contain hover:drop-shadow-[0_0_8px_rgba(234,179,8,0.5)] transition-all duration-300"
                      priority
                    />
          <p className="text-gray-300 text-sm mb-4">
            We are present across the USA, Asia, and Europe, enabling us to serve clients on a global scale.
          </p>
          <div className="flex space-x-4 mt-4">
            <a href="#" className="hover:text-yellow-400 transition duration-300 transform hover:scale-110">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-yellow-400 transition duration-300 transform hover:scale-110">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-yellow-400 transition duration-300 transform hover:scale-110">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-yellow-400 transition duration-300 transform hover:scale-110">
              <FaLinkedinIn />
            </a>
            <a href="#" className="hover:text-yellow-400 transition duration-300 transform hover:scale-110">
              <FaEnvelope />
            </a>
          </div>
        </div>

        {/* Asia Office */}
        <div className="animate-fade-in-up animation-delay-200">
          <h3 className="font-bold text-yellow-400 mb-2">Asia Office</h3>
          <p className="text-sm text-gray-300">
            12-D (CCA)<br />
            Phase 5, DHA<br />
            Lahore, 54000<br />
            Pakistan
          </p>
        </div>

        {/* UK Office */}
        <div className="animate-fade-in-up animation-delay-400">
          <h3 className="font-bold text-yellow-400 mb-2">UK Office</h3>
          <p className="text-sm text-gray-300">
            87 Woodhouse Road, North<br />
            Finchley, England N12 9EX,<br />
            Great Britain
          </p>
        </div>

        {/* Europe Office */}
        <div className="animate-fade-in-up animation-delay-600">
          <h3 className="font-bold text-yellow-400 mb-2">Europe Office</h3>
          <p className="text-sm text-gray-300">
            R. 5 de Outubro 31,<br />
            2790-049 Carnaxide,<br />
            Lisbon, Portugal
          </p>
        </div>
      </div>

      {/* Bottom links */}
      <div className="max-w-7xl mx-auto mt-6 flex flex-wrap justify-center items-center gap-4 text-sm text-gray-400 animate-fade-in-up animation-delay-800">
        {["About", "Careers", "Privacy Policy", "Terms of Service", "Disclaimer", "Contact"].map((link, index) => (
          <a
            key={index}
            href="#"
            className="relative group hover:text-yellow-400 transition duration-300"
          >
            {link}
            <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
          </a>
        ))}
      </div>

      {/* Custom Animation Styles */}
      <style jsx>{`
        .animate-fade-in-up {
          animation: fadeInUp 1s ease-in-out;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
        }

        .animation-delay-600 {
          animation-delay: 0.6s;
        }

        .animation-delay-800 {
          animation-delay: 0.8s;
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
    </footer>
  );
};

export default Footer;