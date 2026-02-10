import React, { useState } from "react";
import { FaCogs } from "react-icons/fa";
import Layout from "../../components/Layouts/PanelLayout";
import useService from "../../hooks/useService";
import Table from "../../components/Tables/ServiceTable";
import SearchBar from "../../components/UI/SearchBar";
import Modal from "../../components/UI/Modal";
import usePagination from "../../services/Pagination/paginationHandler";
import {
  handleAddService,
  handleEditService,
  handleDeleteService,
  handleSearchService,
} from "../../services/Services/serviceHandlers";
import Button from "../../components/UI/Button";
import Pagination from "../../components/UI/Pagination";
import LoadingSpinner from "../../components/UI/LoadingSpinner";

const ServiceManagement = () => {
  const { services, setServices, fetchServices } = useService();
  const [searchKeyword, setSearchKeyword] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [currentService, setCurrentService] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [newService, setNewService] = useState({
    title: "",
    desc: "",
    image: "",
  });

  // Pagination (8 Services Per Page)
  const { paginatedData, currentPage, nextPage, prevPage } = usePagination(
    services,
    10 
  );
  const totalPages = Math.ceil(services.length / 10);

  const openAddModal = () => {
    setModalMode("add");
    setNewService({ title: "", desc: "", image: "" });
    setIsModalOpen(true);
  };

  const openEditModal = (service) => {
    setModalMode("edit");
    setNewService(service);
    setCurrentService(service);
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
        await handleAddService(
          e,
          newService,
          fetchServices,
          closeModal,
          setIsLoading
        );
      } else {
        await handleEditService(
          e,
          currentService,
          newService,
          fetchServices,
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
      {isLoading && <LoadingSpinner />} {/* Spinner muncul di tengah */}
      <div className="p-4 md:p-6 lg:p-8">
        <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
          <FaCogs className="text-xl md:text-2xl lg:text-3xl text-blue-600" />
          <div>
            <h1 className="text-lg md:text-xl font-semibold text-gray-800">
              Service Management
            </h1>
            <p className="text-gray-600 text-xs">
              Kelola layanan perusahaan, tambahkan layanan baru, dan perbarui
              informasi.
            </p>
          </div>
        </div>

        <div className="border-b mb-4 md:mb-6"></div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-0 justify-between mb-4">
          <SearchBar
            value={searchKeyword}
            onChange={(e) =>
              handleSearchService(
                e,
                services,
                setServices,
                fetchServices,
                setSearchKeyword
              )
            }
          />
          <Button
            onClick={openAddModal}
            className="bg-blue-600 text-white font-light text-xs px-5 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-500 transition duration-200 shadow-md"
          >
            + Add Service
          </Button>
        </div>

        <Table
          services={paginatedData}
          onDelete={async (id) => {
            setIsLoading(true);
            await handleDeleteService(id, fetchServices, setIsLoading);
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
          {modalMode === "add" ? "Add Service" : "Edit Service"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-2.5 md:space-y-3">
          <input
            type="text"
            placeholder="Title"
            className="w-full px-3 md:px-4 py-2 text-sm md:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={newService.title}
            onChange={(e) =>
              setNewService({ ...newService, title: e.target.value })
            }
            required
          />
          <textarea
            placeholder="Description"
            rows="3"
            className="w-full px-3 md:px-4 py-2 text-sm md:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            value={newService.desc}
            onChange={(e) =>
              setNewService({ ...newService, desc: e.target.value })
            }
            required
          />
          <input
            type="file"
            accept="image/*"
            className="w-full px-3 md:px-4 py-2 text-xs md:text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) =>
              setNewService({ ...newService, image: e.target.files[0] })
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
                ? "Add Service"
                : "Save Changes"}
            </Button>
          </div>
        </form>
      </Modal>
    </Layout>
  );
};

export default ServiceManagement;
