import { useState } from "react"
import axios from "axios"

const TrainSearch = () => {

  const [searchTerm, setSearchTerm] = useState("")
  const [trains, setTrains] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const searchTrain = async () => {

    if (!searchTerm) return

    setLoading(true)
    setError("")

    try {

      const response = await axios.get(
        "https://irctc1.p.rapidapi.com/api/v3/getLiveStation",
        {
          params: {
            stationCode: searchTerm,
            hours: 2,
          },

          headers: {
            "x-rapidapi-key": "1227d7d5d8msh7dff827ee66c135p17e7e5jsnebb9bf0bc839",
            "x-rapidapi-host": "irctc1.p.rapidapi.com",
          },
        }
      )

      console.log(response.data)

      setTrains(response.data.data)

    } catch (err) {

      console.log(err)

      if (err.response?.status === 403) {
        setError("Invalid API Key")
      }

      else if (err.response?.status === 429) {
        setError("Too Many Requests. Wait few minutes.")
      }

      else {
        setError("Something went wrong")
      }

    } finally {
      setLoading(false)
    }
  }

  return (

    <div className="bg-black text-white min-h-screen p-10">

      <h1 className="text-4xl font-bold text-cyan-400 mb-8">
        Live Train Search
      </h1>

      <div className="flex gap-4">

        <input
          type="text"
          placeholder="Enter Station Code (NDLS)"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-4 py-3 rounded-lg text-black w-[300px]"
        />

        <button
          onClick={searchTrain}
          className="bg-cyan-500 px-6 py-3 rounded-lg hover:bg-cyan-600"
        >
          Search
        </button>

      </div>

      {loading && (
        <p className="mt-6 text-yellow-400">
          Loading...
        </p>
      )}

      {error && (
        <p className="mt-6 text-red-500">
          {error}
        </p>
      )}

      <div className="grid md:grid-cols-2 gap-6 mt-10">

        {trains.map((train, index) => (

          <div
            key={index}
            className="bg-blue-950 p-6 rounded-2xl shadow-lg"
          >

            <h2 className="text-2xl font-bold text-cyan-400">
              {train.trainName}
            </h2>

            <p className="mt-2">
              Train No: {train.trainNumber}
            </p>

            <p>
              Type: {train.trainType}
            </p>

            <p>
              Arrival: {train.arrivalTime}
            </p>

            <p>
              Departure: {train.departureTime}
            </p>

          </div>

        ))}

      </div>

    </div>
  )
}

export default TrainSearch



