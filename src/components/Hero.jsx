import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="pt-24 pb-16 bg-gray-50">
      <div className="container mx-auto px-10 md:px-20 flex flex-col-reverse md:flex-row items-center gap-10">
        <motion.div
          className="flex-1 text-center md:text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-4xl font-bold text-gray-800 leading-tight mb-4">
            Atur Tugasmu Lebih Mudah dengan{" "}
            <span className="text-indigo-600">TaskNest</span>
          </h1>
          <p className="text-gray-600 mb-6">
            TaskNest adalah aplikasi manajemen tugas yang dirancang untuk
            membantu tim dan individu bekerja lebih produktif.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#cta"
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg shadow hover:bg-indigo-700 transition"
            >
              Coba Sekarang
            </a>
            <a
              href="#features"
              className="text-indigo-600 hover:underline flex items-center justify-center"
            >
              <FaCheckCircle className="mr-2" />
              Lihat Fitur
            </a>
          </div>
        </motion.div>

        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <img
            src="https://illustrations.popsy.co/blue/home-office.svg"
            alt="Ilustrasi manajemen tugas"
            className="w-full max-w-md mx-auto"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
