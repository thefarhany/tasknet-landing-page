import { motion } from "framer-motion";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Wijaya",
      role: "Founder @BizCoach",
      message:
        "TaskNest benar-benar membantu saya mengatur tim dengan efisien. Interface-nya simpel dan responsif!",
      avatar: "https://i.pravatar.cc/100?img=1",
    },
    {
      name: "Andi Saputra",
      role: "Project Manager @Kreativ",
      message:
        "Kami pakai TaskNest untuk kolaborasi antar divisi, dan hasilnya luar biasa. Sangat direkomendasikan!",
      avatar: "https://i.pravatar.cc/100?img=2",
    },
    {
      name: "Maya Rizky",
      role: "Freelance Designer",
      message:
        "Sebagai freelancer, TaskNest bikin saya lebih fokus dan produktif. Fitur checklist & reminder-nya mantap.",
      avatar: "https://i.pravatar.cc/100?img=3",
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="container mx-auto px-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Apa Kata Mereka</h2>
        <p className="text-gray-600 mb-12">
          Beberapa pengguna TaskNest yang telah merasakan manfaatnya
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testi, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-all duration-300"
            >
              <img
                src={testi.avatar}
                alt={testi.name}
                className="text-center mx-auto rounded-full"
              />
              <h4 className="text-lg font-semibold">{testi.name}</h4>
              <p className="text-sm text-gray-500 mb-3">{testi.role}</p>
              <p className="text-gray-700 text-sm italic">“{testi.message}”</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
