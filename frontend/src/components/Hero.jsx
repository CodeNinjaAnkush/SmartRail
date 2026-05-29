import { motion } from "framer-motion"

const Hero = () => {
  return (
    <section className="min-h-screen bg-gradient-to-r from-blue-950 to-black text-white flex flex-col lg:flex-row items-center justify-between px-8 lg:px-20 py-16">

      {/* Left Content */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="max-w-2xl"
      >

        <h1 className="text-5xl lg:text-7xl font-bold leading-tight">

          Smart
          <span className="text-cyan-400">Rail</span>

          <br />

          Railway Journey
          <br />

          Planning

        </h1>

        <p className="mt-6 text-lg text-gray-300">
          Live train tracking, AI-based delay prediction,
          smart route planning and railway updates in one platform.
        </p>

        <div className="mt-8 flex flex-wrap gap-5">

          <button className="bg-cyan-500 hover:bg-cyan-600 transition px-8 py-4 rounded-xl font-semibold">
            Search Train
          </button>

          <button className="border border-cyan-400 hover:bg-cyan-400 hover:text-black transition px-8 py-4 rounded-xl font-semibold">
            Learn More
          </button>

        </div>

      </motion.div>

      {/* Right Image */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="mt-14 lg:mt-0"
      >

        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
          alt="Train"
          className="w-[350px] lg:w-[550px] rounded-3xl shadow-2xl"
        />

      </motion.div>

    </section>
  )
}

export default Hero