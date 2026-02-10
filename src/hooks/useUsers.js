import { useState, useEffect } from "react";
import { getUsers } from "../services/Users/userService";

const useUsers = () => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const data = await getUsers();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return { users, setUsers, fetchUsers };
};

export default useUsers;
