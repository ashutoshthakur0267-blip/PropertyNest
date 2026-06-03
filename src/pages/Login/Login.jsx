import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { loginUser } from "../../services/authService";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await loginUser({
        email,
        password,
      });

      login(data);

      navigate("/dashboard");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Login Failed"
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">

      <div
        className="
          w-full
          max-w-2xl
          bg-slate-900
          border
          border-slate-800
          rounded-3xl
          p-14
          shadow-xl
        "
      >

        <h1 className="text-5xl font-bold text-white text-center">
          Welcome Back
        </h1>

        <p className="text-slate-400 text-center mt-4 text-lg">
          Login to your PropertyNest account
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-10 grid gap-6"
        >

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="
              w-full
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
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="
              w-full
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
            required
          />

          <button
            type="submit"
            className="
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
            Login
          </button>

        </form>

        <p className="text-slate-400 text-center mt-8">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-cyan-400 hover:text-cyan-300"
          >
            Register
          </Link>
        </p>

      </div>

    </div>
  );
};

export default Login;