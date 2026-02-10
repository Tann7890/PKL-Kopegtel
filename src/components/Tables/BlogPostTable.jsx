import React from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import Button from "../UI/Button";
import ExpandedMessage from "../UI/ExpandedMessage";

const BlogPostTable = ({ blogPosts, onEdit, onDelete }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-gray-800 bg-white shadow-lg rounded-lg mt-4 text-xs">
        <thead className="border-b border-gray-200">
          <tr className="text-center">
            <th className="px-2 py-1.5">Gambar</th>
            <th className="px-2 py-1.5">Judul</th>
            <th className="px-2 py-1.5">Konten</th>
            <th className="px-2 py-1.5">Tanggal Publikasi</th>
            <th className="px-2 py-1.5">Actions</th>
          </tr>
        </thead>
        <tbody>
          {blogPosts.map((blogPost) => (
            <tr
              key={blogPost.id}
              className="hover:bg-gray-100 border-b border-gray-200 text-center"
            >
              {/* Gambar selalu di tengah */}
              <td className="px-2 py-1.5">
                <div className="flex justify-center items-center">
                  <a
                    href={blogPost.image}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src={blogPost.image}
                      alt={blogPost.title}
                      className="w-8 h-8 md:w-10 md:h-10 object-cover rounded-lg shadow-md"
                    />
                  </a>
                </div>
              </td>

              <td className="px-2 py-1.5 text-left">{blogPost.title}</td>
              <td className="px-2 py-1.5 text-left">
                <ExpandedMessage message={blogPost.content} maxLength={window.innerWidth < 768 ? 60 : 120} />
              </td>
              <td className="px-2 py-1.5">
                {new Date(blogPost.published_at).toLocaleDateString("id-ID", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                })}
              </td>
              <td className="px-2 py-1.5 text-center">
                <div className="inline-flex gap-1.5">
                  <Button
                    onClick={() => onEdit(blogPost)}
                    className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-500 transition duration-200"
                  >
                    <FaEdit />
                  </Button>
                  <Button
                    onClick={() => onDelete(blogPost.id)}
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

export default BlogPostTable;
