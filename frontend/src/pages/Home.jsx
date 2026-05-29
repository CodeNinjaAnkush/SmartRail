import Hero from "../components/Hero"
import Features from "../components/Features"
import TrainSearch from "../components/TrainSearch"
import Footer from "../components/Footer"
import DelayPrediction from "../components/DelayPrediction"
const Home = () => {
  return (

    <div className="bg-gradient-to-b from-black via-blue-950 to-black text-white overflow-hidden">

      {/* HERO SECTION */}
      <section>

        <Hero />

      </section>

      {/* FEATURES SECTION */}
      <section className="px-6 lg:px-20 py-20">

        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold">
            Why Choose
            <span className="text-cyan-400"> SmartRail?</span>
          </h2>

          <p className="text-gray-400 mt-5 text-lg max-w-3xl mx-auto">
            Experience next-generation railway journey planning with
            AI-powered features, live tracking, and smart predictions.
          </p>

        </div>

        <Features />

      </section>

      {/* TRAIN SEARCH SECTION */}
      <section className="px-6 lg:px-20 py-20 bg-white/5 backdrop-blur-md rounded-t-[60px]">

        <div className="text-center mb-14">

          <h2 className="text-5xl font-bold">
            Search
            <span className="text-cyan-400"> Trains</span>
          </h2>

          <p className="text-gray-400 mt-5 text-lg">
            Find live train schedules, timings, and platform updates instantly.
          </p>

        </div>

        <TrainSearch />

      </section>

      {/* STATS SECTION */}
      <section className="px-6 lg:px-20 py-24">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <div className="bg-white/10 backdrop-blur-lg p-10 rounded-3xl border border-cyan-500/20 shadow-xl text-center hover:scale-105 transition">

            <h1 className="text-6xl font-bold text-cyan-400">
              10M+
            </h1>

            <p className="mt-4 text-gray-300 text-lg">
              Monthly Users
            </p>

          </div>

          <div className="bg-white/10 backdrop-blur-lg p-10 rounded-3xl border border-cyan-500/20 shadow-xl text-center hover:scale-105 transition">

            <h1 className="text-6xl font-bold text-cyan-400">
              500+
            </h1>

            <p className="mt-4 text-gray-300 text-lg">
              Connected Stations
            </p>

          </div>

          <div className="bg-white/10 backdrop-blur-lg p-10 rounded-3xl border border-cyan-500/20 shadow-xl text-center hover:scale-105 transition">

            <h1 className="text-6xl font-bold text-cyan-400">
              99%
            </h1>

            <p className="mt-4 text-gray-300 text-lg">
              Prediction Accuracy
            </p>

          </div>

        </div>

      </section>

      {/* CTA SECTION */}
      <section className="px-6 lg:px-20 py-24">

        <div className="bg-gradient-to-r from-cyan-500 to-blue-700 rounded-[40px] p-12 text-center shadow-2xl">

          <h1 className="text-5xl font-bold">
            Plan Your Smart Journey Today
          </h1>

          <p className="mt-6 text-lg text-white/90 max-w-2xl mx-auto">
            Join thousands of travelers using SmartRail for
            real-time train information and smart railway planning.
          </p>

          <button className="mt-10 bg-white text-black px-10 py-4 rounded-2xl text-lg font-semibold hover:scale-105 transition">

            Get Started

          </button>

        </div>

      </section>

      {/* FOOTER */}
      <Footer />

    </div>

  )
}

export default Home