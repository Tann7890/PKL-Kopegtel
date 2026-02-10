import React, { useState } from "react";
import { FaComment } from "react-icons/fa";
import Layout from "../../components/Layouts/PanelLayout";
import useTestimonials from "../../hooks/useTestimonial";
import TestimonialTable from "../../components/Tables/TestimonialTable";
import SearchBar from "../../components/UI/SearchBar";
import Modal from "../../components/UI/Modal";
import Button from "../../components/UI/Button";
import Pagination from "../../components/UI/Pagination";
import usePagination from "../../services/Pagination/paginationHandler";
import LoadingSpinner from "../../components/UI/LoadingSpinner";
import {
  handleAddTestimonial,
  handleEditTestimonial,
  handleDeleteTestimonial,
} from "../../services/Testimonials/testimonialHandler";

const TestimonialManagement = () => {
  const { testimonials, setTestimonials, fetchTestimonials } =
    useTestimonials();
  const [searchKeyword, setSearchKeyword] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [isLoading, setIsLoading] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(null);
  const [newTestimonial, setNewTestimonial] = useState({
    client_name: "",
    position: "",
    message: "",
    rating: 1,
    photo: "",
  });

  const filteredTestimonials = testimonials.filter((testimonial) =>
    testimonial.client_name.toLowerCase().includes(searchKeyword.toLowerCase())
  );

  const { paginatedData, currentPage, nextPage, prevPage } = usePagination(
    filteredTestimonials,
    8
  );
  const totalPages = Math.ceil(filteredTestimonials.length / 8);

  const openAddModal = () => {
    setModalMode("add");
    setNewTestimonial({
      client_name: "",
      position: "",
      message: "",
      rating: 1,
      photo: "",
    });
    setIsModalOpen(true);
  };

  const openEditModal = (testimonial) => {
    setModalMode("edit");
    setCurrentTestimonial(testimonial);
    setNewTestimonial({
      client_name: testimonial.client_name,
      position: testimonial.position,
      message: testimonial.message,
      rating: testimonial.rating,
      photo: testimonial.photo,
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
        await handleAddTestimonial(
          e,
          newTestimonial,
          fetchTestimonials,
          closeModal
        );
      } else {
        await handleEditTestimonial(
          e,
          currentTestimonial,
          newTestimonial,
          fetchTestimonials,
          closeModal
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      {isLoading && <LoadingSpinner />} {/* Spinner di tengah layar */}
      <div className="p-4 md:p-6 lg:p-8">
        <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
          <FaComment className="text-xl md:text-2xl lg:text-3xl text-blue-600" />
          <div>
            <h1 className="text-lg md:text-xl font-semibold text-gray-800">
              Testimonial Management
            </h1>
            <p className="text-gray-600 text-xs">
              Kelola testimonial klien dan perbarui informasi mereka.
            </p>
          </div>
        </div>

        <div className="border-b mb-4 md:mb-6"></div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-0 justify-between mb-4">
          <SearchBar
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
          />
          <Button
            onClick={openAddModal}
            className="bg-blue-600 text-white font-light text-xs px-5 py-2 rounded-lg"
          >
            + Add Testimonial
          </Button>
        </div>

        {paginatedData.length > 0 ? (
          <>
            <TestimonialTable
              testimonials={paginatedData}
              onDelete={async (id) => {
                setIsLoading(true);
                await handleDeleteTestimonial(id, fetchTestimonials);
                setIsLoading(false);
              }}
              onEdit={openEditModal}
            />
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onNext={nextPage}
              onPrev={prevPage}
            />
          </>
        ) : (
          <div className="text-center text-gray-600 mt-6 md:mt-10">
            <p className="text-base md:text-lg">🚀 No testimonials found.</p>
            <p className="text-xs md:text-sm">Tambahkan testimonial baru.</p>
          </div>
        )}
      </div>
      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <h2 className="text-base md:text-lg font-semibold text-gray-700 mb-3 md:mb-4 text-center">
          {modalMode === "add" ? "Add Testimonial" : "Edit Testimonial"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-2.5 md:space-y-3">
          <input
            type="text"
            placeholder="Client Name"
            value={newTestimonial.client_name}
            className="w-full px-3 md:px-4 py-2 text-sm md:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            onChange={(e) =>
              setNewTestimonial({
                ...newTestimonial,
                client_name: e.target.value,
              })
            }
          />
          <input
            type="text"
            placeholder="Position"
            value={newTestimonial.position}
            className="w-full px-3 md:px-4 py-2 text-sm md:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            onChange={(e) =>
              setNewTestimonial({ ...newTestimonial, position: e.target.value })
            }
          />
          <textarea
            placeholder="Message"
            rows="3"
            value={newTestimonial.message}
            className="w-full px-3 md:px-4 py-2 text-sm md:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            required
            onChange={(e) =>
              setNewTestimonial({ ...newTestimonial, message: e.target.value })
            }
          />
          <div>
            <label className="block text-xs md:text-sm font-medium text-gray-700 mb-1">
              Rating (1-10)
            </label>
            <input
              type="number"
              min="1"
              max="10"
              value={newTestimonial.rating}
              className="w-full px-3 md:px-4 py-2 text-sm md:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              onChange={(e) =>
                setNewTestimonial({
                  ...newTestimonial,
                  rating: Number(e.target.value),
                })
              }
            />
          </div>
          <input
            type="file"
            accept="image/*"
            className="w-full px-3 md:px-4 py-2 text-xs md:text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) =>
              setNewTestimonial({ ...newTestimonial, photo: e.target.files[0] })
            }
          />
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
                ? "Add Testimonial"
                : "Save Changes"}
            </Button>
          </div>
        </form>
      </Modal>
    </Layout>
  );
};

export default TestimonialManagement;
