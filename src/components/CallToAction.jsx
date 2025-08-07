import { motion } from "framer-motion";

const CallToAction = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="container mx-auto px-4 text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Tingkatkan Produktivitas Tim Anda Sekarang!
        </h2>
        <p className="text-lg mb-8">
          Daftar gratis dan nikmati kemudahan kolaborasi dengan TaskNest.
        </p>
        <a
          href="#"
          className="inline-block bg-white text-indigo-600 hover:bg-gray-100 font-semibold px-8 py-3 rounded-full transition"
        >
          Coba Gratis Sekarang
        </a>
      </motion.div>
    </section>
  );
};

export default CallToAction;
