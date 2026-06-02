const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600585154526-990dced4db0d"
          alt="Luxury Property"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-slate-950/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-8 lg:px-12 min-h-screen flex items-center pt-28">

        <div className="grid lg:grid-cols-2 gap-24 items-center w-full">

          {/* LEFT SIDE */}
          <div className="max-w-3xl">

            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium">
              🏠 #1 Real Estate Marketplace
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mt-8">
              Find Your{" "}
              <span className="text-cyan-400">
                Dream Home
              </span>
              <br />
              With Confidence
            </h1>

            <p className="text-slate-300 text-xl leading-9 mt-8 max-w-2xl">
              Discover premium properties, verified sellers,
              and investment opportunities across India.
              Buy, rent, or sell your property with complete confidence.
            </p>

            {/* Search */}
            <div className="mt-12 bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl">

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

                <input
                  type="text"
                  placeholder="Location"
                  className="bg-white rounded-2xl px-5 py-4 outline-none"
                />

                <select className="bg-white rounded-2xl px-5 py-4 outline-none">
                  <option>Property Type</option>
                  <option>Apartment</option>
                  <option>Villa</option>
                  <option>Plot</option>
                </select>

                <input
                  type="text"
                  placeholder="Budget"
                  className="bg-white rounded-2xl px-5 py-4 outline-none"
                />

                <button className="bg-cyan-600 hover:bg-cyan-700 rounded-2xl py-4 text-white font-semibold transition-all">
                  Search
                </button>

              </div>

            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-5 mt-10">

              <button className="px-8 py-4 rounded-2xl bg-cyan-600 hover:bg-cyan-700 text-white font-semibold transition-all">
                Explore Properties
              </button>

              <button className="px-8 py-4 rounded-2xl border border-white/20 text-white hover:bg-white/10 transition-all">
                Sell Property
              </button>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="hidden lg:flex justify-end">

            <div className="relative">

              <img
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750"
                alt="Luxury Home"
                className="w-full max-w-2xl rounded-[40px] shadow-2xl object-cover"
              />

              <div className="absolute -bottom-8 -left-8 bg-slate-900/90 backdrop-blur-xl border border-slate-700 rounded-3xl p-6 shadow-xl">
                <h3 className="text-cyan-400 text-4xl font-bold">
                  25K+
                </h3>

                <p className="text-slate-300">
                  Listed Properties
                </p>
              </div>

              <div className="absolute top-10 -right-8 bg-slate-900/90 backdrop-blur-xl border border-slate-700 rounded-3xl p-6 shadow-xl">
                <h3 className="text-cyan-400 text-4xl font-bold">
                  100%
                </h3>

                <p className="text-slate-300">
                  Verified Listings
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;