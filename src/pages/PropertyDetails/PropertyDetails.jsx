import { useParams } from "react-router-dom";

const PropertyDetails = () => {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1568605114967-8130f3a36994"
          alt="Luxury Villa"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="absolute inset-0 flex items-end">
          <div className="max-w-[1400px] mx-auto w-full px-6 lg:px-12 pb-16">

            <span className="bg-cyan-500 px-4 py-2 rounded-full text-sm font-medium">
              Featured Property
            </span>

            <h1 className="text-5xl md:text-7xl font-bold mt-6">
              Luxury Villa
            </h1>

            <p className="text-xl text-slate-200 mt-4">
              📍 Mumbai, Maharashtra
            </p>

          </div>
        </div>

      </section>

      {/* Main Content */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-12 py-24">

        {/* Top Row */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

          <div>
            <p className="text-slate-400 text-lg">
              Property ID: {id}
            </p>

            <h2 className="text-cyan-400 text-5xl md:text-6xl font-bold mt-2">
              ₹1.2 Cr
            </h2>
          </div>

          <button
            className="
              bg-cyan-600
              hover:bg-cyan-700
              px-8
              py-4
              rounded-2xl
              font-semibold
              transition-all
            "
          >
            Contact Seller
          </button>

        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 text-center">
            <div className="text-5xl mb-4">🛏️</div>
            <p className="text-slate-400">Bedrooms</p>
            <h3 className="text-3xl font-bold mt-2">4</h3>
          </div>

          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 text-center">
            <div className="text-5xl mb-4">🛁</div>
            <p className="text-slate-400">Bathrooms</p>
            <h3 className="text-3xl font-bold mt-2">3</h3>
          </div>

          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 text-center">
            <div className="text-5xl mb-4">📐</div>
            <p className="text-slate-400">Area</p>
            <h3 className="text-3xl font-bold mt-2">2400 sqft</h3>
          </div>

          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 text-center">
            <div className="text-5xl mb-4">🚗</div>
            <p className="text-slate-400">Parking</p>
            <h3 className="text-3xl font-bold mt-2">Available</h3>
          </div>

        </div>

        {/* Description */}
        <div className="mt-24">

          <h2 className="text-4xl font-bold mb-8">
            Property Description
          </h2>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10">

            <p className="text-slate-300 leading-9 text-lg">
              This luxury villa offers modern architecture,
              spacious interiors, premium amenities and a
              prime location. Designed for comfort and elegance,
              the property features multiple bedrooms, expansive
              living spaces, dedicated parking, landscaped outdoor
              areas and excellent connectivity to schools,
              hospitals and shopping centers.
            </p>

          </div>

        </div>

        {/* Amenities */}
        <div className="mt-24">

          <h2 className="text-4xl font-bold mb-8">
            Amenities
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
              🏊 Swimming Pool
            </div>

            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
              🌳 Garden Area
            </div>

            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
              🏋️ Gym Facility
            </div>

            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
              🔒 24x7 Security
            </div>

          </div>

        </div>

        {/* Contact Form */}
        <div className="mt-24">

          <h2 className="text-4xl font-bold mb-8">
            Contact Seller
          </h2>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10">

            <div className="grid md:grid-cols-2 gap-6">

              <input
                type="text"
                placeholder="Your Name"
                className="
                  bg-slate-800
                  rounded-2xl
                  px-5
                  py-4
                  outline-none
                  border
                  border-slate-700
                "
              />

              <input
                type="email"
                placeholder="Your Email"
                className="
                  bg-slate-800
                  rounded-2xl
                  px-5
                  py-4
                  outline-none
                  border
                  border-slate-700
                "
              />

              <input
                type="text"
                placeholder="Phone Number"
                className="
                  bg-slate-800
                  rounded-2xl
                  px-5
                  py-4
                  outline-none
                  border
                  border-slate-700
                  md:col-span-2
                "
              />

              <textarea
                rows="6"
                placeholder="Message"
                className="
                  bg-slate-800
                  rounded-2xl
                  px-5
                  py-4
                  outline-none
                  border
                  border-slate-700
                  md:col-span-2
                "
              ></textarea>

            </div>

            <button
              className="
                mt-8
                bg-cyan-600
                hover:bg-cyan-700
                px-8
                py-4
                rounded-2xl
                font-semibold
                transition-all
              "
            >
              Send Inquiry
            </button>

          </div>

        </div>

      </section>

    </div>
  );
};

export default PropertyDetails;