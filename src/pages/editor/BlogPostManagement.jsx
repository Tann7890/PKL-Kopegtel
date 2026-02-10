import React, { useState } from "react";
import { FaBlog } from "react-icons/fa";
import Layout from "../../components/Layouts/PanelLayout";
import useBlogPosts from "../../hooks/useBlogPost";
import Table from "../../components/Tables/BlogPostTable";
import SearchBar from "../../components/UI/SearchBar";
import Modal from "../../components/UI/Modal";
import usePagination from "../../services/Pagination/paginationHandler";
import {
  handleAddBlogPost,
  handleEditBlogPost,
  handleDeleteBlogPost,
  handleSearchBlogPost,
} from "../../services/Blog-post/blogPostHandlers";
import Button from "../../components/UI/Button";
import Pagination from "../../components/UI/Pagination";
import LoadingSpinner from "../../components/UI/LoadingSpinner";

const BlogPostManagement = () => {
  const { blogPosts, setBlogPosts, fetchBlogPosts } = useBlogPosts();
  const [searchKeyword, setSearchKeyword] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [currentBlogPost, setCurrentBlogPost] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [newBlogPost, setNewBlogPost] = useState({
    title: "",
    content: "",
    image: "",
  });

  const { paginatedData, currentPage, nextPage, prevPage } = usePagination(
    blogPosts,
    6
  );
  const totalPages = Math.ceil(blogPosts.length / 6);

  const openAddModal = () => {
    setModalMode("add");
    setNewBlogPost({ title: "", content: "", image: "" });
    setIsModalOpen(true);
  };

  const openEditModal = (blogPost) => {
    setModalMode("edit");
    setCurrentBlogPost(blogPost);
    setNewBlogPost({
      title: blogPost.title,
      content: blogPost.content,
      image: blogPost.image,
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (modalMode === "add") {
        await handleAddBlogPost(
          e,
          newBlogPost,
          fetchBlogPosts,
          closeModal,
          setIsLoading
        );
      } else {
        await handleEditBlogPost(
          e,
          currentBlogPost,
          newBlogPost,
          fetchBlogPosts,
          closeModal,
          setIsLoading
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      {isLoading && <LoadingSpinner />} {/* Spinner selalu muncul di tengah */}
      <div className="p-4 md:p-6 lg:p-8">
        <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
          <FaBlog className="text-xl md:text-2xl lg:text-3xl text-blue-600" />
          <div>
            <h1 className="text-lg md:text-xl font-semibold text-gray-800">
              Blog Post Management
            </h1>
            <p className="text-gray-600 text-xs">
              Kelola blog perusahaan, tambahkan blog baru, dan perbarui
              informasi.
            </p>
          </div>
        </div>

        <div className="border-b mb-4 md:mb-6"></div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-0 justify-between mb-4">
          <SearchBar
            value={searchKeyword}
            onChange={(e) =>
              handleSearchBlogPost(
                e,
                blogPosts,
                setBlogPosts,
                fetchBlogPosts,
                setSearchKeyword
              )
            }
          />
          <Button
            onClick={openAddModal}
            className="bg-blue-600 text-white font-light text-xs px-5 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-500 transition duration-200 shadow-md"
          >
            + Add Blog Post
          </Button>
        </div>

        <Table
          blogPosts={paginatedData}
          onDelete={async (id) => {
            setIsLoading(true);
            await handleDeleteBlogPost(id, fetchBlogPosts, setIsLoading);
          }}
          onEdit={openEditModal}
        />

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onNext={nextPage}
          onPrev={prevPage}
        />
      </div>
      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <h2 className="text-base md:text-lg font-semibold text-gray-700 mb-3 md:mb-4 text-center">
          {modalMode === "add" ? "Add Blog Post" : "Edit Blog Post"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-2.5 md:space-y-3">
          <div>
            <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1">
              Title
            </label>
            <input
              type="text"
              placeholder="Title"
              className="w-full px-3 md:px-4 py-2 text-sm md:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={newBlogPost.title}
              onChange={(e) =>
                setNewBlogPost({ ...newBlogPost, title: e.target.value })
              }
              required
            />
          </div>
          <div>
            <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1">
              Konten
            </label>
            <textarea
              placeholder="Content"
              rows="3"
              className="w-full px-3 md:px-4 py-2 text-sm md:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              value={newBlogPost.content}
              onChange={(e) =>
                setNewBlogPost({ ...newBlogPost, content: e.target.value })
              }
              required
            />
          </div>
          <div>
            <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1">
              Image
            </label>
            <input
              type="file"
              className="w-full px-3 md:px-4 py-2 text-xs md:text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              accept="image/*"
              onChange={(e) =>
                setNewBlogPost({ ...newBlogPost, image: e.target.files[0] })
              }
            />
          </div>

          <div className="flex flex-col sm:flex-row justify-end gap-2 md:gap-3 pt-2">
            <Button
              onClick={closeModal}
              className="bg-gray-500 text-white px-4 py-2 text-sm md:text-base rounded-lg hover:bg-gray-600 transition"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 text-sm md:text-base rounded-lg hover:bg-blue-700 transition"
              disabled={isLoading}
            >
              {isLoading
                ? "Processing..."
                : modalMode === "add"
                ? "Add Blog Post"
                : "Save Changes"}
            </Button>
          </div>
        </form>
      </Modal>
    </Layout>
  );
};

export default BlogPostManagement;
