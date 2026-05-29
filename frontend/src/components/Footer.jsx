const Footer = () => {
  return (
    <footer className="bg-black py-10 px-10">

      <div className="grid md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>

          <h1 className="text-3xl font-bold text-cyan-400">
            SmartRail
          </h1>

          <p className="text-gray-400 mt-4">
            AI-powered railway journey planning and delay prediction platform.
          </p>

        </div>

        {/* Links */}
        <div>

          <h2 className="text-2xl font-semibold mb-4">
            Quick Links
          </h2>

          <ul className="space-y-2 text-gray-400">
            <li>Home</li>
            <li>About</li>
            <li>Services</li>
            <li>Contact</li>
          </ul>

        </div>

        {/* Contact */}
        <div>

          <h2 className="text-2xl font-semibold mb-4">
            Contact
          </h2>

          <p className="text-gray-400">
            Email: support@smartrail.com
          </p>

          <p className="text-gray-400 mt-2">
            Phone: +91 9876543210
          </p>

        </div>

      </div>

      <div className="border-t border-gray-700 mt-10 pt-5 text-center text-gray-500">
        © 2026 SmartRail. All rights reserved.
      </div>

    </footer>
  )
}

export default Footer