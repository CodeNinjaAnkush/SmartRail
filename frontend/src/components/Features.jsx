import FeatureCard from "./FeatureCard"

const Features = () => {
  return (
    <section className="px-10 py-20">

      <h1 className="text-5xl font-bold text-center mb-16">
        SmartRail Features
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

        <FeatureCard
          title="Live Train Status"
          desc="Track real-time train location and arrival updates."
        />

        <FeatureCard
          title="AI Delay Prediction"
          desc="Predict train delays using machine learning models."
        />

        <FeatureCard
          title="Journey Planner"
          desc="Find the best train route and optimize travel time."
        />

        <FeatureCard
          title="Smart Notifications"
          desc="Receive alerts for delays and platform changes."
        />

        <FeatureCard
          title="Railway Analytics"
          desc="View delay statistics and train performance reports."
        />

        <FeatureCard
          title="24/7 Support"
          desc="Get instant help for railway-related queries."
        />

      </div>

    </section>
  )
}

export default Features