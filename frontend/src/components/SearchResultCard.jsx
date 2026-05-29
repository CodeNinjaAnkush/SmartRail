const SearchResultCard = ({ train }) => {
  return (
    <div className="bg-[#081120] p-8 rounded-3xl shadow-xl hover:scale-105 transition">

      <h1 className="text-3xl font-bold text-cyan-400 mb-4">
        {train.trainName}
      </h1>

      <p className="text-gray-300 mb-2">
        Train Number: {train.trainNumber}
      </p>

      <p className="text-gray-300 mb-2">
        Source: {train.source}
      </p>

      <p className="text-gray-300 mb-2">
        Destination: {train.destination}
      </p>

      <p className="text-gray-300">
        Delay: {train.delayMinutes} Minutes
      </p>

    </div>
  )
}

export default SearchResultCard