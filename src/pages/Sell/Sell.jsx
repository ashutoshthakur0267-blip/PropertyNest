import { useState } from "react";

const Sell = () => {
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

    console.log(formData);
    alert("Property Submitted Successfully!");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Hero Section */}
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

      {/* Form Section */}
      <section className="py-24">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16">

          <form
            onSubmit={handleSubmit}
            className="
              bg-slate-900
              border
              border-slate-800
              rounded-3xl
              p-8
              lg:p-14
              shadow-xl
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
                className="
                  bg-slate-800
                  rounded-2xl
                  px-5
                  py-4
                  outline-none
                  border
                  border-slate-700
                  focus:border-cyan-500
                "
              />

              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Location"
                className="
                  bg-slate-800
                  rounded-2xl
                  px-5
                  py-4
                  outline-none
                  border
                  border-slate-700
                  focus:border-cyan-500
                "
              />

              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Price"
                className="
                  bg-slate-800
                  rounded-2xl
                  px-5
                  py-4
                  outline-none
                  border
                  border-slate-700
                  focus:border-cyan-500
                "
              />

              <input
                type="number"
                name="bedrooms"
                value={formData.bedrooms}
                onChange={handleChange}
                placeholder="Bedrooms"
                className="
                  bg-slate-800
                  rounded-2xl
                  px-5
                  py-4
                  outline-none
                  border
                  border-slate-700
                  focus:border-cyan-500
                "
              />

              <input
                type="number"
                name="bathrooms"
                value={formData.bathrooms}
                onChange={handleChange}
                placeholder="Bathrooms"
                className="
                  bg-slate-800
                  rounded-2xl
                  px-5
                  py-4
                  outline-none
                  border
                  border-slate-700
                  focus:border-cyan-500
                "
              />

              <input
                type="text"
                name="area"
                value={formData.area}
                onChange={handleChange}
                placeholder="Area (sqft)"
                className="
                  bg-slate-800
                  rounded-2xl
                  px-5
                  py-4
                  outline-none
                  border
                  border-slate-700
                  focus:border-cyan-500
                "
              />

              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="
                  bg-slate-800
                  rounded-2xl
                  px-5
                  py-4
                  outline-none
                  border
                  border-slate-700
                  focus:border-cyan-500
                  md:col-span-2
                "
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
                className="
                  bg-slate-800
                  rounded-2xl
                  px-5
                  py-4
                  outline-none
                  border
                  border-slate-700
                  focus:border-cyan-500
                  md:col-span-2
                "
              ></textarea>

              <input
                type="file"
                className="
                  bg-slate-800
                  rounded-2xl
                  px-5
                  py-4
                  border
                  border-slate-700
                  md:col-span-2
                "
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
                transition-all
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