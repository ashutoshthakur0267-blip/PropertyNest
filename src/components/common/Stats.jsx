const Stats = () => {
  const stats = [
    {
      number: "10K+",
      label: "Properties Listed",
    },
    {
      number: "5K+",
      label: "Happy Buyers",
    },
    {
      number: "500+",
      label: "Trusted Sellers",
    },
    {
      number: "50+",
      label: "Cities Covered",
    },
  ];

  return (
    <section className="bg-slate-950 py-20 -mt-10 relative z-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-6">

          {stats.map((item, index) => (
            <div
              key={index}
              className="
                text-center
                bg-gradient-to-b
                from-slate-800
                to-slate-900
                rounded-3xl
                p-10
                border
                border-slate-700
                hover:border-cyan-500
                transition-all
                duration-300
              "
            >
              <h2 className="text-cyan-400 text-6xl font-bold">
                {item.number}
              </h2>

              <p className="text-slate-300 mt-3 text-lg">
                {item.label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Stats;