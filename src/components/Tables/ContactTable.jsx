import React from "react";
import Button from "../UI/Button";
import ExpandedMessage from "../UI/ExpandedMessage";
import { FaTrash } from "react-icons/fa";

const ContactTable = ({ contacts, onDelete }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full table-fixed text-gray-800 bg-white shadow-lg rounded-lg mt-4 text-xs">
        <thead className="border-b border-gray-200">
          <tr className="text-center">
            <th className="px-2 py-1.5">Nama</th>
            <th className="px-2 py-1.5">Email</th>
            <th className="px-2 py-1.5">Subjek</th>
            <th className="px-2 py-1.5 w-[800px]">Message</th>
            <th className="px-2 py-1.5">Action</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact) => (
            <tr
              key={contact.id}
              className="hover:bg-gray-100 border-b border-gray-200 text-center"
            >
              <td className="px-2 py-1.5">{contact.name}</td>
              <td className="px-2 py-1.5">{contact.email}</td>
              <td className="px-2 py-1.5">{contact.subject}</td>
              <td className="px-2 py-1.5 text-left w-[800px] whitespace-normal break-words break-all">
                <ExpandedMessage message={contact.message} maxLength={window.innerWidth < 768 ? 60 : 120} />
              </td>
              <td className="px-2 py-1.5">
                <Button
                  onClick={() => onDelete(contact.id)}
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

export default ContactTable;
