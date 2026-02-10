import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getBlogPostBySlug } from "../../services/Blog-post/blogPostServices";
import LoadingSpinner from "../../components/UI/LoadingSpinner";
import Layout from "../../components/Layouts/UserLayout";
import { FaArrowLeft, FaCalendarAlt, FaUser } from "react-icons/fa";

const BlogDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [blogPost, setBlogPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBlogPost = async () => {
      try {
        const data = await getBlogPostBySlug(slug);
        setBlogPost(data);
      } catch (error) {
        console.error("Gagal mengambil blog post:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBlogPost();
  }, [slug]);

  if (isLoading) {
    return (
      <Layout>
        <div className="flex justify-center items-center min-h-[60vh] pt-20">
          <LoadingSpinner />
        </div>
      </Layout>
    );
  }

  if (!blogPost) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] pt-20 px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            Artikel Tidak Ditemukan
          </h2>
          <p className="text-gray-500 mt-2 mb-6">
            Maaf, artikel yang Anda cari mungkin sudah dihapus atau URL salah.
          </p>
          <button
            onClick={() => navigate("/blog")}
            className="px-6 py-2 bg-blue-600 text-white font-medium rounded-full hover:bg-blue-700 transition"
          >
            Kembali ke Blog
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <article className="min-h-screen bg-white pt-24 pb-16 font-Poppins">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-8 transition-colors"
          >
            <FaArrowLeft className="text-sm transition-transform group-hover:-translate-x-1" />
            <span className="text-sm font-medium">Kembali</span>
          </button>

          {/* Header */}
          <header className="mb-8 md:mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4 md:mb-6">
              {blogPost.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <FaCalendarAlt className="text-blue-500" />
                <span>
                  {new Date(blogPost.published_at).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>
              {blogPost.author && (
                <div className="flex items-center gap-2">
                  <FaUser className="text-blue-500" />
                  <span>{blogPost.author}</span>
                </div>
              )}
            </div>
          </header>

          {/* Featured Image */}
          {blogPost.image && (
            <div className="w-full aspect-video rounded-2xl overflow-hidden mb-10 shadow-lg">
              <img
                src={blogPost.image}
                alt={blogPost.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Content */}
          <div 
            className="prose prose-lg prose-blue max-w-none text-gray-700 leading-relaxed
              prose-headings:font-bold prose-headings:text-gray-900 
              prose-p:mb-6 prose-a:text-blue-600 prose-img:rounded-xl"
            dangerouslySetInnerHTML={{ __html: blogPost.content }}
          />

        </div>
      </article>
    </Layout>
  );
};

export default BlogDetailPage;
