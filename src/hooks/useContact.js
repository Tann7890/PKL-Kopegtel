import { useState, useEffect } from "react";
import { getContacts } from "../services/Contacts/contactService";

const useContact = () => {
  const [contacts, setContacts] = useState([]);

  const fetchContacts = async () => {
    const data = await getContacts();
    setContacts(data);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  return { contacts, setContacts, fetchContacts };
};

export default useContact;
