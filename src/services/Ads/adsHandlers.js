import {
  createAd,
  updateAd,
  deleteAd,
} from "./adsService";

export const handleAddAd = async (
  event,
  newAd,
  fetchAds,
  closeModal
) => {
  event.preventDefault();

  try {
    await createAd(newAd);
    await fetchAds();
    closeModal();
    alert("Iklan berhasil ditambahkan!");
  } catch (error) {
    alert(error.message || "Gagal menambahkan iklan.");
  }
};

export const handleEditAd = async (
  event,
  currentAd,
  updatedAd,
  fetchAds,
  closeModal
) => {
  event.preventDefault();
  if (!currentAd) return;

  try {
    await updateAd(currentAd.id, updatedAd);
    await fetchAds();
    closeModal();
    alert("Iklan berhasil diperbarui!");
  } catch (error) {
    alert(error.message || "Gagal memperbarui iklan.");
  }
};

export const handleDeleteAd = async (id, fetchAds, setIsLoading) => {
  const confirmed = window.confirm(
    "Apakah Anda yakin ingin menghapus iklan ini?"
  );
  if (!confirmed) return;

  setIsLoading(true);
  try {
    await deleteAd(id);
    await fetchAds();
    alert("Iklan berhasil dihapus!");
  } catch (error) {
    alert(error.message || "Gagal menghapus iklan.");
  } finally {
    setIsLoading(false);
  }
};

export const handleSearchAd = (
  event,
  ads,
  setAds,
  fetchAds,
  setSearchKeyword
) => {
  const keyword = event.target.value.toLowerCase();
  setSearchKeyword(keyword);

  if (!keyword.trim()) {
    fetchAds();
    return;
  }

  const filtered = ads.filter((ad) => {
    const title = ad.title?.toLowerCase() || "";
    return title.includes(keyword);
  });

  setAds(filtered);
};

