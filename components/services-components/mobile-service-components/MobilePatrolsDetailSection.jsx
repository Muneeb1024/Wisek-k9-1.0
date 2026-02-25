import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";

export default function MOBILESecuritySection() {
  return (
    <section className="relative w-full bg-white py-16 overflow-hidden">
      {/* Decorative Background Accent */}
      <div className="absolute -left-24 top-60 w-80 h-80 bg-[#DA1A27]/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Top Grid */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative group">
            <div className="absolute -inset-2 bg-[#DA1A27]/10 rounded-2xl blur-xl group-hover:bg-[#DA1A27]/20 transition duration-500"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/services/mobile-patrol.jpg" // Replace with correct path
                alt="Wise-K9 Construction Security"
                width={800}
                height={600}
                className="w-full h-full object-cover hover:scale-105 transition duration-700"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 leading-tight mb-6">
              Professional Mobile Patrol Security Service
            </h2>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-[3px] bg-black"></div>
              <div className="w-16 h-[3px] bg-[#DA1A27]"></div>
            </div>

            <p className="text-gray-600 leading-relaxed mb-6">
              Wise-K9 provides mobile patrol services for commercial, industrial, and residential properties across the UK, delivering visible security presence and rapid response capability across multiple sites.</p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Our SIA-licensed patrol officers operate on scheduled and random patrol routes, conducting site inspections, monitoring access points, and identifying security risks during every visit.</p>
            <p className="text-gray-600 leading-relaxed mb-6">
             Each patrol is conducted with purpose and professionalism, ensuring vulnerabilities are identified, risks are managed, and your site remains secure between visits. By maintaining a visible presence, we lower the chances of trespassing and property damage. Choose Wise-K9 Mobile Patrol to send a clear message that your property is secure and actively protected.</p>

            {/* <ul className="space-y-4">
              {[
                "Construction continues without any interruption.",
                "Safeguard your construction site and enhance protection.",
                "Making advanced security crucial.",
              ].map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-gray-700"
                >
                  <div className="w-6 h-6 flex items-center justify-center rounded-full bg-[#DA1A27]/10 mt-1">
                    <Check size={16} className="text-[#DA1A27]" />
                  </div>
                  {item}
                </li>
              ))}
            </ul> */}

            <button className="mt-8 px-6 py-3 bg-[#DA1A27] text-white rounded-xl shadow-lg hover:bg-[#b51620] transition duration-300">
               <Link href={"/contact-us"}>Request Mobile Security</Link>
            </button>
          </div>
        </div>

        {/* Divider */}
        {/* <div className="my-24 border-t border-gray-200"></div> */}

        {/* <div className="max-w-5xl space-y-16"> */}
          {/* Feel Safe Section */}
          {/* <div>
            <h3 className="text-3xl font-semibold text-gray-900 mb-4">
              Feel Safe with Us at Your Construction Site
            </h3>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[3px] bg-black"></div>
              <div className="w-12 h-[3px] bg-[#DA1A27]"></div>
            </div>

            <p className="text-gray-600 leading-relaxed">
              Our security guards and surveillance cameras always protect the
              machines and equipment so nobody can steal or cause any trouble
              during the construction process. Along with this, we also provide
              fencing to secure the site areas. Constructing a building is not
              easy and it needs heavy investment. So, we offer services to make
              sure your construction should not stop.
            </p>
          </div> */}

          {/* Quote Process Section */}
          {/* <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              What Happens After You Request a Quote for Wise-K9 Security Guard
              Services?
            </h3>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[3px] bg-black"></div>
              <div className="w-12 h-[3px] bg-[#DA1A27]"></div>
            </div>

            <p className="text-gray-600 leading-relaxed">
              As per your request, our team will send an estimate within half an
              hour. Once you've made adjustments, we’ll begin processing your
              payment schedule, ensuring everything is clear so you can easily
              manage your budget. We maintain regular contact with our clients
              to provide even better services.
            </p>
          </div> */}

          {/* Temporary Security Section */}
          {/* <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Temporary Construction Site Security
            </h3>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[3px] bg-black"></div>
              <div className="w-12 h-[3px] bg-[#DA1A27]"></div>
            </div>

            <p className="text-gray-600 leading-relaxed">
              Wise-K9 also provides temporary security staff for construction
              sites. Temporary construction site security matters because it
              reduces financial loss, prevents site breaches, and enhances the
              site's importance, making it more prestigious.
            </p>
          </div> */}
        {/* </div> */}
      </div>
    </section>
  );
}
