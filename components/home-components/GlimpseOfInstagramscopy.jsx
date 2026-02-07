'use client';

import { useEffect, useState, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectCoverflow } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

export default function InstagramSlider() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState(null);
  const iframeRef = useRef(null);

  useEffect(() => {
    // Try to extract posts from Fouita iframe
    const extractPosts = () => {
      try {
        if (iframeRef.current) {
          const iframeDoc = iframeRef.current.contentDocument || iframeRef.current.contentWindow?.document;
          
          if (iframeDoc) {
            // Try to find Instagram post elements
            const postElements = iframeDoc.querySelectorAll('img, a[href*="instagram.com"]');
            
            if (postElements.length > 0) {
              const extractedPosts = [];
              const seenImages = new Set();

              postElements.forEach((element) => {
                let image = '';
                let link = '';

                if (element.tagName === 'IMG') {
                  image = element.src;
                  const parentLink = element.closest('a');
                  if (parentLink) link = parentLink.href;
                } else if (element.tagName === 'A') {
                  link = element.href;
                  const img = element.querySelector('img');
                  if (img) image = img.src;
                }

                if (image && !seenImages.has(image)) {
                  seenImages.add(image);
                  extractedPosts.push({
                    id: extractedPosts.length,
                    image,
                    link: link || '#'
                  });
                }
              });

              if (extractedPosts.length > 0) {
                setPosts(extractedPosts);
                setLoading(false);
              }
            }
          }
        }
      } catch (error) {
        console.log('Cannot access iframe content (CORS restriction). Using fallback method.');
        // Fallback: Use dummy data or keep iframe visible
        setLoading(false);
      }
    };

    // Wait for iframe to load
    const timer = setTimeout(() => {
      extractPosts();
    }, 3000);

    const interval = setInterval(extractPosts, 2000);

    // Cleanup after 10 seconds
    const cleanup = setTimeout(() => {
      clearInterval(interval);
      setLoading(false);
    }, 10000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
      clearTimeout(cleanup);
    };
  }, []);

  const openModal = (post) => {
    setSelectedPost(post);
  };

  const closeModal = () => {
    setSelectedPost(null);
  };

  return (
    <>
      {/* Hidden iframe to load Fouita widget */}
      <iframe 
        ref={iframeRef}
        src="https://emb.fouita.com/widget/0x3c783e/ftn3pll4jk" 
        title="Instagram Feed"
        className="absolute left-[-9999px] invisible pointer-events-none"
        width="100%" 
        height="500"
      />

      {/* Custom Slider Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto">
          {/* Section Title */}
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
            Glimpse of Instagram
          </h2>

          {/* Loading State */}
          {loading && posts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-16 h-16 border-4 border-gray-200 border-t-pink-600 rounded-full animate-spin"></div>
              <p className="mt-6 text-lg text-gray-600 font-medium">Loading Instagram posts...</p>
            </div>
          ) : posts.length > 0 ? (
            /* Custom Slider with extracted posts */
            <Swiper
              modules={[Navigation, Pagination, Autoplay, EffectCoverflow]}
              effect="coverflow"
              grabCursor={true}
              centeredSlides={true}
              slidesPerView="auto"
              coverflowEffect={{
                rotate: 50,
                stretch: 0,
                depth: 100,
                modifier: 1,
                slideShadows: true,
              }}
              pagination={{ 
                clickable: true,
                dynamicBullets: true,
              }}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              navigation={true}
              loop={posts.length > 3}
              className="instagram-swiper"
            >
              {posts.map((post) => (
                <SwiperSlide key={post.id} className="!w-80">
                  <div 
                    onClick={() => openModal(post)}
                    className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2"
                  >
                    {/* Image */}
                    <div className="aspect-square overflow-hidden">
                      <img 
                        src={post.image}
                        alt={`Instagram post ${post.id + 1}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-600/90 via-pink-600/90 to-orange-500/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4">
                      {/* Instagram Icon */}
                      <svg 
                        className="w-16 h-16 text-white drop-shadow-lg" 
                        viewBox="0 0 24 24" 
                        fill="currentColor"
                      >
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                      <span className="text-white text-xl font-bold uppercase tracking-wider drop-shadow-lg">
                        View Post
                      </span>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            /* Fallback: Show original Fouita iframe */
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <iframe 
                src="https://emb.fouita.com/widget/0x3c783e/ftn3pll4jk" 
                title="Carousel Instagram Feed"
                width="100%" 
                height="500"
                className="rounded-xl"
              />
            </div>
          )}
        </div>
      </section>

      {/* Modal */}
      {selectedPost && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-fadeIn"
          onClick={closeModal}
        >
          <div 
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden animate-slideUp"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 w-12 h-12 bg-black/70 hover:bg-black/90 rounded-full flex items-center justify-center transition-all duration-200 hover:rotate-90 z-10"
            >
              <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Image */}
            <img 
              src={selectedPost.image}
              alt="Instagram post"
              className="w-full"
            />

            {/* View on Instagram Button */}
            <a
              href={selectedPost.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 m-6 py-4 px-8 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 text-white font-bold text-lg rounded-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              View on Instagram
            </a>
          </div>
        </div>
      )}

      <style jsx global>{`
        .instagram-swiper {
          padding: 40px 0 80px;
        }

        .instagram-swiper .swiper-slide {
          transition: all 0.3s ease;
        }

        .swiper-button-next,
        .swiper-button-prev {
          background: white;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        .swiper-button-next:after,
        .swiper-button-prev:after {
          font-size: 1.2rem;
          color: #1f2937;
          font-weight: bold;
        }

        .swiper-pagination-bullet {
          width: 12px;
          height: 12px;
          background: #cbd5e1;
        }

        .swiper-pagination-bullet-active {
          background: linear-gradient(to right, #9333ea, #db2777, #f59e0b);
          width: 32px;
          border-radius: 6px;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from { 
            transform: translateY(50px);
            opacity: 0;
          }
          to { 
            transform: translateY(0);
            opacity: 1;
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.2s ease;
        }

        .animate-slideUp {
          animation: slideUp 0.3s ease;
        }
      `}</style>
    </>
  );
}