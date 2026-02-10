import React from "react";
import { FaSearch } from "react-icons/fa";

const SearchBar = ({ value, onChange }) => {
  return (
    <div className="relative w-64">
      <FaSearch className="absolute left-4 top-1/2   transform -translate-y-1/2 text-gray-400" />
      <input
        type="text"
        placeholder="Search user"
        value={value}
        onChange={onChange}
        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-xs"
      />
    </div>
  );
};

export default SearchBar;
