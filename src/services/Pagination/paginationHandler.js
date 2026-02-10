// services/paginationHandler.js
import { useState, useMemo, useCallback, useEffect } from "react";

const usePagination = (data, itemsPerPage) => {
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (currentPage > Math.ceil(data.length / itemsPerPage)) {
      setCurrentPage(1);
    }
  }, [data, currentPage, itemsPerPage]);

  // Hitung data yang akan ditampilkan pada halaman saat ini
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return data.slice(startIndex, endIndex);
  }, [data, currentPage, itemsPerPage]); // ✅ `useMemo` untuk menghindari perhitungan ulang yang tidak perlu

  // Fungsi untuk pindah ke halaman berikutnya
  const nextPage = useCallback(() => {
    setCurrentPage((prev) =>
      Math.min(prev + 1, Math.ceil(data.length / itemsPerPage))
    );
  }, [data.length, itemsPerPage]);

  // Fungsi untuk pindah ke halaman sebelumnya
  const prevPage = useCallback(() => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  }, []);

  return { paginatedData, currentPage, nextPage, prevPage, setCurrentPage };
};

export default usePagination;
