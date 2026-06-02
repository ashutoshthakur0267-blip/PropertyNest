const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Home Buyer",
    review:
      "PropertyNest made finding my dream home incredibly easy. The platform is clean, fast and trustworthy.",
  },
  {
    name: "Priya Verma",
    role: "Property Seller",
    review:
      "I sold my property within two weeks. The entire experience was smooth and professional.",
  },
  {
    name: "Amit Singh",
    role: "Real Estate Investor",
    review:
      "One of the best real-estate platforms I have used. Great listings and excellent support.",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-slate-950 py-48">
      <div className="max-w-[1600px] mx-auto px-8 lg:px-16">

        {/* Divider */}
        <div className="w-24 h-[2px] bg-cyan-500 mx-auto mb-16"></div>

        {/* Heading */}
        <div className="text-center mb-28">

          <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-sm uppercase tracking-widest">
            Testimonials
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-6">
            What Our Clients Say
          </h2>

          <p className="text-slate-400 mt-6 max-w-3xl mx-auto text-lg">
            Trusted by thousands of buyers, sellers and investors across India.
          </p>

        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-10">

          {testimonials.map((item, index) => (
            <div
              key={index}
              className="
                bg-slate-900
                rounded-[32px]
                p-10
                min-h-[320px]
                border
                border-slate-800
                hover:border-cyan-500/50
                transition-all
                duration-300
                hover:-translate-y-2
              "
            >
              {/* Rating */}
              <div className="text-yellow-400 text-2xl">
                ⭐⭐⭐⭐⭐
              </div>

              {/* Review */}
              <p className="text-slate-300 leading-8 mt-8 text-lg">
                "{item.review}"
              </p>

              {/* User */}
              <div className="flex items-center gap-5 mt-10">

                <div
                  className="
                    h-16
                    w-16
                    rounded-full
                    bg-cyan-600
                    flex
                    items-center
                    justify-center
                    text-white
                    font-bold
                    text-xl
                  "
                >
                  {item.name.charAt(0)}
                </div>

                <div>
                  <h3 className="text-white font-semibold text-xl">
                    {item.name}
                  </h3>

                  <p className="text-slate-400">
                    {item.role}
                  </p>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;