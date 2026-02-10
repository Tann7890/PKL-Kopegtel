import React from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import Button from "../UI/Button";
import ExpandedMessage from "../UI/ExpandedMessage";

// Fungsi untuk mengonversi DD/MM/YYYY ke YYYY-MM-DD sebelum di-parse oleh Date
const convertToReadableDate = (dateString) => {
  if (!dateString) return "Invalid Date";

  const parts = dateString.split("/");
  if (parts.length !== 3) return "Invalid Date"; // Pastikan format DD/MM/YYYY

  const [day, month, year] = parts;
  const formattedDate = new Date(
    `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`
  );

  return formattedDate.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const ProjectTable = ({ projects, onEdit, onDelete }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-gray-800 bg-white shadow-lg rounded-lg mt-4 text-xs">
        <thead className="border-b border-gray-200">
          <tr className="text-center">
            <th className="px-2 py-1.5">Gambar</th>
            <th className="px-2 py-1.5">Judul</th>
            <th className="px-2 py-1.5">Deskripsi</th>
            <th className="px-2 py-1.5">Klien</th>
            <th className="px-2 py-1.5">Tanggal</th>
            <th className="px-2 py-1.5">Actions</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr
              key={project.id}
              className="hover:bg-gray-100 border-b border-gray-200 text-center"
            >
              <td className="px-2 py-1.5 flex justify-center">
                <a href={project.image} target="_blank" rel="noopener noreferrer">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-6 h-6 md:w-8 md:h-8 object-cover rounded-lg shadow-md cursor-pointer"
                  />
                </a>
              </td>
              <td className="px-2 py-1.5 text-left">{project.title}</td>
              <td className="px-2 py-1.5 text-left">
                <ExpandedMessage message={project.desc} maxLength={window.innerWidth < 768 ? 60 : 120} />
              </td>
              <td className="px-2 py-1.5">{project.client}</td>
              <td className="px-2 py-1.5">{convertToReadableDate(project.date)}</td>

              <td className="px-2 py-1.5 text-center">
                <div className="inline-flex gap-1.5">
                  <Button
                    onClick={() => onEdit(project)}
                    className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-500 transition duration-200"
                  >
                    <FaEdit />
                  </Button>
                  <Button
                    onClick={() => onDelete(project.id)}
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

export default ProjectTable;
