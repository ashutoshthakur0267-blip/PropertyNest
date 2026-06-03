import { useState } from "react";
import { useProperty } from "../../context/PropertyContext";

const Sell = () => {
  const { addProperty } = useProperty();

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    price: "",
    bedrooms: "",
    bathrooms: "",
    area: "",
    type: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProperty = {
      id: Date.now(),
      ...formData,
    };

    addProperty(newProperty);

    alert("Property Added Successfully!");

    setFormData({
      title: "",
      location: "",
      price: "",
      bedrooms: "",
      bathrooms: "",
      area: "",
      type: "",
      description: "",
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Hero */}
      <section className="pt-32 pb-20 border-b border-slate-800">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16 text-center">

          <h1 className="text-5xl md:text-6xl font-bold">
            Sell Your Property
          </h1>

          <p className="text-slate-400 text-lg mt-6 max-w-3xl mx-auto">
            List your property and connect with thousands of
            potential buyers across India.
          </p>

        </div>
      </section>

      {/* Form */}
      <section className="py-24">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16">

          <form
            onSubmit={handleSubmit}
            className="
              bg-slate-900
              border
              border-slate-800
              rounded-3xl
              p-10
              lg:p-14
            "
          >

            <h2 className="text-4xl font-bold mb-12">
              Property Information
            </h2>

            <div className="grid md:grid-cols-2 gap-8">

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Property Title"
                className="bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 focus:border-cyan-500 outline-none"
                required
              />

              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Location"
                className="bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 focus:border-cyan-500 outline-none"
                required
              />

              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Price"
                className="bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 focus:border-cyan-500 outline-none"
                required
              />

              <input
                type="number"
                name="bedrooms"
                value={formData.bedrooms}
                onChange={handleChange}
                placeholder="Bedrooms"
                className="bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 focus:border-cyan-500 outline-none"
                required
              />

              <input
                type="number"
                name="bathrooms"
                value={formData.bathrooms}
                onChange={handleChange}
                placeholder="Bathrooms"
                className="bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 focus:border-cyan-500 outline-none"
                required
              />

              <input
                type="text"
                name="area"
                value={formData.area}
                onChange={handleChange}
                placeholder="Area (sqft)"
                className="bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 focus:border-cyan-500 outline-none"
                required
              />

              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 focus:border-cyan-500 outline-none md:col-span-2"
                required
              >
                <option value="">Property Type</option>
                <option value="Villa">Villa</option>
                <option value="Apartment">Apartment</option>
                <option value="House">House</option>
                <option value="Commercial">Commercial</option>
              </select>

              <textarea
                rows="8"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Property Description"
                className="bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 focus:border-cyan-500 outline-none md:col-span-2"
                required
              />

              <input
                type="file"
                className="bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 md:col-span-2"
              />

            </div>

            <button
              type="submit"
              className="
                mt-10
                w-full
                py-4
                rounded-2xl
                bg-cyan-600
                hover:bg-cyan-700
                transition
                font-semibold
                text-lg
              "
            >
              Submit Property
            </button>

          </form>

        </div>
      </section>

    </div>
  );
};

export default Sell;