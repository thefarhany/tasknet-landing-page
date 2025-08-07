import { motion } from "framer-motion";
import { FiMenu } from "react-icons/fi";

const Navbar = () => {
  return (
    <motion.nav
      className="bg-white shadow-md fixed top-0 left-0 px-20 w-full z-50"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto p-4 flex items-center justify-between">
        <motion.a
          className="text-2xl font-bold text-indigo-600"
          whileHover={{ scale: 1.05 }}
          href="#"
        >
          TaskNet
        </motion.a>

        <div className="hidden md:flex space-x-6 text-gray-700 font-medium">
          <a href="#features" className="hover:text-indigo-600 transition">
            Features
          </a>
          <a href="#testimonials" className="hover:text-indigo-600 transition">
            Testimoni
          </a>
          <a href="#faq" className="hover:text-indigo-600 transition">
            FAQ
          </a>
          <a href="#contact" className="hover:text-indigo-600 transition">
            Kontak
          </a>
        </div>

        <motion.a
          href="#"
          className="hidden md:inline-block bg-indigo-600 text-white px-5 py-2 rounded-full shadow hover:bg-indigo-700 transition"
          whileHover={{ scale: 1.05 }}
        >
          Coba Gratis
        </motion.a>

        <div className="md:hidden">
          <FiMenu className="text-2xl text-gray-700" />
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
