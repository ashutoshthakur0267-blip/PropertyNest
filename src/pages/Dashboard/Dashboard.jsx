const Dashboard = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <div className="max-w-[1600px] mx-auto px-8 lg:px-16 py-24">

        <h1 className="text-5xl font-bold mb-12">
          Dashboard
        </h1>

        <div className="grid lg:grid-cols-4 gap-8">

          {/* Sidebar */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">

            <div className="text-center mb-10">

              <div
                className="
                  w-24
                  h-24
                  rounded-full
                  bg-cyan-600
                  flex
                  items-center
                  justify-center
                  text-3xl
                  font-bold
                  mx-auto
                "
              >
                A
              </div>

              <h2 className="text-xl font-semibold mt-4">
                Ashutosh
              </h2>

              <p className="text-slate-400">
                Property Owner
              </p>

            </div>

            <div className="space-y-3">

              <button className="w-full text-left bg-slate-800 hover:bg-cyan-600 p-4 rounded-xl transition">
                My Profile
              </button>

              <button className="w-full text-left bg-slate-800 hover:bg-cyan-600 p-4 rounded-xl transition">
                My Properties
              </button>

              <button className="w-full text-left bg-slate-800 hover:bg-cyan-600 p-4 rounded-xl transition">
                Saved Properties
              </button>

              <button className="w-full text-left bg-slate-800 hover:bg-cyan-600 p-4 rounded-xl transition">
                Messages
              </button>

              <button className="w-full text-left bg-slate-800 hover:bg-cyan-600 p-4 rounded-xl transition">
                Add Property
              </button>

              <button className="w-full text-left bg-red-600 hover:bg-red-700 p-4 rounded-xl transition">
                Logout
              </button>

            </div>

          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">

            {/* Stats */}
            <div className="grid md:grid-cols-3 gap-6">

              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
                <h3 className="text-slate-400">
                  Total Properties
                </h3>

                <p className="text-4xl font-bold text-cyan-400 mt-4">
                  12
                </p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
                <h3 className="text-slate-400">
                  Saved Properties
                </h3>

                <p className="text-4xl font-bold text-cyan-400 mt-4">
                  28
                </p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
                <h3 className="text-slate-400">
                  Messages
                </h3>

                <p className="text-4xl font-bold text-cyan-400 mt-4">
                  5
                </p>
              </div>

            </div>

            {/* Recent Activity */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">

              <h2 className="text-2xl font-bold mb-6">
                Recent Activity
              </h2>

              <div className="space-y-4">

                <div className="bg-slate-800 rounded-xl p-4">
                  Added a new property listing.
                </div>

                <div className="bg-slate-800 rounded-xl p-4">
                  Received an inquiry for Luxury Villa.
                </div>

                <div className="bg-slate-800 rounded-xl p-4">
                  Saved Premium Apartment to favorites.
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;