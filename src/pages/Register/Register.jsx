import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { registerUser } from "../../services/authService";

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");
  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      password !==
      confirmPassword
    ) {
      return alert(
        "Passwords do not match"
      );
    }

    try {
      const data =
        await registerUser({
          name,
          email,
          password,
        });

      login(data);

      navigate("/dashboard");
    } catch (error) {
      alert(
        error.response?.data
          ?.message ||
          "Registration Failed"
      );
    }
  };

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

        <form
          onSubmit={handleSubmit}
          className="mt-10 grid md:grid-cols-2 gap-6"
        >

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) =>
              setName(
                e.target.value
              )
            }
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
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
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
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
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
            required
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={
              confirmPassword
            }
            onChange={(e) =>
              setConfirmPassword(
                e.target.value
              )
            }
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
            required
          />

          <button
            type="submit"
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