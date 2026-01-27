'use client'
import { blogData } from '../../utils/blogData';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function FeaturedBlogs() {
  // Get only the first 3 blog posts
  const featuredPosts = blogData.slice(0, 3);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { y: 50, opacity: 0 },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="flex items-center justify-center mb-4">
            <div className="h-px w-12 md:w-16 bg-[#ED1C2A]"></div>
            <span className="mx-4 text-[#ED1C2A] font-semibold text-sm md:text-base tracking-widest uppercase">
              Latest Insights
            </span>
            <div className="h-px w-12 md:w-16 bg-[#ED1C2A]"></div>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
            Featured <span className="text-[#ED1C2A]">Stories</span>
          </h2>

          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
            Discover expert insights, industry trends, and security best practices from Wise-K9
          </p>
        </motion.div>

        {/* Blog Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {featuredPosts.map((post, index) => (
            <motion.div
              key={post.id}
              variants={item}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden"
            >
              <Link href={`/blogs/${post.id}`}>
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={post.imageUrl}
                    alt={post.title}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </Link>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-block px-3 py-1 text-xs font-semibold text-[#ED1C2A] bg-[#ED1C2A]/10 rounded-full">
                    {post.category}
                  </span>
                  <span className="text-xs text-gray-500">{post.readTime}</span>
                </div>

                <Link href={`/blogs/${post.id}`}>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 hover:text-[#ED1C2A] transition-colors">
                    {post.title}
                  </h3>
                </Link>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <div className="text-xs text-gray-500">
                    <span>By {post.author}</span>
                    <span className="mx-2">•</span>
                    <span>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>

                  <Link
                    href={`/blogs/${post.id}`}
                    className="text-[#ED1C2A] hover:text-[#c01522] text-sm font-medium flex items-center transition-colors"
                  >
                    Read more
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12 md:mt-16"
        >
          <Link href="/blogs">
            <button className="relative inline-flex items-center justify-center bg-[#ED1C2A] hover:bg-[#c01522] text-white px-8 py-4 rounded-full font-bold text-md shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 group overflow-hidden">
              <span className="relative z-10">Explore All Stories</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#ED1C2A] to-[#c01522] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}