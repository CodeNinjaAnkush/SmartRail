import { motion } from "framer-motion"

const FeatureCard = ({ title, desc }) => {
  return (

    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}

      className="bg-blue-950 p-8 rounded-2xl shadow-lg hover:scale-105 transition"
    >

      <h2 className="text-2xl font-bold text-cyan-400 mb-4">
        {title}
      </h2>

      <p className="text-gray-300">
        {desc}
      </p>

    </motion.div>

  )
}

export default FeatureCard