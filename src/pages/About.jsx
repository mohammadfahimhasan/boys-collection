 
function About() {
  const features = [
    {
      icon: "🎯",
      title: "Our Mission",
      description:
        "To provide quality fashion at affordable prices for everyone."
    },
    {
      icon: "👁️",
      title: "Our Vision",
      description:
        "To become a trusted online fashion destination for modern people."
    },
    {
      icon: "🤝",
      title: "Our Promise",
      description:
        "We promise comfort, quality and customer satisfaction."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="bg-gray-950 text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">

          <p className="text-amber-400 uppercase tracking-widest font-bold text-sm">
            Who We Are
          </p>

          <h1 className="text-4xl md:text-6xl font-extrabold mt-5">
            About The Boys Collection
          </h1>

          <p className="text-gray-300 leading-8 mt-6 max-w-3xl mx-auto">
            Your style, your identity. Discover modern fashion
            with comfort, quality and affordable prices.
          </p>

        </div>
      </section>

      {/* About Content */}
      <section className="max-w-6xl mx-auto px-6 py-16">

        <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12 text-center">

          <h2 className="text-3xl font-bold mb-6">
            Welcome to Our Store
          </h2>

          <p className="text-gray-600 leading-8 max-w-4xl mx-auto">
            The Boys Collection is an online fashion store
            dedicated to providing stylish and comfortable
            clothing for everyone. We believe that great fashion
            should be simple, comfortable and affordable.
            Our collection includes fashionable T-Shirts,
            Shirts, Hoodies, Polos and Jackets.
          </p>

        </div>

        {/* Mission Vision Promise */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mt-12">

          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-2xl shadow-sm p-8 text-center hover:shadow-lg transition"
            >

              <div className="text-5xl mb-5">
                {feature.icon}
              </div>

              <h2 className="text-xl font-bold mb-4">
                {feature.title}
              </h2>

              <p className="text-gray-600 leading-7">
                {feature.description}
              </p>

            </div>
          ))}

        </div>

        {/* Closing Section */}
        <div className="bg-amber-400 rounded-2xl mt-12 p-10 text-center">

          <h2 className="text-3xl font-extrabold text-gray-950">
            Style That Defines You
          </h2>

          <p className="text-gray-800 mt-4">
            Thank you for being a part of The Boys Collection.
          </p>

        </div>

      </section>

    </div>
  );
}

export default About;
