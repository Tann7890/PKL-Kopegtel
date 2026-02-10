import { addProject, editProject, deleteProject } from "./projectService";

export const handleAddProject = async (
  e,
  newProject,
  fetchProjects,
  closeModal
) => {
  e.preventDefault();
  try {
    await addProject(newProject);
    fetchProjects();
    closeModal();
    alert("Proyek berhasil ditambahkan!");
  } catch (error) {
    alert("Gagal menambahkan proyek!");
    console.error(error);
  }
};

export const handleEditProject = async (
  e,
  currentProject,
  newProject,
  fetchProjects,
  closeModal
) => {
  e.preventDefault();
  if (!currentProject) return;

  try {
    await editProject(currentProject.id, newProject);
    fetchProjects();
    closeModal();
    alert("Proyek berhasil diperbarui!");
  } catch (error) {
    alert("Gagal memperbarui proyek!");
    console.error(error);
  }
};

export const handleDeleteProject = async (id, fetchProjects, setIsLoading) => {
  setIsLoading(true); // Aktifkan loading sebelum memulai

  const isConfirmed = window.confirm(
    "Apakah Anda yakin ingin menghapus proyek ini?"
  );
  if (!isConfirmed) {
    setIsLoading(false); // Matikan loading jika pengguna membatalkan
    return;
  }

  try {
    await deleteProject(id);
    await fetchProjects();
    alert("Proyek berhasil dihapus!");
  } catch (error) {
    alert("Gagal menghapus proyek!");
    console.error(error);
  } finally {
    setIsLoading(false); // Pastikan loading dimatikan setelah selesai
  }
};

export const handleSearchProject = (
  e,
  projects,
  setProjects,
  fetchProjects,
  setSearchKeyword
) => {
  const keyword = e.target.value.toLowerCase();
  setSearchKeyword(keyword);
  if (!keyword.trim()) return fetchProjects();
  setProjects(
    projects.filter(
      (project) =>
        project.title.toLowerCase().includes(keyword) ||
        project.desc.toLowerCase().includes(keyword)
    )
  );
};
