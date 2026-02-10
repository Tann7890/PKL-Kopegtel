import { addContact, deleteContact } from "./contactService";

export const handleAddContact = async (newContact) => {
  try {
    await addContact(newContact);
  } catch (error) {
    throw new Error("Gagal menambahkan kontak!");
  }
};

export const handleDeleteContact = async (id, fetchContacts, setIsLoading) => {
  setIsLoading(true);
  const isConfirmed = window.confirm(
    "Apakah Anda yakin ingin menghapus kontak ini?"
  );
  if (!isConfirmed) {
    setIsLoading(false);
    return;
  }
  try {
    await deleteContact(id);
    await fetchContacts();
    alert("Kontak berhasil dihapus!");
  } catch (error) {
    alert("Gagal menghapus kontak!");
    console.error(error);
  } finally {
    setIsLoading(false);
  }
};
