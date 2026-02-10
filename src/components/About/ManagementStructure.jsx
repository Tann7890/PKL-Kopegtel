import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ManagementStructure = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const team = [
    {
      name: "John Doe",
      position: "Chief Executive Officer",
      image:
        "https://tse4.mm.bing.net/th?id=OIP.TGLe4ox5zmloGCPY1lBGcQHaHa&pid=Api&P=0&h=180",
    },
    {
      name: "Jane Smith",
      position: "General Manager",
      image:
        "https://tse4.mm.bing.net/th?id=OIP.TGLe4ox5zmloGCPY1lBGcQHaHa&pid=Api&P=0&h=180",
    },
    {
      name: "David Wilson",
      position: "Operational Manager",
      image:
        "https://tse4.mm.bing.net/th?id=OIP.TGLe4ox5zmloGCPY1lBGcQHaHa&pid=Api&P=0&h=180",
    },
    {
      name: "Sarah Johnson",
      position: "Finance Manager",
      image:
        "https://tse4.mm.bing.net/th?id=OIP.TGLe4ox5zmloGCPY1lBGcQHaHa&pid=Api&P=0&h=180",
    },
    {
      name: "Michael Lee",
      position: "HR Manager",
      image:
        "https://tse4.mm.bing.net/th?id=OIP.TGLe4ox5zmloGCPY1lBGcQHaHa&pid=Api&P=0&h=180",
    },
    {
      name: "Anna Brown",
      position: "Marketing Manager",
      image:
        "https://tse4.mm.bing.net/th?id=OIP.TGLe4ox5zmloGCPY1lBGcQHaHa&pid=Api&P=0&h=180",
    },
  ];

  return (
    <section className="bg-white py-16 sm:py-20 text-gray-700 px-4 sm:px-6 md:px-12 lg:px-20 font-Poppins">
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3">
          Management Structure
        </h2>
        <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
          Tim kepemimpinan kami terdiri dari individu profesional yang
          berkomitmen membawa koperasi ke tingkat lebih tinggi.
        </p>
      </div>

      {/* Team Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6 md:gap-8">
        {team.map((member, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-4 sm:p-5 md:p-6 text-center transition-transform duration-300 hover:-translate-y-1"
          >
            <img
              src={member.image}
              alt={member.name}
              className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mx-auto rounded-full object-cover mb-3"
            />
            <h3 className="text-xs sm:text-sm md:text-base font-bold text-gray-800 leading-tight">
              {member.name}
            </h3>
            <p className="text-[10px] sm:text-xs md:text-sm text-gray-600 mt-1">
              {member.position}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ManagementStructure;
