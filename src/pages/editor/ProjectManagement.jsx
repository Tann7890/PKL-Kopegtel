import React, { useState } from "react";
import { FaProjectDiagram } from "react-icons/fa";
import Layout from "../../components/Layouts/PanelLayout";
import useProjects from "../../hooks/useProjects";
import Table from "../../components/Tables/ProjectTable";
import SearchBar from "../../components/UI/SearchBar";
import Modal from "../../components/UI/Modal";
import usePagination from "../../services/Pagination/paginationHandler";
import {
  handleAddProject,
  handleEditProject,
  handleDeleteProject,
  handleSearchProject,
} from "../../services/Projects/projectHandlers";
import Button from "../../components/UI/Button";
import Pagination from "../../components/UI/Pagination";
import LoadingSpinner from "../../components/UI/LoadingSpinner";

const ProjectManagement = () => {
  const { projects, setProjects, fetchProjects } = useProjects();
  const [searchKeyword, setSearchKeyword] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [currentProject, setCurrentProject] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [newProject, setNewProject] = useState({
    title: "",
    desc: "",
    client: "",
    date: "",
    image: "",
  });

  const { paginatedData, currentPage, nextPage, prevPage } = usePagination(
    projects,
    10
  );
  const totalPages = Math.ceil(projects.length / 10);

  const openAddModal = () => {
    setModalMode("add");
    setNewProject({ title: "", desc: "", client: "", date: "", image: "" });
    setIsModalOpen(true);
  };
  const openEditModal = (project) => {
    setModalMode("edit");
    setCurrentProject(project);
    setNewProject({
      title: project.title,
      desc: project.desc,
      client: project.client,
      date: project.date ? convertDateToYYYYMMDD(project.date) : "",
      image: project.image,
    });
    setIsModalOpen(true);
  };

  const convertDateToYYYYMMDD = (dateString) => {
    if (!dateString) return "";

    const parts = dateString.split("/");
    if (parts.length !== 3) return ""; // Cegah error jika format tidak sesuai

    let [day, month, year] = parts;

    // Pastikan angka memiliki dua digit
    day = day.padStart(2, "0");
    month = month.padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading) return; // Mencegah klik berulang saat loading
    setIsLoading(true);
    try {
      if (modalMode === "add") {
        await handleAddProject(
          e,
          newProject,
          fetchProjects,
          closeModal,
          setIsLoading
        );
      } else {
        if (!currentProject) {
          alert("Project tidak ditemukan!");
          return;
        }
        await handleEditProject(
          e,
          currentProject,
          newProject,
          fetchProjects,
          closeModal,
          setIsLoading
        );
      }
    } catch (error) {
      console.error("Error handling submit:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      {isLoading && <LoadingSpinner />} {/* Spinner selalu muncul di tengah */}
      <div className="p-4 md:p-6 lg:p-8">
        <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
          <FaProjectDiagram className="text-xl md:text-2xl lg:text-3xl text-blue-600" />
          <div>
            <h1 className="text-lg md:text-xl font-semibold text-gray-800">
              Project Management
            </h1>
            <p className="text-gray-600 text-xs">
              Kelola proyek perusahaan, tambahkan proyek baru, dan perbarui
              informasi.
            </p>
          </div>
        </div>

        <div className="border-b mb-4 md:mb-6"></div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-0 justify-between mb-4">
          <SearchBar
            value={searchKeyword}
            onChange={(e) =>
              handleSearchProject(
                e,
                projects,
                setProjects,
                fetchProjects,
                setSearchKeyword
              )
            }
          />
          <Button
            onClick={openAddModal}
            className="bg-blue-600 text-white font-light text-xs px-5 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-500 transition duration-200 shadow-md"
          >
            + Add Project
          </Button>
        </div>

        <Table
          projects={paginatedData}
          onEdit={openEditModal} // Pastikan ini ada!
          onDelete={async (id) => {
            setIsLoading(true);
            await handleDeleteProject(id, fetchProjects, setIsLoading);
          }}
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
          {modalMode === "add" ? "Add Project" : "Edit Project"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-2.5 md:space-y-3">
          <input
            type="text"
            placeholder="Title"
            className="w-full px-3 md:px-4 py-2 text-sm md:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={newProject.title}
            onChange={(e) =>
              setNewProject({ ...newProject, title: e.target.value })
            }
            required
          />
          <textarea
            placeholder="Description"
            rows="3"
            className="w-full px-3 md:px-4 py-2 text-sm md:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            value={newProject.desc}
            onChange={(e) =>
              setNewProject({ ...newProject, desc: e.target.value })
            }
            required
          />
          <input
            type="text"
            placeholder="Enter client"
            className="w-full px-3 md:px-4 py-2 text-sm md:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={newProject.client}
            onChange={(e) =>
              setNewProject({ ...newProject, client: e.target.value })
            }
            required
          />

          <input
            type="date"
            className="w-full px-3 md:px-4 py-2 text-sm md:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={newProject.date}
            onChange={(e) =>
              setNewProject({ ...newProject, date: e.target.value })
            }
            required
          />
          <input
            type="file"
            accept="image/*"
            className="w-full px-3 md:px-4 py-2 text-xs md:text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) =>
              setNewProject({ ...newProject, image: e.target.files[0] })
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
                ? "Add Project"
                : "Save Changes"}
            </Button>
          </div>
        </form>
      </Modal>
    </Layout>
  );
};

export default ProjectManagement;
