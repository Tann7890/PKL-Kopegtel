import React from "react";

const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex justify-center items-center text-sm z-50 p-4">
      {/* Overlay untuk menutup modal, pastikan ada z-index lebih rendah dari modal */}
      <div className="absolute inset-0 z-10 bg-black opacity-70" onClick={onClose} />

      {/* Modal Content dengan z-index lebih tinggi dan responsive */}
      <div className="bg-white p-4 sm:p-5 md:p-6 rounded-lg shadow-lg w-full sm:w-11/12 md:w-3/4 lg:w-2/3 xl:w-1/2 max-w-2xl z-20 max-h-[90vh] overflow-y-auto">
        {children}
      </div>
    </div>
  );
};

export default Modal;
