import { motion } from "framer-motion";
export function StatCard({ value, label }) {
  return (
    <motion.div
      className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center justify-center text-center"
      whileHover={{ y: -5, boxShadow: "0 10px 30px -5px rgba(0, 0, 0, 0.1)" }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* <div className="text-blue-500 mb-4">{icon}</div> */}
      <div className="text-4xl text-[#2973B2] font-bold mb-2">{value}</div>
      <div className="text-gray-600">{label}</div>
    </motion.div>
  );
}