import {
  addBlogPost,
  editBlogPost,
  deleteBlogPost,
  getBlogPostBySlug,
} from "./blogPostServices";

export const handleAddBlogPost = async (
  e,
  newBlogPost,
  fetchBlogPosts,
  closeModal,
  setIsLoading
) => {
  e.preventDefault();
  setIsLoading(true);
  try {
    await addBlogPost(newBlogPost);
    await fetchBlogPosts();
    closeModal();
    alert("Blog post berhasil ditambahkan!");
  } catch (error) {
    alert("Gagal menambahkan blog post!");
    console.error(error);
  } finally {
    setIsLoading(false);
  }
};

export const handleEditBlogPost = async (
  e,
  currentBlogPost,
  newBlogPost,
  fetchBlogPosts,
  closeModal,
  setIsLoading
) => {
  e.preventDefault();
  if (!currentBlogPost) return;
  setIsLoading(true);
  try {
    await editBlogPost(currentBlogPost.id, newBlogPost);
    await fetchBlogPosts();
    closeModal();
    alert("Blog post berhasil diperbarui!");
  } catch (error) {
    alert("Gagal memperbarui blog post!");
    console.error(error);
  } finally {
    setIsLoading(false);
  }
};

export const handleDeleteBlogPost = async (
  id,
  fetchBlogPosts,
  setIsLoading
) => {
  setIsLoading(true);
  const isConfirmed = window.confirm(
    "Apakah Anda yakin ingin menghapus blog post ini?"
  );
  if (!isConfirmed) {
    setIsLoading(false);
    return;
  }
  try {
    await deleteBlogPost(id);
    await fetchBlogPosts();
    alert("Blog post berhasil dihapus!");
  } catch (error) {
    alert("Gagal menghapus blog post!");
    console.error(error);
  } finally {
    setIsLoading(false);
  }
};

export const handleSearchBlogPost = (
  e,
  blogPosts,
  setBlogPosts,
  fetchBlogPosts,
  setSearchKeyword
) => {
  const keyword = e.target.value.toLowerCase();
  setSearchKeyword(keyword);
  if (!keyword.trim()) return fetchBlogPosts();
  setBlogPosts(
    blogPosts.filter(
      (post) =>
        post.title.toLowerCase().includes(keyword) ||
        post.content.toLowerCase().includes(keyword)
    )
  );
};

export const handleFetchBlogPostBySlug = async (
  slug,
  setSelectedBlogPost,
  setIsLoading
) => {
  setIsLoading(true);
  try {
    const blogPost = await getBlogPostBySlug(slug);
    setSelectedBlogPost(blogPost);
  } catch (error) {
    console.error("Gagal mengambil blog post berdasarkan slug:", error);
  } finally {
    setIsLoading(false);
  }
};
