import { addAward, editAward, deleteAward } from "./AwardService";

export const handleAddAward = async (e, newAward, fetchAwards, closeModal) => {
  e.preventDefault();
  try {
    await addAward(newAward);
    fetchAwards();
    closeModal();
    alert("Penghargaan berhasil ditambahkan!");
  } catch (error) {
    alert("Gagal menambahkan penghargaan!");
    console.error(error);
  }
};

export const handleEditAward = async (
  e,
  currentAward,
  newAward,
  fetchAwards,
  closeModal
) => {
  e.preventDefault();
  if (!currentAward) return;

  try {
    await editAward(currentAward.id, newAward);
    fetchAwards();
    closeModal();
    alert("Penghargaan berhasil diperbarui!");
  } catch (error) {
    alert("Gagal memperbarui penghargaan!");
    console.error(error);
  }
};

export const handleDeleteAward = async (id, fetchAwards, setIsLoading) => {
  setIsLoading(true); // Aktifkan loading saat proses delete dimulai
  const isConfirmed = window.confirm(
    "Apakah Anda yakin ingin menghapus penghargaan ini?"
  );
  if (!isConfirmed) {
    setIsLoading(false);
    return;
  }

  try {
    await deleteAward(id);
    await fetchAwards();
    alert("Penghargaan berhasil dihapus!");
  } catch (error) {
    alert("Gagal menghapus penghargaan!");
    console.error(error);
  } finally {
    setIsLoading(false); // Pastikan loading berhenti setelah selesai
  }
};

export const handleSearchAward = (
  e,
  awards,
  setAwards,
  fetchAwards,
  setSearchKeyword
) => {
  const keyword = e.target.value.toLowerCase();
  setSearchKeyword(keyword);
  if (!keyword.trim()) return fetchAwards();
  setAwards(
    awards.filter(
      (award) =>
        award.title.toLowerCase().includes(keyword) ||
        award.desc.toLowerCase().includes(keyword)
    )
  );
};
