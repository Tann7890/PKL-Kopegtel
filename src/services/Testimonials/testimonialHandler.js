import {
  addTestimonial,
  editTestimonial,
  deleteTestimonial,
} from "./testimonialService";

export const handleAddTestimonial = async (
  e,
  newTestimonial,
  fetchTestimonials,
  closeModal
) => {
  e.preventDefault();
  try {
    await addTestimonial(newTestimonial);
    fetchTestimonials();
    closeModal();
    alert("Testimonial berhasil ditambahkan!");
  } catch (error) {
    alert("Gagal menambahkan testimonial!");
    console.error(error);
  }
};

export const handleEditTestimonial = async (
  e,
  currentTestimonial,
  newTestimonial,
  fetchTestimonials,
  closeModal
) => {
  e.preventDefault();
  if (!currentTestimonial) return;

  try {
    await editTestimonial(currentTestimonial.id, newTestimonial);
    fetchTestimonials();
    closeModal();
    alert("Testimonial berhasil diperbarui!");
  } catch (error) {
    alert("Gagal memperbarui testimonial!");
    console.error(error);
  }
};

export const handleDeleteTestimonial = async (id, fetchTestimonials) => {
  const isConfirmed = window.confirm(
    "Apakah Anda yakin ingin menghapus testimonial ini?"
  );
  if (!isConfirmed) return;

  try {
    await deleteTestimonial(id);
    fetchTestimonials();
    alert("Testimonial berhasil dihapus!");
  } catch (error) {
    alert("Gagal menghapus testimonial!");
    console.error(error);
  }
};
