import { blogData } from '../../utils/blogData';
import Link from 'next/link';
import Image from 'next/image';
import Testimonials from '../../components/common-components/Testimonials';
import AboutCTALight from '../../components/common-components/AboutCTALight';

export const metadata = {
  title: 'Blogs - Wise-K9 Security Services',
  description: 'Latest news, insights, and articles about security services from Wise-K9',
};

export default function BlogsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <div className="h-px w-12 md:w-16 bg-[#ED1C2A]"></div>
            <span className="mx-4 text-[#ED1C2A] font-semibold text-sm md:text-base tracking-widest uppercase">
              Insights & News
            </span>
            <div className="h-px w-12 md:w-16 bg-[#ED1C2A]"></div>
          </div>
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
            Latest <span className="text-[#ED1C2A]">Security Insights</span>
          </h1>
          
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest trends, tips, and news in the security industry from Wise-K9
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogData.map((post) => (
            <div 
              key={post.id} 
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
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
                
                <Link href={`/blogs/${post.slug}`}>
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
            </div>
          ))}
        </div>
      </div>
      <Testimonials/>
      <AboutCTALight/>
    </div>
  );
}