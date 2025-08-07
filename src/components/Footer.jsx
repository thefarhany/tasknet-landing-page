import React from "react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h2 className="text-2xl font-bold mb-2">TaskNest</h2>
            <p className="text-gray-400">
              Platform manajemen tugas yang membantu Anda tetap produktif dan
              terorganisir dengan mudah.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">Navigasi</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#features" className="hover:text-white">
                  Fitur
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-white">
                  Testimoni
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white">
                  Kontak
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">Ikuti Kami</h3>
            <div className="flex justify-center md:justify-start gap-4 text-gray-400 text-xl">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                <FaTwitter />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                <FaGithub />
              </a>
            </div>
          </div>
        </div>

        <div className="text-center text-gray-500 mt-12 text-sm">
          &copy; {new Date().getFullYear()} TaskNest. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
