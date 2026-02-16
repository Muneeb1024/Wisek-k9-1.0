import Image from "next/image";

export default function CleaningServicesSection() {
  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top Section */}
        <div className="grid md:grid-cols-2 gap-14 items-center">
          
          {/* Image */}
          <div className="relative group">
            <div className="absolute -inset-2 bg-[#DA1A27]/10 rounded-2xl blur-xl group-hover:bg-[#DA1A27]/20 transition duration-500"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/services/cleaning.jpg" // replace with your image path
                alt="Wise-K9 Cleaning Services"
                width={800}
                height={600}
                className="w-full h-full object-cover hover:scale-105 transition duration-700"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Wise-K9 Cleaning Services
            </h2>

            <div className="w-16 h-1 bg-[#DA1A27] mb-6 rounded-full"></div>

            <p className="text-gray-600 leading-relaxed mb-6">
              We are a leading distributor of office cleaners who are also
              serving commercial and domestic properties. Delivering fully
              managed, efficient and flexible cleaning services. We operate
              nationwide.
            </p>

            <button className="mt-4 px-6 py-3 bg-[#DA1A27] text-white rounded-xl shadow-lg hover:bg-[#b51620] transition duration-300">
              Get A Quote
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="my-20 border-t border-gray-200"></div>

        {/* Bottom Content */}
        <div className="max-w-4xl">
          <h3 className="text-3xl font-semibold text-gray-900 mb-4">
            We partner with clients from different businesses,
            looking to create the best legacy.
          </h3>

          <div className="w-16 h-1 bg-[#DA1A27] mb-6 rounded-full"></div>

          <p className="text-gray-600 mb-4 leading-relaxed">
            Here at Wise-K9, we are focused on being a great cleaning team so
            you can focus on your workflow without any disruption. From fast
            booking and on-time delivery, to a range of cleaning services in UK
            that make things pretty smart.
          </p>

          <p className="text-gray-600 mb-8 leading-relaxed">
            We exactly do the things that suit your lifestyle and schedules so
            you can get your important tasks done on time. And, as your true
            partners we provide cover when your cleaner is sick or has taken
            off. We are committed to delivering the right people, at the
            affordable price, at the right time.
          </p>

          <h4 className="text-2xl font-semibold text-gray-900 mb-4">
            Why choose Wise-K9?
          </h4>

          <div className="w-12 h-1 bg-[#DA1A27] mb-6 rounded-full"></div>

          <p className="text-gray-600 mb-6 leading-relaxed">
            Wise-K9 provides a full range of cleaning services including
            cleaners for house, apartment or office. We also support our
            clients to make their houses beautiful in incredibly reasonable
            fees.
          </p>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 gap-10">
            
            {/* Left List */}
            <div>
              <h5 className="font-semibold text-gray-900 mb-4">
                Our experienced and fully vetted cleaners are on hand to assist:
              </h5>

              <ul className="space-y-3">
                {["Schools", "Supermarkets", "Cinemas", "Corporate offices"].map((item, index) => (
                  <li key={index} className="flex items-center text-gray-600">
                    <span className="w-2 h-2 bg-[#DA1A27] rounded-full mr-3"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right List */}
            <div>
              <h5 className="font-semibold text-gray-900 mb-4">
                Our cleaners strive to be flexible and attentive.
              </h5>

              <p className="text-gray-600 mb-4">
                Offering you the latest cleaning techniques. We are delivering
                all the essential services as we want to remain your most
                professional cleaning services provider company:
              </p>

              <ul className="space-y-3">
                {["Carpet cleaning", "Oven cleaning", "Window cleaning"].map(
                  (service, index) => (
                    <li key={index} className="flex items-center text-gray-600">
                      <span className="w-2 h-2 bg-[#DA1A27] rounded-full mr-3"></span>
                      {service}
                    </li>
                  )
                )}
              </ul>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
