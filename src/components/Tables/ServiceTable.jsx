import React from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import Button from "../UI/Button";
import ExpandedMessage from "../UI/ExpandedMessage";

const ServiceTable = ({ services, onEdit, onDelete }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-gray-800 bg-white shadow-lg rounded-lg mt-4 text-xs">
        <thead className="border-b border-gray-200">
          <tr className="text-center">
            <th className="px-2 py-1.5">Gambar</th>
            <th className="px-2 py-1.5">Judul</th>
            <th className="px-2 py-1.5">Deskripsi</th>
            <th className="px-2 py-1.5">Actions</th>
          </tr>
        </thead>
        <tbody>
          {services.map((service) => (
            <tr
              key={service.id}
              className="hover:bg-gray-100 border-b border-gray-200 text-center"
            >
              <td className="px-2 py-1.5 flex justify-center">
                <a href={service.image} target="_blank" rel="noopener noreferrer">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-6 h-6 md:w-8 md:h-8 object-cover rounded-lg shadow-md cursor-pointer"
                  />
                </a>
              </td>
              <td className="px-2 py-1.5 text-left">{service.title}</td>
              <td className="px-2 py-1.5 text-left">
                <ExpandedMessage message={service.desc} maxLength={window.innerWidth < 768 ? 60 : 120} />
              </td>
              <td className="px-2 py-1.5 text-center">
                <div className="inline-flex gap-1.5">
                  <Button
                    onClick={() => onEdit(service)}
                    className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-500 transition duration-200"
                  >
                    <FaEdit />
                  </Button>
                  <Button
                    onClick={() => onDelete(service.id)}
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

export default ServiceTable;
