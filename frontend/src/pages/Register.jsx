const Register = () => {
  return (
    <div className="min-h-screen flex justify-center items-center bg-[#081120] px-5">

      <div className="bg-blue-950 p-10 rounded-3xl w-full max-w-md shadow-2xl">

        <h1 className="text-4xl font-bold text-center text-cyan-400 mb-8">
          Register
        </h1>

        <div className="space-y-5">

          <input
            type="text"
            placeholder="Enter Name"
            className="w-full p-4 rounded-xl bg-gray-800 text-white outline-none"
          />

          <input
            type="email"
            placeholder="Enter Email"
            className="w-full p-4 rounded-xl bg-gray-800 text-white outline-none"
          />

          <input
            type="password"
            placeholder="Create Password"
            className="w-full p-4 rounded-xl bg-gray-800 text-white outline-none"
          />

          <button className="w-full bg-cyan-500 py-4 rounded-xl text-lg hover:bg-cyan-600 transition">
            Register
          </button>

        </div>

      </div>

    </div>
  )
}

export default Register