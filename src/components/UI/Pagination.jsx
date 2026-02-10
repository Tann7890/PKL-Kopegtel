import React from "react";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import Button from "./Button";

const Pagination = ({ currentPage, totalPages, onNext, onPrev }) => {
  return (
    <div className="flex justify-center items-center mt-6 gap-4 text-xs">
      {/* Tombol Previous */}
      <Button
        onClick={onPrev}
        disabled={currentPage === 1}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-none shadow-sm ${
          currentPage === 1
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "text-white bg-blue-500 hover:bg-blue-400"
        }`}
      >
        <IoChevronBack/>
      </Button>

      {/* Informasi Halaman */}
      <span className="text-gray-600 font-medium">
        {currentPage} of {totalPages}
      </span>

      {/* Tombol Next */}
      <Button
        onClick={onNext}
        disabled={currentPage === totalPages}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-none shadow-md ${
          currentPage === totalPages
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "text-white bg-blue-500 hover:bg-blue-400"
        }`}
      >
        <IoChevronForward />
      </Button>
    </div>
  );
};

export default Pagination;
