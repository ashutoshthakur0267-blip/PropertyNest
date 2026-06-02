import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/70 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-[1600px] mx-auto px-8 lg:px-16">

        <div className="h-20 flex items-center justify-between">

          {/* Logo */}
          <Link to="/">
            <h1 className="text-3xl font-bold text-white">
              Property
              <span className="text-cyan-400">
                Nest
              </span>
            </h1>
          </Link>

          {/* Menu */}
          <div className="hidden md:flex items-center gap-10">

            <Link
              to="/"
              className="text-slate-300 hover:text-cyan-400 transition"
            >
              Home
            </Link>

            <Link
              to="/buy"
              className="text-slate-300 hover:text-cyan-400 transition"
            >
              Buy
            </Link>

            <Link
              to="/rent"
              className="text-slate-300 hover:text-cyan-400 transition"
            >
              Rent
            </Link>

            <Link
              to="/sell"
              className="text-slate-300 hover:text-cyan-400 transition"
            >
              Sell
            </Link>

            {user && (
              <Link
                to="/dashboard"
                className="text-slate-300 hover:text-cyan-400 transition"
              >
                Dashboard
              </Link>
            )}

          </div>

          {/* Auth Buttons */}
          <div className="flex gap-3">

            {user ? (
              <>
                <button
                  onClick={() => navigate("/dashboard")}
                  className="
                    px-5
                    py-2.5
                    rounded-xl
                    bg-cyan-600
                    hover:bg-cyan-700
                    text-white
                    transition
                  "
                >
                  Dashboard
                </button>

                <button
                  onClick={handleLogout}
                  className="
                    px-5
                    py-2.5
                    rounded-xl
                    bg-red-600
                    hover:bg-red-700
                    text-white
                    transition
                  "
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="
                    px-5
                    py-2.5
                    rounded-xl
                    border
                    border-slate-700
                    text-white
                    hover:border-cyan-500
                    transition
                  "
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="
                    px-5
                    py-2.5
                    rounded-xl
                    bg-cyan-600
                    hover:bg-cyan-700
                    text-white
                    transition
                  "
                >
                  Register
                </Link>
              </>
            )}

          </div>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;