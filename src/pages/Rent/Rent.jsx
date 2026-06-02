import { Link } from "react-router-dom";

const properties = [
  {
    id: 1,
    title: "Luxury Apartment",
    location: "Mumbai",
    rent: "₹25,000/month",
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
  },
  {
    id: 2,
    title: "Modern Flat",
    location: "Bangalore",
    rent: "₹18,000/month",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156",
  },
  {
    id: 3,
    title: "Premium Villa",
    location: "Delhi",
    rent: "₹40,000/month",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
  },
  {
    id: 4,
    title: "Family House",
    location: "Pune",
    rent: "₹22,000/month",
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
  },
  {
    id: 5,
    title: "City Apartment",
    location: "Hyderabad",
    rent: "₹20,000/month",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
  },
  {
    id: 6,
    title: "Luxury Penthouse",
    location: "Goa",
    rent: "₹55,000/month",
    image:
      "https://images.unsplash.com/photo-1613977257365-aaae5a9817ff",
  },
];

const Rent = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Hero */}
      <section className="pt-32 pb-20 border-b border-slate-800">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16 text-center">

          <h1 className="text-5xl md:text-6xl font-bold">
            Rent Your Perfect Home
          </h1>

          <p className="text-slate-400 text-lg mt-6 max-w-3xl mx-auto">
            Explore verified rental properties across India.
          </p>

        </div>
      </section>

      {/* Filters */}
      <section className="py-12">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16">

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">

            <div className="grid md:grid-cols-4 gap-5">

              <input
                type="text"
                placeholder="Search Location"
                className="bg-slate-800 rounded-2xl px-5 py-4 outline-none"
              />

              <select className="bg-slate-800 rounded-2xl px-5 py-4 outline-none">
                <option>Property Type</option>
                <option>Apartment</option>
                <option>House</option>
                <option>Villa</option>
              </select>

              <select className="bg-slate-800 rounded-2xl px-5 py-4 outline-none">
                <option>Monthly Budget</option>
                <option>Below ₹15,000</option>
                <option>₹15,000 - ₹30,000</option>
                <option>Above ₹30,000</option>
              </select>

              <button className="bg-cyan-600 hover:bg-cyan-700 rounded-2xl font-semibold transition-all">
                Search
              </button>

            </div>

          </div>

        </div>
      </section>

      {/* Properties */}
      <section className="pb-24">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16">

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

            {properties.map((property) => (
              <div
                key={property.id}
                className="
                  bg-slate-900
                  rounded-3xl
                  overflow-hidden
                  border
                  border-slate-800
                  hover:border-cyan-500/50
                  hover:-translate-y-2
                  transition-all
                "
              >
                <img
                  src={property.image}
                  alt={property.title}
                  className="h-72 w-full object-cover"
                />

                <div className="p-8">

                  <h3 className="text-2xl font-bold">
                    {property.title}
                  </h3>

                  <p className="text-slate-400 mt-3">
                    📍 {property.location}
                  </p>

                  <h4 className="text-cyan-400 text-3xl font-bold mt-6">
                    {property.rent}
                  </h4>

                  <Link
                    to={`/property/${property.id}`}
                    className="
                      block
                      text-center
                      mt-8
                      py-4
                      rounded-2xl
                      bg-cyan-600
                      hover:bg-cyan-700
                      font-semibold
                      transition-all
                    "
                  >
                    View Property
                  </Link>

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

    </div>
  );
};

export default Rent;