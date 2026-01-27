import { blogData } from '../../../utils/blogData';
import Link from 'next/link';
import Image from 'next/image';

// Generate static params for all blog posts
export async function generateStaticParams() {
  return blogData.map((post) => ({
    id: post.id.toString(),
  }));
}

// Generate metadata for each blog post
export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const postId = parseInt(resolvedParams.id);
  const post = blogData.find(p => p.id === postId);
  
  if (!post) {
    return {
      title: 'Blog Post Not Found - Wise-K9 Security Services',
      description: 'The requested blog post could not be found.',
    };
  }

  return {
    title: `${post.title} - Wise-K9 Security Services`,
    description: post.metaDescription || post.excerpt,
  };
}

export default async function BlogPostPage({ params }) {
  const resolvedParams = await params;
  const postId = parseInt(resolvedParams.id);
  const post = blogData.find(p => p.id === postId);

  // Return "Not Found" when post doesn't exist
  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Blog Post Not Found</h1>
          <p className="text-gray-600 mb-8">The blog post you're looking for doesn't exist.</p>
          <Link 
            href="/blogs" 
            className="inline-block bg-[#ED1C2A] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#c01522] transition-colors"
          >
            Back to All Blogs
          </Link>
        </div>
      </div>
    );
  }

  // Format the content - split by paragraphs
  const contentParagraphs = post.content.split('\n\n').filter(p => p.trim());

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <Link 
            href="/" 
            className="text-sm text-gray-600 hover:text-[#ED1C2A] transition-colors"
          >
            Home
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <Link 
            href="/blogs" 
            className="text-sm text-gray-600 hover:text-[#ED1C2A] transition-colors"
          >
            Blogs
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-sm text-gray-400 truncate max-w-xs md:max-w-md">{post.title}</span>
        </nav>

        {/* Article Header */}
        <article className="bg-white rounded-2xl shadow-lg overflow-hidden mb-12">
          <div className="relative h-64 md:h-96">
            <Image
              src={post.imageUrl}
              alt={post.title}
              fill
              className="object-cover"
            />
          </div>
          
          <div className="p-8 md:p-12">
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="inline-block px-4 py-2 text-sm font-semibold text-[#ED1C2A] bg-[#ED1C2A]/10 rounded-full">
                {post.category}
              </span>
              <span className="text-sm text-gray-600">{post.readTime}</span>
              <span className="text-sm text-gray-600">•</span>
              <span className="text-sm text-gray-600">
                {new Date(post.date).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </span>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">{post.title}</h1>
            
            <div className="flex items-center mb-8">
              <div className="flex items-center">
                <span className="text-gray-600">By</span>
                <span className="ml-2 font-medium text-gray-900">{post.author}</span>
              </div>
            </div>
            
            {/* Content - rendered as paragraphs */}
            <div className="prose prose-lg max-w-none">
              {contentParagraphs.map((paragraph, index) => (
                <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
            
            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="mt-10 pt-6 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag, index) => (
                    <span 
                      key={index} 
                      className="inline-block px-3 py-1 text-xs font-medium text-gray-700 bg-gray-100 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </article>

        {/* Related Posts Section */}
        {blogData.filter(p => p.id !== post.id && p.category === post.category).length > 0 && (
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blogData
                .filter(p => p.id !== post.id && p.category === post.category)
                .slice(0, 2)
                .map((relatedPost) => (
                  <Link 
                    key={relatedPost.id} 
                    href={`/blogs/${relatedPost.id}`}
                    className="block bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
                  >
                    <div className="p-6">
                      <div className="flex items-start">
                        <div className="relative w-24 h-16 flex-shrink-0 mr-4">
                          <Image
                            src={relatedPost.imageUrl}
                            alt={relatedPost.title}
                            fill
                            className="object-cover rounded-lg"
                          />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900 mb-1 line-clamp-2">
                            {relatedPost.title}
                          </h3>
                          <p className="text-sm text-gray-600 line-clamp-2">
                            {relatedPost.excerpt}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))
              }
            </div>
          </section>
        )}

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-[#ED1C2A] to-[#c01522] rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">Need Security Solutions?</h3>
          <p className="mb-6 max-w-2xl mx-auto">
            Contact Wise-K9 for professional, SIA-licensed security services tailored to your needs.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              href="/contact" 
              className="bg-white text-[#ED1C2A] px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
            >
              Get in Touch
            </Link>
            <Link 
              href="/services" 
              className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors"
            >
              View Services
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}