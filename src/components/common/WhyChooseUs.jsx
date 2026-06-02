import {
  ShieldCheck,
  Building2,
  Headphones,
  BadgeCheck,
} from "lucide-react";

const features = [
  {
    icon: <ShieldCheck size={46} />,
    title: "Verified Properties",
    desc: "Every property is manually verified before it goes live.",
  },
  {
    icon: <Building2 size={46} />,
    title: "Wide Selection",
    desc: "Thousands of villas, apartments and commercial spaces.",
  },
  {
    icon: <BadgeCheck size={46} />,
    title: "Trusted Sellers",
    desc: "Connect only with genuine property owners and agents.",
  },
  {
    icon: <Headphones size={46} />,
    title: "24/7 Support",
    desc: "Our support team is always available to assist you.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-slate-900 py-48 mt-24">
      <div className="max-w-[1600px] mx-auto px-8 lg:px-16">

        {/* Divider */}
        <div className="w-24 h-[2px] bg-cyan-500 mx-auto mb-16"></div>

        {/* Heading */}
        <div className="text-center mb-28">

          <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-sm uppercase tracking-widest">
            Why Us
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-6">
            Why Choose PropertyNest
          </h2>

          <p className="text-slate-400 mt-6 max-w-3xl mx-auto text-lg">
            We make buying, selling and renting properties simple,
            secure and transparent for everyone.
          </p>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {features.map((item, index) => (
            <div
              key={index}
              className="
                bg-slate-800
                rounded-[32px]
                p-10
                min-h-[300px]
                border
                border-slate-700
                hover:border-cyan-500/50
                transition-all
                duration-300
                hover:-translate-y-2
              "
            >
              <div
                className="
                  w-20
                  h-20
                  rounded-3xl
                  bg-cyan-500/10
                  flex
                  items-center
                  justify-center
                  text-cyan-400
                  mb-8
                "
              >
                {item.icon}
              </div>

              <h3 className="text-white text-2xl font-semibold">
                {item.title}
              </h3>

              <p className="text-slate-400 mt-5 leading-8">
                {item.desc}
              </p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;