import { motion } from "framer-motion";
import { useState } from "react";
import FAQAccordion from "./FAQAccordion";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleIndex = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "Apa itu TaskNest?",
      answer:
        "TaskNest adalah aplikasi manajemen tugas yang membantu tim dalam mengatur, melacak, dan menyelesaikan pekerjaan secara efisien.",
    },
    {
      question: "Apakah TaskNest gratis?",
      answer:
        "Ya! TaskNest menyediakan versi gratis dengan fitur dasar. Anda juga dapat meng-upgrade ke versi premium untuk fitur tambahan.",
    },
    {
      question: "Apakah bisa kolaborasi dengan tim?",
      answer:
        "Tentu. Anda bisa membuat tim, mengundang anggota, dan bekerja sama dalam satu dashboard secara real-time.",
    },
    {
      question: "Apakah tersedia versi mobile?",
      answer:
        "Saat ini kami sedang mengembangkan aplikasi mobile. Anda dapat menggunakan versi web di semua perangkat.",
    },
  ];

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="container mx-auto px-20 grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <img
            src="https://illustrations.popsy.co/blue/engineer.svg"
            alt="FAQ Illustration"
            className="w-full max-w-md mx-auto"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-4">Pertanyaan Umum</h2>
          <p className="text-gray-600 mb-6">
            Berikut beberapa pertanyaan yang sering ditanyakan oleh pengguna
            TaskNest. Jika masih ada pertanyaan lainnya, silakan hubungi kami.
          </p>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <FAQAccordion
                key={index}
                faq={faq}
                isOpen={openIndex === index}
                onClick={() => toggleIndex(index)}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
