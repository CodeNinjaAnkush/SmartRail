import { motion } from "framer-motion"

const DelayPrediction = () => {
  return (
    <section className="bg-[#071028] text-white py-20 px-6">

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <p className="text-cyan-400 font-semibold mb-3">
            AI Powered Feature
          </p>

          <h1 className="text-5xl font-bold leading-tight">
            AI Delay
            <span className="text-cyan-400"> Prediction</span>
          </h1>

          <p className="text-gray-300 mt-6 text-lg leading-8">
            Predict train delays using advanced Machine Learning
            models trained on railway traffic, weather,
            historical delays, and live train movement.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-5">

            <div className="bg-[#0f172a] p-5 rounded-2xl border border-cyan-500">
              <h2 className="text-3xl font-bold text-cyan-400">
                95%
              </h2>

              <p className="text-gray-300 mt-2">
                Prediction Accuracy
              </p>
            </div>

            <div className="bg-[#0f172a] p-5 rounded-2xl border border-cyan-500">
              <h2 className="text-3xl font-bold text-cyan-400">
                Live
              </h2>

              <p className="text-gray-300 mt-2">
                Real-Time Tracking
              </p>
            </div>

          </div>

          <button className="mt-10 bg-cyan-500 hover:bg-cyan-600 transition px-8 py-4 rounded-xl text-lg font-semibold">
            Predict Delay
          </button>

        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >

          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
            alt="AI Train"
            className="rounded-3xl shadow-2xl w-full max-w-lg"
          />

        </motion.div>

      </div>

    </section>
  )
}

export default DelayPrediction