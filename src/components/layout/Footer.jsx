const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 mt-32">
      <div className="max-w-[1600px] mx-auto px-8 lg:px-16 py-24">

        {/* Newsletter */}
        <div className="bg-slate-800 rounded-[32px] p-10 lg:p-14 mb-24 border border-slate-700">

          <div className="grid lg:grid-cols-2 gap-10 items-center">

            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-sm uppercase tracking-widest">
                Newsletter
              </span>

              <h2 className="text-4xl md:text-5xl font-bold text-white mt-6">
                Stay Updated
              </h2>

              <p className="text-slate-400 mt-5 text-lg max-w-xl">
                Get the latest property listings, market insights and
                investment opportunities directly in your inbox.
              </p>
            </div>

            <div>

              <div className="flex flex-col sm:flex-row gap-4">

                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="
                    flex-1
                    px-6
                    py-5
                    rounded-2xl
                    bg-slate-900
                    border
                    border-slate-700
                    text-white
                    outline-none
                    focus:border-cyan-500
                  "
                />

                <button
                  className="
                    px-8
                    py-5
                    rounded-2xl
                    bg-cyan-600
                    hover:bg-cyan-700
                    text-white
                    font-semibold
                    transition-all
                  "
                >
                  Subscribe
                </button>

              </div>

            </div>

          </div>

        </div>

        {/* Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-14">

          {/* Brand */}
          <div>

            <h2 className="text-4xl font-bold text-white">
              Property
              <span className="text-cyan-400">
                Nest
              </span>
            </h2>

            <p className="text-slate-400 mt-6 leading-8 text-lg">
              Find your dream property with confidence.
              Buy, rent and sell premium properties across India.
            </p>

            <div className="flex gap-4 mt-8">

              <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-cyan-600 hover:text-white transition-all cursor-pointer">
                IG
              </div>

              <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-cyan-600 hover:text-white transition-all cursor-pointer">
                IN
              </div>

              <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-cyan-600 hover:text-white transition-all cursor-pointer">
                EM
              </div>

            </div>

          </div>

          {/* Company */}
          <div>

            <h3 className="text-white font-semibold text-2xl mb-6">
              Company
            </h3>

            <ul className="space-y-4 text-slate-400 text-lg">
              <li className="hover:text-cyan-400 cursor-pointer transition">
                About Us
              </li>
              <li className="hover:text-cyan-400 cursor-pointer transition">
                Our Team
              </li>
              <li className="hover:text-cyan-400 cursor-pointer transition">
                Careers
              </li>
              <li className="hover:text-cyan-400 cursor-pointer transition">
                Contact Us
              </li>
            </ul>

          </div>

          {/* Properties */}
          <div>

            <h3 className="text-white font-semibold text-2xl mb-6">
              Properties
            </h3>

            <ul className="space-y-4 text-slate-400 text-lg">
              <li className="hover:text-cyan-400 cursor-pointer transition">
                Buy Property
              </li>
              <li className="hover:text-cyan-400 cursor-pointer transition">
                Rent Property
              </li>
              <li className="hover:text-cyan-400 cursor-pointer transition">
                Sell Property
              </li>
              <li className="hover:text-cyan-400 cursor-pointer transition">
                Commercial Spaces
              </li>
            </ul>

          </div>

          {/* Support */}
          <div>

            <h3 className="text-white font-semibold text-2xl mb-6">
              Support
            </h3>

            <ul className="space-y-4 text-slate-400 text-lg">
              <li className="hover:text-cyan-400 cursor-pointer transition">
                Help Center
              </li>
              <li className="hover:text-cyan-400 cursor-pointer transition">
                FAQs
              </li>
              <li className="hover:text-cyan-400 cursor-pointer transition">
                Privacy Policy
              </li>
              <li className="hover:text-cyan-400 cursor-pointer transition">
                Terms & Conditions
              </li>
            </ul>

          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-slate-800 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center">

          <p className="text-slate-500 text-lg">
            © 2026 PropertyNest. All rights reserved.
          </p>

          <p className="text-slate-500 text-lg mt-4 md:mt-0">
            Designed for modern real estate.
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;