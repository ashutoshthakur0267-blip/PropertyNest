import Navbar from "../../components/layout/Navbar";
import Hero from "../../components/common/Hero";
import Stats from "../../components/common/Stats";
import FeaturedProperties from "../../components/property/FeaturedProperties";
import WhyChooseUs from "../../components/common/WhyChooseUs";
import Testimonials from "../../components/common/Testimonials";
import Footer from "../../components/layout/Footer";

const Home = () => {
  return (
    <>
      <Navbar />

      <Hero />

      <div className="mt-16">
        <Stats />
      </div>

      <div className="mt-24">
        <FeaturedProperties />
      </div>

      <div className="mt-32">
        <WhyChooseUs />
      </div>

      <div className="mt-32">
        <Testimonials />
      </div>

      <div className="mt-32">
        <Footer />
      </div>
    </>
  );
};

export default Home;