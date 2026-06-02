import { Link } from "react-router-dom";

const properties = [
  {
    id: 1,
    title: "Luxury Villa",
    location: "Mumbai",
    price: "₹1.2 Cr",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
  },
  {
    id: 2,
    title: "Modern Apartment",
    location: "Bangalore",
    price: "₹85 Lakh",
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
  },
  {
    id: 3,
    title: "Premium House",
    location: "Delhi",
    price: "₹95 Lakh",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
  },
  {
    id: 4,
    title: "Beach Villa",
    location: "Goa",
    price: "₹2.1 Cr",
    image:
      "https://images.unsplash.com/photo-1613977257365-aaae5a9817ff",
  },
  {
    id: 5,
    title: "City Apartment",
    location: "Hyderabad",
    price: "₹78 Lakh",
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
  },
  {
    id: 6,
    title: "Luxury Penthouse",
    location: "Pune",
    price: "₹1.8 Cr",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156",
  },
];

const Buy = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Hero */}
      <section className="py-24 border-b border-slate-800">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16 text-center">

          <h1 className="text-5xl md:text-6xl font-bold">
            Buy Your Dream Property
          </h1>

          <p className="text-slate-400 text-lg mt-6 max-w-3xl mx-auto">
            Explore premium villas, apartments and houses
            from verified sellers across India.
          </p>

        </div>
      </section>

      {/* Filters */}
      <section className="py-12">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16">

          <div className="bg-slate-900 rounded-3xl border border-slate-800 p-8">

            <div className="grid md:grid-cols-4 gap-5">

              <input
                type="text"
                placeholder="Search Location"
                className="bg-slate-800 rounded-2xl px-5 py-4 outline-none"
              />

              <select className="bg-slate-800 rounded-2xl px-5 py-4 outline-none">
                <option>Property Type</option>
                <option>Villa</option>
                <option>Apartment</option>
                <option>House</option>
              </select>

              <select className="bg-slate-800 rounded-2xl px-5 py-4 outline-none">
                <option>Budget</option>
                <option>Below ₹50 Lakh</option>
                <option>₹50 Lakh - ₹1 Cr</option>
                <option>Above ₹1 Cr</option>
              </select>

              <button className="bg-cyan-600 hover:bg-cyan-700 rounded-2xl font-semibold transition-all">
                Search
              </button>

            </div>

          </div>

        </div>
      </section>

      {/* Property Grid */}
      <section className="pb-24">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16">

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

            {properties.map((property) => (
              <div
                key={property.id}
                className="
                  bg-slate-900
                  rounded-[32px]
                  overflow-hidden
                  border
                  border-slate-800
                  hover:border-cyan-500/50
                  transition-all
                  duration-300
                  hover:-translate-y-2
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
                    {property.price}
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

export default Buy;