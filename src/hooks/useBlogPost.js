import { useState, useEffect } from "react";
import {
  getBlogPosts,
  getBlogPostBySlug,
} from "../services/Blog-post/blogPostServices";

const useBlogPosts = () => {
  const [blogPosts, setBlogPosts] = useState([]);
  const [selectedBlogPost, setSelectedBlogPost] = useState(null);

  const fetchBlogPosts = async () => {
    const data = await getBlogPosts();
    setBlogPosts(data);
  };

  const fetchBlogPostBySlug = async (slug) => {
    const data = await getBlogPostBySlug(slug);
    setSelectedBlogPost(data);
  };

  useEffect(() => {
    fetchBlogPosts();
  }, []);

  return {
    blogPosts,
    setBlogPosts,
    fetchBlogPosts,
    selectedBlogPost,
    fetchBlogPostBySlug,
  };
};

export default useBlogPosts;
