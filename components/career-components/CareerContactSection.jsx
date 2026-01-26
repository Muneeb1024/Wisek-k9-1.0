"use client";

import { FaPhone, FaMobileAlt, FaEnvelope, FaQuestionCircle, FaComments } from "react-icons/fa";
import { motion } from "framer-motion";

export default function CareerContactSection() {
  return (
    <div id="contact" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Contact Us About <span className="text-[#ED1C2A]">Careers</span>
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Have questions about working at Wise-K9? Get in touch with our HR team
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <motion.div
              className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 border border-gray-100 shadow-sm text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#ED1C2A] to-[#c01522] flex items-center justify-center mx-auto mb-6 text-white">
                <FaPhone className="text-xl" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Phone</h3>
              <p className="text-gray-700 text-lg font-semibold">0330 043 4152</p>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 border border-gray-100 shadow-sm text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#ED1C2A] to-[#c01522] flex items-center justify-center mx-auto mb-6 text-white">
                <FaMobileAlt className="text-xl" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Mobile</h3>
              <p className="text-gray-700 text-lg font-semibold">+44 7415 274698</p>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 border border-gray-100 shadow-sm text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#ED1C2A] to-[#c01522] flex items-center justify-center mx-auto mb-6 text-white">
                <FaEnvelope className="text-xl" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Email</h3>
              <p className="text-gray-700 text-lg font-semibold">info@wisek9.co.uk</p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 border border-gray-100 shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h3 className="text-2xl font-bold mb-6 text-gray-900 flex items-center">
                <FaQuestionCircle className="mr-3 text-[#ED1C2A]" />
                Frequently Asked Questions
              </h3>
              <div className="space-y-6">
                <div className="pb-4 border-b border-gray-100">
                  <h4 className="font-bold text-lg text-gray-900 mb-2">What is the application process?</h4>
                  <p className="text-gray-700">Simply click the 'Apply Now' button on any job listing that interests you and follow the steps to submit your application.</p>
                </div>
                <div className="pb-4 border-b border-gray-100">
                  <h4 className="font-bold text-lg text-gray-900 mb-2">Are internships available?</h4>
                  <p className="text-gray-700">We occasionally offer internship opportunities. Check back regularly for new openings or contact us directly to inquire.</p>
                </div>
                <div className="pb-4 border-b border-gray-100">
                  <h4 className="font-bold text-lg text-gray-900 mb-2">What benefits do employees receive?</h4>
                  <p className="text-gray-700">We offer competitive salaries, training opportunities, career advancement, and a supportive work environment.</p>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-gray-900 mb-2">How often do you hire?</h4>
                  <p className="text-gray-700">We hire regularly as our company grows. Check our careers page frequently for new opportunities.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-[#ED1C2A] to-[#c01522] rounded-2xl p-8 text-white"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <h3 className="text-2xl font-bold mb-6 flex items-center">
                <FaComments className="mr-3" />
                Send Us a Message
              </h3>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent"
                    placeholder="Your email"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    id="message"
                    rows="4"
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent"
                    placeholder="Your message"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-white text-[#ED1C2A] py-3 px-6 rounded-lg font-bold hover:bg-gray-100 transition-colors duration-300"
                >
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}