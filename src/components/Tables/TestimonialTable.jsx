import React from "react";
import {
  FaEdit,
  FaTrash,
  FaStar,
  FaStarHalfAlt,
  FaRegStar,
} from "react-icons/fa";
import Button from "../UI/Button";
import ExpandedMessage from "../UI/ExpandedMessage";

const renderStars = (rating) => {
  const stars = [];
  const scaledRating = rating / 2; // Ubah skala dari 10 ke 5
  const fullStars = Math.floor(scaledRating);
  const halfStar = scaledRating % 1 !== 0; // Cek apakah ada setengah bintang

  for (let i = 0; i < fullStars; i++) {
    stars.push(<FaStar key={i} className="text-zinc-700 text-xl" />);
  }

  if (halfStar) {
    stars.push(<FaStarHalfAlt key="half" className="text-zinc-700 text-xl" />);
  }

  while (stars.length < 5) {
    stars.push(
      <FaRegStar key={stars.length} className="text-zinc-700 text-xl" />
    );
  }

  return stars;
};

const TestimonialTable = ({ testimonials, onEdit, onDelete }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-gray-800 bg-white shadow-lg rounded-lg mt-4 text-xs">
        <thead className="border-b border-gray-200 bg-gray-50">
          <tr className="text-center">
            <th className="px-3 py-1.5">Foto</th>
            <th className="px-3 py-1.5">Nama Klien</th>
            <th className="px-3 py-1.5">Posisi</th>
            <th className="px-3 py-1.5">Pesan</th>
            <th className="px-3 py-1.5">Rating</th>
            <th className="px-3 py-1.5">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {testimonials.map((testimonial) => (
            <tr
              key={testimonial.id}
              className="hover:bg-gray-100 border-b border-gray-200 text-left"
            >
              <td className="px-3 py-1.5 flex justify-center">
                <a href={testimonial.photo} target="_blank" rel="noopener noreferrer">
                  <img
                    src={testimonial.photo}
                    alt={testimonial.client_name}
                    className="w-6 h-6 md:w-8 md:h-8 object-cover rounded-lg shadow-md cursor-pointer"
                  />
                </a>
              </td>
              <td className="px-3 py-1.5">{testimonial.client_name}</td>
              <td className="px-3 py-1.5">{testimonial.position}</td>
              <td className="px-3 py-1.5 max-w-md">
                <ExpandedMessage message={testimonial.message} maxLength={window.innerWidth < 768 ? 60 : 120} />
              </td>
              <td className="px-3 py-1.5">
                <div className="flex items-center justify-center gap-0.5">
                  {renderStars(testimonial.rating)}
                </div>
              </td>
              <td className="px-3 py-1.5">
                <div className="inline-flex gap-1.5">
                  <Button
                    onClick={() => onEdit(testimonial)}
                    className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-500 transition duration-200"
                  >
                    <FaEdit />
                  </Button>
                  <Button
                    onClick={() => onDelete(testimonial.id)}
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

export default TestimonialTable;
