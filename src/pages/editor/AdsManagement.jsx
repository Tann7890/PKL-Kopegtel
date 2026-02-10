import { useState } from "react";
import { FaAd } from "react-icons/fa";
import Layout from "../../components/Layouts/PanelLayout";
import useAds from "../../hooks/useAds";
import AdsTable from "../../components/Tables/AdsTable";
import SearchBar from "../../components/UI/SearchBar";
import Modal from "../../components/UI/Modal";
import Button from "../../components/UI/Button";
import Pagination from "../../components/UI/Pagination";
import LoadingSpinner from "../../components/UI/LoadingSpinner";
import usePagination from "../../services/Pagination/paginationHandler";
import {
  handleAddAd,
  handleEditAd,
  handleDeleteAd,
  handleSearchAd,
} from "../../services/Ads/adsHandlers";

const initialFormState = {
  title: "",
  ads_type: "image",
  image: null,
  video_url: "",
  onclick_url: "",
  is_active: true,
};

const AdsManagement = () => {
  const { ads, setAds, fetchAds } = useAds();
  const [searchKeyword, setSearchKeyword] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [currentAd, setCurrentAd] = useState(null);
  const [adForm, setAdForm] = useState(initialFormState);
  const [imagePreview, setImagePreview] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { paginatedData, currentPage, nextPage, prevPage } = usePagination(
    ads,
    10
  );
  const totalPages = Math.ceil(ads.length / 10) || 1;

  const resetForm = () => {
    setAdForm(initialFormState);
    setImagePreview("");
    setCurrentAd(null);
  };

  const openAddModal = () => {
    resetForm();
    setModalMode("add");
    setIsModalOpen(true);
  };

  const openEditModal = (ad) => {
    setModalMode("edit");
    setCurrentAd(ad);
    setAdForm({
      title: ad.title || "",
      ads_type: ad.ads_type || "image",
      image: null,
      video_url: ad.video_url || "",
      onclick_url: ad.onclick_url || "",
      is_active: ad.is_active !== undefined ? ad.is_active : true,
    });
    setImagePreview(ad.image_path || "");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    setAdForm((prev) => ({ ...prev, image: file || null }));
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleAdsTypeChange = (event) => {
    const newType = event.target.value;
    setAdForm((prev) => ({
      ...prev,
      ads_type: newType,
      image: newType === "video" ? null : prev.image,
      video_url: newType === "image" ? "" : prev.video_url,
    }));
    if (newType === "video") {
      setImagePreview("");
    }
  };

  const handleSubmit = async (event) => {
    setIsLoading(true);
    try {
      if (modalMode === "add") {
        await handleAddAd(event, adForm, fetchAds, () => {
          closeModal();
          resetForm();
        });
      } else {
        await handleEditAd(
          event,
          currentAd,
          adForm,
          fetchAds,
          () => {
            closeModal();
            resetForm();
          }
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      {isLoading && <LoadingSpinner />}
      <div className="p-4 md:p-6 lg:p-8">
        <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
          <FaAd className="text-xl md:text-2xl lg:text-3xl text-blue-600" />
          <div>
            <h1 className="text-lg md:text-xl font-semibold text-gray-800">
              Ads Management
            </h1>
            <p className="text-gray-600 text-xs">
              Kelola iklan perusahaan, tambahkan iklan baru dengan tipe image atau video, dan atur status aktif.
            </p>
          </div>
        </div>

        <div className="border-b mb-4 md:mb-6" />

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-0 justify-between mb-4">
          <SearchBar
            value={searchKeyword}
            onChange={(event) =>
              handleSearchAd(
                event,
                ads,
                setAds,
                fetchAds,
                setSearchKeyword
              )
            }
          />
          <Button
            onClick={openAddModal}
            className="bg-blue-600 text-white font-light text-xs px-5 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-500 transition duration-200 shadow-md"
          >
            + Add Ad
          </Button>
        </div>

        <AdsTable
          ads={paginatedData}
          onEdit={openEditModal}
          onDelete={(id) => handleDeleteAd(id, fetchAds, setIsLoading)}
        />

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onNext={nextPage}
          onPrev={prevPage}
        />
      </div>

      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <h2 className="text-lg md:text-xl font-semibold text-gray-700 mb-4 text-center">
          {modalMode === "add" ? "Add Ad" : "Edit Ad"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter ad title"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={adForm.title}
              onChange={(e) =>
                setAdForm({ ...adForm, title: e.target.value })
              }
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Ad Type <span className="text-red-500">*</span>
            </label>
            <select
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={adForm.ads_type}
              onChange={handleAdsTypeChange}
              required
            >
              <option value="image">Image</option>
              <option value="video">Video</option>
            </select>
          </div>

          {adForm.ads_type === "image" ? (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Image <span className="text-red-500">*</span>
              </label>
              <input
                type="file"
                accept="image/*"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={handleImageChange}
                required={modalMode === "add"}
              />
              {(imagePreview || currentAd?.image_path) && (
                <div className="mt-3">
                  <img
                    src={imagePreview || currentAd?.image_path}
                    alt="Ad Preview"
                    className="w-full h-32 sm:h-40 md:h-48 object-cover rounded-lg border shadow-sm"
                  />
                </div>
              )}
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Video URL <span className="text-red-500">*</span>
              </label>
              <input
                type="url"
                placeholder="https://youtube.com/watch?v=..."
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={adForm.video_url}
                onChange={(e) =>
                  setAdForm({ ...adForm, video_url: e.target.value })
                }
                required={modalMode === "add"}
              />
              <p className="text-xs text-gray-500 mt-1">
                Support YouTube, Vimeo, or direct video URL
              </p>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Onclick URL <span className="text-gray-400 text-xs">(optional)</span>
            </label>
            <input
              type="url"
              placeholder="https://example.com"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={adForm.onclick_url}
              onChange={(e) =>
                setAdForm({ ...adForm, onclick_url: e.target.value })
              }
            />
            <p className="text-xs text-gray-500 mt-1">
              URL yang akan dibuka saat iklan diklik
            </p>
          </div>

          <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
            <input
              type="checkbox"
              id="is_active"
              checked={adForm.is_active}
              onChange={(e) =>
                setAdForm({ ...adForm, is_active: e.target.checked })
              }
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label htmlFor="is_active" className="text-sm font-medium text-gray-700 cursor-pointer">
              Aktifkan iklan
            </label>
          </div>

          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-2">
            <Button
              type="button"
              onClick={() => {
                closeModal();
                resetForm();
              }}
              className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition duration-200"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-200"
              disabled={isLoading}
            >
              {isLoading
                ? "Processing..."
                : modalMode === "add"
                ? "Add Ad"
                : "Save Changes"}
            </Button>
          </div>
        </form>
      </Modal>
    </Layout>
  );
};

export default AdsManagement;

