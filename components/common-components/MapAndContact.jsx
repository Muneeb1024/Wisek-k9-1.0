"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaStar, FaPhone, FaEnvelope } from "react-icons/fa";

export default function MapAndContact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState("idle"); // idle, submitting, success, error
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setFormStatus("submitting");

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Here you would normally send the data to your backend
      console.log("Form submitted:", formData);

      setFormStatus("success");
      setFormData({ name: "", email: "", message: "" }); // Reset form

      // Reset status after 5 seconds
      setTimeout(() => setFormStatus("idle"), 5000);
    } catch (error) {
      setFormStatus("error");
      setTimeout(() => setFormStatus("idle"), 5000);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors((prev) => ({
        ...prev,
        [e.target.name]: "",
      }));
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const item = {
    hidden: { y: 30, opacity: 0 },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section className="relative py-20 lg:py-28 bg-gradient-to-br from-gray-50 via-white to-gray-100 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#ED1D2B] to-white opacity-20"></div>

      {/* Animated background elements */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-[#ED1D2B]/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-[#ED1D2B]/5 rounded-full blur-3xl -z-10"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {/* Section Header */}
          <motion.div variants={item} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Get in <span className="text-[#ED1D2B]">Touch</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Ready to secure your site? Contact us today for a free
              consultation
            </p>
          </motion.div>

          {/* Main Content Grid */}
          <motion.div
            variants={item}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start"
          >
            {/* Left Side - Google Map */}
            <div className="w-full h-full">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 h-full min-h-[350px]">
                {/* Map Header - Business Info */}
                <div className="bg-white p-4 border-b border-gray-100">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-[#ED1D2B] rounded-full flex items-center justify-center flex-shrink-0">
                      <FaMapMarkerAlt className="text-white text-lg" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 text-base mb-1">
                        Wise-K9 Security Ltd
                      </h3>
                      <p className="text-gray-600 text-xs mb-2">
                        Regus, Frimley Rd, Frimley, Camberley GU16 7ER
                      </p>

                      {/* Contact Info */}
                      <div className="flex flex-wrap gap-3 mt-2">
                        <div className="flex items-center">
                          <FaPhone className="text-[#ED1D2B] mr-1 text-xs" />
                          <a
                            href="tel:03300434152"
                            className="text-[#ED1D2B] hover:text-[#c01522] text-xs"
                          >
                            0330 043 4152
                          </a>
                        </div>

                        <div className="flex items-center">
                          <FaEnvelope className="text-[#ED1D2B] mr-1 text-xs" />
                          <a
                            href="mailto:info@wisek9.co.uk"
                            className="text-[#ED1D2B] hover:text-[#c01522] text-xs"
                          >
                            info@wisek9.co.uk
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center mt-2">
                        <div className="flex items-center">
                          <span className="font-bold text-gray-900 mr-1 text-xs">
                            4.8
                          </span>
                          <div className="flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <FaStar
                                key={star}
                                className="text-yellow-400 text-xs"
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-gray-500 text-xs ml-1">
                          127 reviews
                        </span>
                      </div>

                      <a
                        href="https://maps.app.goo.gl/gKVrsqZASun9tm7y8"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#ED1D2B] hover:text-[#c01522] text-xs font-semibold mt-1 inline-block"
                      >
                        View larger map →
                      </a>
                    </div>
                  </div>
                </div>

                {/* Embedded Google Map */}
                <div className="relative w-full h-[360px]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2493.7162146736955!2d-0.7500331874937569!3d51.31634517165279!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4875d533afe0a42b%3A0xc62652e32d3c74e7!2sRegus%20-%20Camberley%20Frimley%20Rd!5e0!3m2!1sen!2s!4v1770245709456!5m2!1sen!2s"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
                    title="Wise-K9 Security Location"
                  ></iframe>

                </div>
              </div>
            </div>

            {/* Right Side - Contact Form */}
            <div className="w-full">
              <div className="bg-gradient-to-br from-[#ED1D2B] to-[#c01522] rounded-2xl shadow-xl p-6 sm:p-8 h-full min-h-[350px] flex flex-col">
                {/* Form Header */}
                <div className="mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                    Get Free Case Evaluation
                  </h3>
                  <p className="text-white/90 text-sm sm:text-base">
                    We do not charge for any case evaluation
                  </p>
                </div>

                {/* Subheading */}
                <h4 className="text-lg sm:text-xl font-semibold text-white mb-6">
                  Would like to discuss anything?
                </h4>

                {/* Contact Form */}
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4 flex-1 flex flex-col"
                >
                  <div className="flex-1 space-y-4">
                    {/* Name Input */}
                    <div className="relative">
                      <input
                        type="text"
                        name="name"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 bg-white/10 border-2 ${
                          errors.name ? "border-red-500" : "border-white/30"
                        } rounded-xl text-white placeholder-white/70 focus:outline-none focus:border-white focus:bg-white/20 transition-all duration-300 backdrop-blur-sm text-sm`}
                      />
                      {errors.name && (
                        <p className="text-red-300 text-xs mt-1">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email Input */}
                    <div className="relative">
                      <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 bg-white/10 border-2 ${
                          errors.email ? "border-red-500" : "border-white/30"
                        } rounded-xl text-white placeholder-white/70 focus:outline-none focus:border-white focus:bg-white/20 transition-all duration-300 backdrop-blur-sm text-sm`}
                      />
                      {errors.email && (
                        <p className="text-red-300 text-xs mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Message Textarea */}
                    <div className="flex-1 relative">
                      <textarea
                        name="message"
                        placeholder="How to assist you"
                        value={formData.message}
                        onChange={handleChange}
                        rows="3"
                        className={`w-full h-full min-h-[100px] px-4 py-3 bg-white/10 border-2 ${
                          errors.message ? "border-red-500" : "border-white/30"
                        } rounded-xl text-white placeholder-white/70 focus:outline-none focus:border-white focus:bg-white/20 transition-all duration-300 resize-none backdrop-blur-sm text-sm`}
                      ></textarea>
                      {errors.message && (
                        <p className="text-red-300 text-xs mt-1">
                          {errors.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-3">
                    <button
                      type="submit"
                      disabled={formStatus === "submitting"}
                      className={`w-full font-bold py-3 px-6 rounded-xl shadow-lg transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] ${
                        formStatus === "submitting"
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-white text-[#ED1D2B] hover:shadow-xl hover:bg-gray-50"
                      } text-sm`}
                    >
                      {formStatus === "submitting"
                        ? "Sending..."
                        : "Submit Request"}
                    </button>

                    {/* Status Messages */}
                    {formStatus === "success" && (
                      <p className="text-green-300 text-center mt-2 text-xs">
                        Message sent successfully! We'll get back to you soon.
                      </p>
                    )}

                    {formStatus === "error" && (
                      <p className="text-red-300 text-center mt-2 text-xs">
                        Error sending message. Please try again.
                      </p>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom decorative element */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-white to-[#ED1D2B] opacity-20"></div>
    </section>
  );
}
