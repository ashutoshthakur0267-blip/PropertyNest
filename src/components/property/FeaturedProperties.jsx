import { Link } from "react-router-dom";
const properties = [
  {
    id: 1,
    title: "Luxury Villa",
    location: "Mumbai",
    price: "₹1.2 Cr",
    beds: 4,
    baths: 3,
    area: "2400 sqft",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
  },
  {
    id: 2,
    title: "Modern Apartment",
    location: "Bangalore",
    price: "₹85 Lakh",
    beds: 3,
    baths: 2,
    area: "1800 sqft",
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
  },
  {
    id: 3,
    title: "Premium House",
    location: "Delhi",
    price: "₹95 Lakh",
    beds: 3,
    baths: 2,
    area: "2100 sqft",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
  },
];

const FeaturedProperties = () => {
  return (
    <section className="bg-slate-950 py-40">
      <div className="max-w-[1600px] mx-auto px-8 lg:px-16">

        {/* Section Header */}
        <div className="text-center mb-28">

          <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-sm font-medium tracking-widest uppercase">
            Featured Collection
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-6">
            Discover Premium Properties
          </h2>

          <p className="text-slate-400 mt-6 max-w-3xl mx-auto text-lg">
            Explore luxury villas, modern apartments, and premium homes
            from verified sellers across India.
          </p>

        </div>

        {/* Property Grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-12">

          {properties.map((property) => (
            <div
              key={property.id}
              className="
                group
                bg-slate-900
                rounded-[32px]
                overflow-hidden
                border
                border-slate-800
                hover:border-cyan-500/50
                transition-all
                duration-500
                hover:-translate-y-3
                hover:shadow-[0_20px_60px_rgba(6,182,212,0.15)]
              "
            >
              {/* Image */}
              <div className="relative overflow-hidden">

                <img
                  src={property.image}
                  alt={property.title}
                  className="
                    h-80
                    w-full
                    object-cover
                    transition-all
                    duration-700
                    group-hover:scale-110
                  "
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

                <div className="absolute top-5 left-5">
                  <span className="bg-cyan-500 text-white text-xs px-4 py-2 rounded-full font-medium">
                    Featured
                  </span>
                </div>

                <button
                  className="
                    absolute
                    top-5
                    right-5
                    h-12
                    w-12
                    rounded-full
                    bg-black/30
                    backdrop-blur-md
                    border
                    border-white/20
                    text-white
                    hover:bg-cyan-500
                    transition-all
                  "
                >
                  ❤️
                </button>

              </div>

              {/* Content */}
              <div className="p-8">

                <h3 className="text-2xl font-bold text-white">
                  {property.title}
                </h3>

                <p className="text-slate-400 mt-3">
                  📍 {property.location}
                </p>

                {/* Features */}
                <div className="flex justify-between mt-8 py-6 border-y border-slate-800 text-slate-400">

                  <div className="text-center">
                    <p className="text-xl">🛏</p>
                    <p className="text-sm mt-2">
                      {property.beds} Beds
                    </p>
                  </div>

                  <div className="text-center">
                    <p className="text-xl">🛁</p>
                    <p className="text-sm mt-2">
                      {property.baths} Baths
                    </p>
                  </div>

                  <div className="text-center">
                    <p className="text-xl">📐</p>
                    <p className="text-sm mt-2">
                      {property.area}
                    </p>
                  </div>

                </div>

                {/* Price */}
                <div className="mt-8">

                  <p className="text-slate-500 text-sm">
                    Starting From
                  </p>

                  <h4 className="text-cyan-400 text-3xl font-bold mt-1">
                    {property.price}
                  </h4>

                </div>

                <Link
                  to={`/property/${property.id}`}
                  className="
    mt-8
    w-full
    py-4
    rounded-2xl
    bg-cyan-600
    hover:bg-cyan-700
    text-white
    font-semibold
    transition-all
    block
    text-center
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
  );
};

export default FeaturedProperties;