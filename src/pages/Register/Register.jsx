import { Link } from "react-router-dom";

const Register = () => {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">

      <div
        className="
          w-full
          max-w-3xl
          bg-slate-900
          border
          border-slate-800
          rounded-3xl
          p-14
          shadow-xl
        "
      >

        <h1 className="text-5xl font-bold text-white text-center">
          Create Account
        </h1>

        <p className="text-slate-400 text-center mt-4 text-lg">
          Join PropertyNest today
        </p>

        <form className="mt-10 grid md:grid-cols-2 gap-6">

          <input
            type="text"
            placeholder="Full Name"
            className="
              bg-slate-800
              border
              border-slate-700
              rounded-2xl
              px-5
              py-4
              text-white
              outline-none
              focus:border-cyan-500
            "
          />

          <input
            type="email"
            placeholder="Email Address"
            className="
              bg-slate-800
              border
              border-slate-700
              rounded-2xl
              px-5
              py-4
              text-white
              outline-none
              focus:border-cyan-500
            "
          />

          <input
            type="password"
            placeholder="Password"
            className="
              bg-slate-800
              border
              border-slate-700
              rounded-2xl
              px-5
              py-4
              text-white
              outline-none
              focus:border-cyan-500
            "
          />

          <input
            type="password"
            placeholder="Confirm Password"
            className="
              bg-slate-800
              border
              border-slate-700
              rounded-2xl
              px-5
              py-4
              text-white
              outline-none
              focus:border-cyan-500
            "
          />

          <button
            className="
              md:col-span-2
              w-full
              py-4
              rounded-2xl
              bg-cyan-600
              hover:bg-cyan-700
              text-white
              font-semibold
              text-lg
              transition-all
            "
          >
            Register
          </button>

          <p className="md:col-span-2 text-slate-400 text-center">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-cyan-400 hover:text-cyan-300"
            >
              Login
            </Link>
          </p>

        </form>

      </div>

    </div>
  );
};

export default Register;