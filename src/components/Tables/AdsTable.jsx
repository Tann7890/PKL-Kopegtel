import { FaEdit, FaTrash, FaPlay, FaImage } from "react-icons/fa";
import ExpandedMessage from "../UI/ExpandedMessage";
import Button from "../UI/Button";

const adsTypeBadgeClasses = {
  image: "bg-blue-100 text-blue-700 border border-blue-200",
  video: "bg-purple-100 text-purple-700 border border-purple-200",
};

const statusBadgeClasses = {
  true: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  false: "bg-gray-100 text-gray-700 border border-gray-200",
};

const AdsTable = ({ ads, onEdit, onDelete }) => {
  if (!ads.length) {
    return (
      <div className="text-center py-16 text-gray-500 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50">
        <FaImage className="mx-auto text-4xl text-gray-400 mb-3" />
        <p className="text-sm font-medium">Belum ada iklan yang ditambahkan.</p>
        <p className="text-xs text-gray-400 mt-1">Klik tombol "Add Ad" untuk menambahkan iklan baru.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-gray-800 bg-white shadow-lg rounded-lg text-xs">
        <thead className="border-b-2 border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100">
          <tr>
            <th className="px-3 py-2 text-left font-semibold text-gray-700">Preview</th>
            <th className="px-3 py-2 text-left font-semibold text-gray-700">Judul</th>
            <th className="px-3 py-2 text-center font-semibold text-gray-700">Tipe</th>
            <th className="px-3 py-2 text-left font-semibold text-gray-700">Media</th>
            <th className="px-3 py-2 text-left font-semibold text-gray-700">URL Tujuan</th>
            <th className="px-3 py-2 text-center font-semibold text-gray-700">Status</th>
            <th className="px-3 py-2 text-center font-semibold text-gray-700">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {ads.map((ad, index) => (
            <tr
              key={ad.id}
              className={`border-b border-gray-100 hover:bg-blue-50/50 transition-colors duration-150 ${
                index % 2 === 0 ? "bg-white" : "bg-gray-50/30"
              }`}
            >
              <td className="px-3 py-2">
                {ad.ads_type === "image" && ad.image_path ? (
                  <a
                    href={ad.image_path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group"
                  >
                    <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-lg overflow-hidden shadow-md group-hover:shadow-lg transition-shadow">
                      <img
                        src={ad.image_path}
                        alt={ad.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                    </div>
                  </a>
                ) : ad.ads_type === "video" && ad.video_url ? (
                  <div className="flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 shadow-md">
                    <FaPlay className="text-white text-sm md:text-base" />
                  </div>
                ) : (
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-lg bg-gray-200 flex items-center justify-center">
                    <span className="text-[9px] text-gray-400 uppercase tracking-wider font-medium">
                      No Media
                    </span>
                  </div>
                )}
              </td>
              <td className="px-3 py-2">
                <p className="font-semibold text-gray-800 line-clamp-2">{ad.title}</p>
              </td>
              <td className="px-3 py-2 text-center">
                <span
                  className={`inline-flex items-center justify-center px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                    adsTypeBadgeClasses[ad.ads_type]
                  }`}
                >
                  {ad.ads_type === "image" ? "Image" : "Video"}
                </span>
              </td>
              <td className="px-3 py-2">
                {ad.ads_type === "image" ? (
                  ad.image_path ? (
                    <ExpandedMessage message={ad.image_path} maxLength={window.innerWidth < 768 ? 30 : 40} />
                  ) : (
                    <span className="text-gray-400 text-[10px]">-</span>
                  )
                ) : (
                  ad.video_url ? (
                    <ExpandedMessage message={ad.video_url} maxLength={window.innerWidth < 768 ? 30 : 40} />
                  ) : (
                    <span className="text-gray-400 text-[10px]">-</span>
                  )
                )}
              </td>
              <td className="px-3 py-2">
                {ad.onclick_url ? (
                  <a
                    href={ad.onclick_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 hover:underline text-[10px] font-medium"
                  >
                    <ExpandedMessage message={ad.onclick_url} maxLength={window.innerWidth < 768 ? 30 : 40} />
                  </a>
                ) : (
                  <span className="text-gray-400 text-[10px]">-</span>
                )}
              </td>
              <td className="px-3 py-2 text-center">
                <span
                  className={`inline-flex items-center justify-center px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                    statusBadgeClasses[ad.is_active]
                  }`}
                >
                  {ad.is_active ? "Aktif" : "Nonaktif"}
                </span>
              </td>
              <td className="px-3 py-2">
                <div className="flex items-center justify-center gap-1.5">
                  <Button
                    onClick={() => onEdit(ad)}
                    className="bg-green-600 text-white px-3 py-1.5 rounded-lg hover:bg-green-700 transition duration-200 shadow-sm hover:shadow-md"
                    title="Edit"
                  >
                    <FaEdit className="text-xs" />
                  </Button>
                  <Button
                    onClick={() => onDelete(ad.id)}
                    className="bg-red-600 text-white px-3 py-1.5 rounded-lg hover:bg-red-700 transition duration-200 shadow-sm hover:shadow-md"
                    title="Delete"
                  >
                    <FaTrash className="text-xs" />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdsTable;

