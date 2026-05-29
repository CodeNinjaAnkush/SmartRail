import { Link } from "react-router-dom"
import { useState } from "react"

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="bg-blue-950 p-4">

      <div className="flex justify-between items-center">

        <h1 className="text-3xl font-bold text-cyan-400">
          SmartRail
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 items-center text-white">

          <li>
            <Link to="/" className="hover:text-cyan-400">
              Home
            </Link>
          </li>

          <li>
            <Link to="/dashboard" className="hover:text-cyan-400">
              Dashboard
            </Link>
          </li>

          <li>
            <Link to="/login" className="hover:text-cyan-400">
              Login
            </Link>
          </li>

          <li>
            <Link to="/register" className="hover:text-cyan-400">
              Register
            </Link>
          </li>

        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden text-white text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="flex flex-col gap-5 mt-6 text-white md:hidden">

          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/dashboard">Dashboard</Link>
          </li>

          <li>
            <Link to="/login">Login</Link>
          </li>

          <li>
            <Link to="/register">Register</Link>
          </li>

        </ul>
      )}

    </nav>
  )
}

export default Navbar