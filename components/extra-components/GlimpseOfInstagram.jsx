"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function GlimpseOfInstagram() {
  const [instagramPosts, setInstagramPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInstagramPosts = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/instagram");

        if (!response.ok) {
          throw new Error("Failed to fetch Instagram posts");
        }

        const data = await response.json();
        setInstagramPosts(data);
      } catch (err) {
        console.error("Error fetching Instagram posts:", err);
        setError(err.message);

        // Fallback to sample data if API fails
        setInstagramPosts([
          {
            id: 1,
            media_url: "/instagram/post1.jpg",
            caption: "Security team on duty",
            like_count: 124,
            comments_count: 5,
          },
          {
            id: 2,
            media_url: "/instagram/post2.jpg",
            caption: "Training our security dogs",
            like_count: 210,
            comments_count: 8,
          },
          {
            id: 3,
            media_url: "/instagram/post3.jpg",
            caption: "Site inspection",
            like_count: 98,
            comments_count: 3,
          },
          {
            id: 4,
            media_url: "/instagram/post4.jpg",
            caption: "Team meeting",
            like_count: 156,
            comments_count: 7,
          },
          {
            id: 5,
            media_url: "/instagram/post5.jpg",
            caption: "Patrol duties",
            like_count: 187,
            comments_count: 12,
          },
          {
            id: 6,
            media_url: "/instagram/post6.jpg",
            caption: "Client appreciation",
            like_count: 234,
            comments_count: 9,
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchInstagramPosts();
  }, []);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { y: 50, opacity: 0 },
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

  // Format numbers for display (e.g., 1000 -> 1k)
  const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "k";
    }
    return num.toString();
  };

  if (loading) {
    return (
      <section className="py-20 lg:py-28 bg-gradient-to-b from-white to-gray-50">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 lg:mb-20">
            <div className="inline-flex items-center justify-center mb-6">
              <div className="w-16 h-1 bg-[#ED1D2B] rounded-full"></div>
              <span className="mx-4 text-[#ED1D2B] text-sm font-semibold tracking-widest uppercase">
                Social Feed
              </span>
              <div className="w-16 h-1 bg-[#ED1D2B] rounded-full"></div>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Glimpse of <span className="text-[#ED1D2B]">Instagram</span>
            </h2>
            <p className="text-md text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Follow us on Instagram for behind-the-scenes content, security
              tips, and updates from our team
            </p>
          </div>

          {/* Loading skeleton */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[...Array(6)].map((_, index) => (
              <div
                key={index}
                className="instagram-post group relative overflow-hidden rounded-2xl bg-gray-200 animate-pulse aspect-square"
              >
                <div className="w-full h-full bg-gray-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-white to-gray-50">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#ED1D2B] to-white opacity-20"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16 lg:mb-20"
        >
          <div className="inline-flex items-center justify-center mb-6">
            <div className="w-16 h-1 bg-[#ED1D2B] rounded-full"></div>
            <span className="mx-4 text-[#ED1D2B] text-sm font-semibold tracking-widest uppercase">
              Social Feed
            </span>
            <div className="w-16 h-1 bg-[#ED1D2B] rounded-full"></div>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Glimpse of <span className="text-[#ED1D2B]">Instagram</span>
          </h2>

          <p className="text-md text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Follow us on Instagram for behind-the-scenes content, security tips,
            and updates from our team
          </p>
        </motion.div>

        {/* Error message if there was an error */}
        {error && (
          <div className="text-center mb-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-yellow-700">
              ⚠️ Unable to load Instagram posts: {error}
            </p>
            <p className="text-yellow-600 text-sm mt-1">
              Displaying sample posts instead
            </p>
          </div>
        )}

        {/* Instagram Posts Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
        >
          {instagramPosts.map((post) => (
            <motion.div
              key={post.id}
              variants={item}
              className="instagram-post group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-[#ED1D2B]/30 aspect-square"
            >
              <div className="relative w-full h-full">
                <Image
                  src={post.media_url || post.image}
                  alt={post.caption || "Instagram post"}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    // Fallback to a default image if the Instagram image fails to load
                    e.target.src = "/instagram/post1.jpg";
                  }}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                  <div className="text-white">
                    <p className="text-sm mb-2 line-clamp-2">
                      {post.caption || "Check out this post!"}
                    </p>
                    <div className="flex space-x-4 text-xs">
                      <span className="flex items-center">
                        ❤️ {formatNumber(post.like_count)}
                      </span>
                      <span className="flex items-center">
                        💬 {formatNumber(post.comments_count)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Instagram Icon */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <a
                    href={post.permalink || "https://www.instagram.com/wisek9"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white rounded-full p-2 block"
                  >
                    <svg
                      className="w-6 h-6 text-[#ED1D2B]"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Follow Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <a
            href="https://www.instagram.com/wisek9"
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-flex items-center justify-center bg-[#ED1D2B] hover:bg-[#c01522] text-white px-8 py-4 rounded-full font-bold text-md shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 group overflow-hidden"
          >
            <span className="relative z-10">Follow Us @wisek9</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#ED1D2B] to-[#c01522] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          </a>
        </motion.div>
      </div>

      {/* Subtle background elements */}
      <div className="absolute top-1/4 left-10 w-32 h-32 bg-[#ED1D2B]/5 rounded-full blur-2xl -z-10"></div>
      <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-[#ED1D2B]/5 rounded-full blur-2xl -z-10"></div>
    </section>
  );
}
