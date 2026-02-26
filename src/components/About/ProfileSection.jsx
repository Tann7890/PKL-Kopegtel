import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import image from "../../assets/img/history2.webp";

const ProfileSection = () => {
  const points = [
    {
      title: "Ekosistem Telkom Indonesia",
      desc: "Berdiri sejak 1983 sebagai organisasi bisnis profesional yang merupakan bagian strategis dari keluarga besar PT Telkom Indonesia.",
    },
    {
      title: "Spesialis Konstruksi & Jaringan",
      desc: "Memiliki kompetensi inti dalam pelaksanaan proyek konstruksi, instalasi infrastruktur jaringan, hingga managed service IT.",
    },
    {
      title: "Berpusat di Kota Malang",
      desc: "Dari Malang, kami melayani proyek infrastruktur publik dan komersial dengan standar kualitas yang ketat dan teruji.",
    },
    {
      title: "Integritas & Profesionalisme",
      desc: "Mengedepankan transparansi dan akuntabilitas dalam setiap kerjasama untuk memberikan solusi bisnis yang berkelanjutan.",
    },
  ];

  return (
    // PERUBAHAN DI SINI: bg-white diganti jadi bg-[#F7F5F5]
    <section id="tentang-kami" className="relative py-24 font-Poppins overflow-hidden bg-[#F7F5F5]">

      {/* Efek Latar Belakang Garis Vertikal (Belang-belang) */}
      <div className="absolute inset-0 z-0 flex w-full h-full pointer-events-none opacity-40">
        {[...Array(12)].map((_, i) => (
          <div key={i} className={`flex-1 h-full ${i % 2 === 0 ? 'bg-gray-100' : 'bg-transparent'}`}></div>
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Judul */}
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#710014] mb-16 uppercase tracking-wider">
          Tentang Kami
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Bagian Kiri: Gambar */}
          <div className="relative">
            <img
              src={image}
              alt="Tentang Kami Kopegtel"
              className="w-full h-[400px] lg:h-[450px] object-cover rounded-3xl shadow-2xl"
            />
            {/* Sedikit aksen merah di belakang gambar agar lebih manis */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-[#710014] rounded-3xl -z-10 opacity-20"></div>
          </div>

          {/* Bagian Kanan: 4 Poin Penjelasan */}
          <div className="flex flex-col gap-8">
            {points.map((point, index) => (
              <div key={index} className="flex items-start gap-5">
                {/* Lingkaran Angka Merah */}
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#710014] text-white flex items-center justify-center font-bold text-sm mt-1 shadow-md">
                  {index + 1}
                </div>
                
                {/* Teks Penjelasan */}
                <div>
                  <h3 className="text-lg font-bold text-slate-800 mb-1.5">
                    {point.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {point.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileSection;