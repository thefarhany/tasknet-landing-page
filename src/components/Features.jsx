import { motion } from "framer-motion";
import React from "react";
import {
  FaBell,
  FaBrain,
  FaCalendarAlt,
  FaChartLine,
  FaCloud,
  FaUsers,
} from "react-icons/fa";

const Features = () => {
  const features = [
    {
      icon: <FaBrain className="text-indigo-600 text-4xl mb-4" />,
      title: "Smart Task Management",
      desc: "Buat, kelola, dan prioritas tugas harian dengan mudah.",
    },
    {
      icon: <FaUsers className="text-indigo-600 text-4xl mb-4" />,
      title: "Team Collaboration",
      desc: "Berbagi tugas dan update dengan rekan tim.",
    },
    {
      icon: <FaCalendarAlt className="text-indigo-600 text-4xl mb-4" />,
      title: "Kalender Terintegrasi",
      desc: "Lihat semua tugas di tampilan kalender.",
    },
    {
      icon: <FaBell className="text-indigo-600 text-4xl mb-4" />,
      title: "Notifikasi & Reminder",
      desc: "Tidak ada tugas yang terlewat dengan pengingat otomatis.",
    },
    {
      icon: <FaChartLine className="text-indigo-600 text-4xl mb-4" />,
      title: "Progress Tracker",
      desc: "Pantau progress tugas dan produktivitas harian.",
    },
    {
      icon: <FaCloud className="text-indigo-600 text-4xl mb-4" />,
      title: "Sinkronisasi Cloud",
      desc: "Data aman dan bisa diakses kapan saja.",
    },
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="container mx-auto px-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Fitur Unggulan TaskNet
          </h2>
          <p className="text-gray-600">
            Kami menyediakan fitur lengkap untuk mendukung produktivitas Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.2 }}
            >
              <div className="flex flex-col items-center text-center">
                {feature.icon}
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
