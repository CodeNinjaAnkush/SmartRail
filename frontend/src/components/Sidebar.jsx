import { Link } from "react-router-dom"

const Sidebar = () => {
  return (
    <div className="w-72 min-h-screen bg-blue-950 p-6">

      <h1 className="text-3xl font-bold text-cyan-400 mb-10">
        SmartRail
      </h1>

      <ul className="space-y-6 text-lg">

        <Link to="/dashboard">
          <li className="hover:text-cyan-400 cursor-pointer">
            Dashboard
          </li>
        </Link>

        <li className="hover:text-cyan-400 cursor-pointer">
          Live Trains
        </li>

        <li className="hover:text-cyan-400 cursor-pointer">
          Delay Prediction
        </li>

        <li className="hover:text-cyan-400 cursor-pointer">
          Journey Planner
        </li>

        <li className="hover:text-cyan-400 cursor-pointer">
          Analytics
        </li>

        <li className="hover:text-cyan-400 cursor-pointer">
          Settings
        </li>

      </ul>

    </div>
  )
}

export default Sidebar