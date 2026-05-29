const TrainCard = ({ train, status, delay }) => {
  return (
    <div className="bg-blue-950 p-8 rounded-3xl shadow-xl hover:scale-105 transition">

      <h1 className="text-3xl font-bold text-cyan-400 mb-4">
        {train}
      </h1>

      <p className="text-lg text-gray-300 mb-3">
        Status: {status}
      </p>

      <p className="text-lg text-gray-300">
        Delay: {delay}
      </p>

      <button className="mt-6 bg-cyan-500 px-6 py-3 rounded-xl hover:bg-cyan-600 transition">
        View Details
      </button>

    </div>
  )
}

export default TrainCard