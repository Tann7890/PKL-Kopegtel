import { useState, useEffect, useMemo } from "react";
import { getBlogPosts } from "../../services/Blog-post/blogPostServices";
import { Link } from "react-router-dom";
import Layout from "../../components/Layouts/UserLayout";
import { FaSearch, FaCalendarAlt } from "react-icons/fa";

const BlogPage = () => {
  const [blogPosts, setBlogPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchBlogPosts = async () => {
      try {
        const data = await getBlogPosts();
        const validPosts = Array.isArray(data)
          ? data.filter((post) => post && post.id)
          : [];
        setBlogPosts(validPosts);
      } catch (error) {
        console.error("Error fetching blog posts:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBlogPosts();
  }, []);

  // Filter blog posts based on search query
  const filteredPosts = useMemo(() => {
    if (!searchQuery.trim()) {
      return blogPosts;
    }
    const query = searchQuery.toLowerCase();
    return blogPosts.filter(
      (post) =>
        post.title?.toLowerCase().includes(query) ||
        post.content?.toLowerCase().includes(query)
    );
  }, [blogPosts, searchQuery]);

  // Get featured post (first post) and remaining posts
  const featuredPost = filteredPosts.length > 0 ? filteredPosts[0] : null;
  const remainingPosts = filteredPosts.slice(1);

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return "Hari ini";
    if (diffDays === 2) return "Kemarin";
    if (diffDays <= 7) return `${diffDays - 1} hari yang lalu`;

    return date.toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const stripHtml = (html) => {
    if (!html) return "";
    return html.replace(/<[^>]*>/g, "").substring(0, 150);
  };

  return (
    <Layout>
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
          {/* Header */}


          {/* Search Bar */}
          <div className="mb-12">
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 text-center md:text-left">
              Blog & Artikel
            </h1>
            <div className="relative max-w-xl">
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Cari artikel..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 text-base border-2 border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors bg-white"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-black transition-colors"
                >
                  <span className="text-xl">×</span>
                </button>
              )}
            </div>
            {searchQuery && (
              <p className="mt-2 text-sm text-gray-600">
                Menampilkan {filteredPosts.length} hasil untuk &quot;{searchQuery}&quot;
              </p>
            )}
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="text-center py-20">
              <h2 className="text-2xl font-bold text-black mb-2">
                {searchQuery ? "Tidak ada hasil ditemukan" : "Belum ada artikel"}
              </h2>
              <p className="text-gray-600">
                {searchQuery
                  ? "Coba gunakan kata kunci lain"
                  : "Artikel akan segera tersedia"}
              </p>
            </div>
          ) : (
            <div className="space-y-12">
              {/* Featured Post */}
              {featuredPost && (
                <article className="group">
                  <Link
                    to={featuredPost.slug ? `/blog/${featuredPost.slug}` : "#"}
                    className="block"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                        {featuredPost.image ? (
                          <img
                            src={featuredPost.image}
                            alt={featuredPost.title || "Featured Article"}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                            <span className="text-6xl text-gray-300">📄</span>
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col justify-center">
                        <div className="flex items-center gap-3 mb-3 text-sm text-gray-600">
                          {featuredPost.published_at && (
                            <>
                              <FaCalendarAlt />
                              <span>{formatDate(featuredPost.published_at)}</span>
                            </>
                          )}
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-black mb-4 leading-tight group-hover:underline">
                          {featuredPost.title || "Untitled"}
                        </h2>
                        {featuredPost.content && (
                          <p className="text-lg text-gray-700 leading-relaxed line-clamp-3">
                            {stripHtml(featuredPost.content)}...
                          </p>
                        )}
                        <div className="mt-6 text-black font-semibold group-hover:underline">
                          Baca selengkapnya →
                        </div>
                      </div>
                    </div>
                  </Link>
                </article>
              )}

              {/* Grid Posts */}
              {remainingPosts.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {remainingPosts.map((post) => (
                    <article key={post.id} className="group">
                      <Link
                        to={post.slug ? `/blog/${post.slug}` : "#"}
                        className="block"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden bg-gray-100 mb-4">
                          {post.image ? (
                            <img
                              src={post.image}
                              alt={post.title || "Blog Image"}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                              <span className="text-4xl text-gray-300">📄</span>
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mb-2 text-xs text-gray-600">
                          {post.published_at && (
                            <>
                              <FaCalendarAlt className="text-xs" />
                              <span>{formatDate(post.published_at)}</span>
                            </>
                          )}
                        </div>
                        <h3 className="text-xl font-bold text-black mb-2 line-clamp-2 group-hover:underline leading-tight">
                          {post.title || "Untitled"}
                        </h3>
                        {post.content && (
                          <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed">
                            {stripHtml(post.content)}...
                          </p>
                        )}
                      </Link>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default BlogPage;
