import { addService, editService, deleteService } from "./serviceService";

export const handleAddService = async (
  e,
  newService,
  fetchServices,
  closeModal
) => {
  e.preventDefault();
  try {
    await addService(newService);
    fetchServices();
    closeModal();
    alert("Layanan berhasil ditambahkan!");
  } catch (error) {
    alert("Gagal menambahkan layanan!");
    console.error(error);
  }
};

export const handleEditService = async (
  e,
  currentService,
  newService,
  fetchServices,
  closeModal
) => {
  e.preventDefault();
  if (!currentService) return;

  try {
    await editService(currentService.id, newService);
    fetchServices();
    closeModal();
    alert("Layanan berhasil diperbarui!");
  } catch (error) {
    alert("Gagal memperbarui layanan!");
    console.error(error);
  }
};

export const handleDeleteService = async (id, fetchServices, setIsLoading) => {
  setIsLoading(true); // Aktifkan loading sebelum memulai
  const isConfirmed = window.confirm(
    "Apakah Anda yakin ingin menghapus layanan ini?"
  );
  if (!isConfirmed) {
    setIsLoading(false); // Matikan loading jika pengguna membatalkan
    return;
  }

  try {
    await deleteService(id);
    await fetchServices();
    alert("Layanan berhasil dihapus!");
  } catch (error) {
    alert("Gagal menghapus layanan!");
    console.error(error);
  } finally {
    setIsLoading(false); // Pastikan loading dimatikan setelah selesai
  }
};

export const handleSearchService = (
  e,
  services,
  setServices,
  fetchServices,
  setSearchKeyword
) => {
  const keyword = e.target.value.toLowerCase();
  setSearchKeyword(keyword);
  if (!keyword.trim()) return fetchServices();
  setServices(
    services.filter(
      (service) =>
        service.title.toLowerCase().includes(keyword) ||
        service.desc.toLowerCase().includes(keyword)
    )
  );
};
