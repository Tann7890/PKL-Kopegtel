import React from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import Button from "../UI/Button";
import ExpandedMessage from "../UI/ExpandedMessage";

// Fungsi untuk mengonversi format tanggal ISO ke format yang lebih mudah dibaca
const convertToReadableDate = (dateString) => {
  if (!dateString) return "Invalid Date";

  const date = new Date(dateString);
  return date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const AwardTable = ({ awards, onEdit, onDelete }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-gray-800 bg-white shadow-lg rounded-lg mt-4 text-xs">
        <thead className="border-b border-gray-200">
          <tr className="text-center">
            <th className="px-2 py-1.5">Gambar</th>
            <th className="px-2 py-1.5">Judul</th>
            <th className="px-2 py-1.5">Deskripsi</th>
            <th className="px-2 py-1.5">Tanggal Diterima</th>
            <th className="px-2 py-1.5">Actions</th>
          </tr>
        </thead>
        <tbody>
          {awards.map((award) => (
            <tr
              key={award.id}
              className="hover:bg-gray-100 border-b border-gray-200 text-center"
            >
              <td className="px-2 py-1.5 flex justify-center">
                <a href={award.image} target="_blank" rel="noopener noreferrer">
                  <img
                    src={award.image}
                    alt={award.title}
                    className="w-6 h-6 md:w-8 md:h-8 object-cover rounded-lg shadow-md"
                  />
                </a>
              </td>
              <td className="px-2 py-1.5 text-left">{award.title}</td>
              <td className="px-2 py-1.5 text-left">
                <ExpandedMessage message={award.desc} maxLength={window.innerWidth < 768 ? 60 : 120} />
              </td>
              <td className="px-2 py-1.5">
                {convertToReadableDate(award.date_received)}
              </td>
              <td className="px-2 py-1.5 text-center">
                <div className="inline-flex gap-1.5">
                  <Button
                    onClick={() => onEdit(award)}
                    className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-500 transition duration-200"
                  >
                    <FaEdit />
                  </Button>
                  <Button
                    onClick={() => onDelete(award.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-500 transition duration-200"
                  >
                    <FaTrash />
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

export default AwardTable;
