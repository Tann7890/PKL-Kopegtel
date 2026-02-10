import React, { useState, useEffect } from "react";
import { FaUsers } from "react-icons/fa";
import Layout from "../../components/Layouts/PanelLayout";
import ContactTable from "../../components/Tables/ContactTable";
import SearchBar from "../../components/UI/SearchBar";
import usePagination from "../../services/Pagination/paginationHandler";
import Pagination from "../../components/UI/Pagination";
import LoadingSpinner from "../../components/UI/LoadingSpinner";
import { getContacts } from "../../services/Contacts/contactService";
import { handleDeleteContact } from "../../services/Contacts/contactHandlers";

const ContactManagement = () => {
  const [contacts, setContacts] = useState([]);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchContacts = async () => {
      setIsLoading(true);
      try {
        const data = await getContacts();
        setContacts(data);
      } catch (error) {
        console.error("Error fetching contacts:", error.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchContacts();
  }, []);

  const filteredContacts = contacts.filter(
    (contact) =>
      contact.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      contact.subject.toLowerCase().includes(searchKeyword.toLowerCase())
  );

  const { paginatedData, currentPage, setCurrentPage, nextPage, prevPage } =
    usePagination(filteredContacts, 10);

  return (
    <Layout>
      {isLoading && <LoadingSpinner />}
      <div className="p-4 md:p-6 lg:p-8">
        {/* Header Section */}
        <div className="flex items-center gap-2 mb-4 md:mb-6">
          <FaUsers className="text-xl md:text-2xl lg:text-3xl text-blue-600" />
          <div>
            <h1 className="text-lg md:text-xl font-semibold text-gray-800">
              Contact Management
            </h1>
            <p className="text-gray-600 text-xs">
              Kelola daftar kontak yang masuk dengan mudah dan efisien.
            </p>
          </div>
        </div>

        <div className="border-b mb-4 md:mb-6"></div>

        {/* Search Bar */}
        <SearchBar
          value={searchKeyword}
          onChange={(e) => {
            setSearchKeyword(e.target.value);
            setCurrentPage(1);
          }}
        />

        {/* Table or Empty State */}
        {paginatedData.length > 0 ? (
          <>
            <ContactTable
              contacts={paginatedData}
              onDelete={async (id) => {
                setIsLoading(true);
                await handleDeleteContact(
                  id,
                  () => setContacts((prev) => prev.filter((c) => c.id !== id)),
                  setIsLoading
                );
              }}
            />

            {/* Pagination Component */}
            <Pagination
              currentPage={currentPage}
              totalPages={Math.ceil(filteredContacts.length / 10)}
              onNext={nextPage}
              onPrev={prevPage}
            />
          </>
        ) : (
          <div className="text-center text-gray-600 mt-6 md:mt-10">
            <p className="text-base md:text-lg">🚀 No contacts found.</p>
            <p className="text-xs md:text-sm">Belum ada pesan masuk.</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ContactManagement;
