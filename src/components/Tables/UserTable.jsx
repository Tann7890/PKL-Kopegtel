import React from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import Button from "../UI/Button";

const UserTable = ({ users, onEdit, onDelete }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-gray-800 bg-white shadow-lg rounded-lg mt-4 text-xs">
        <thead className="border-b border-gray-200">
          <tr className="text-center">
            <th className="px-2 py-1.5">Nama User</th>
            <th className="px-2 py-1.5">Role</th>
            <th className="px-2 py-1.5">Username</th>
            <th className="px-2 py-1.5">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr
              key={user.id}
              className="hover:bg-gray-100 border-b border-gray-200 text-center"
            >
              <td className="px-2 py-1.5">{user.email}</td>
              <td className="px-2 py-1.5">{user.role}</td>
              <td className="px-2 py-1.5">{user.username}</td>
              <td className="px-2 py-1.5 flex justify-center gap-1.5">
                <Button
                  onClick={() => onEdit(user)}
                  className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-500 transition duration-200"
                >
                  <FaEdit />
                </Button>
                <Button
                  onClick={() => onDelete(user.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-500 transition duration-200"
                >
                  <FaTrash />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
