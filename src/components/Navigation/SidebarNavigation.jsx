import { Link } from "react-router-dom";
import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const SidebarNavigation = ({ items, activeItem, basePath, title }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="col-span-12 md:col-span-3 static md:sticky top-24 bg-slate-700 shadow-xl rounded-2xl p-4 md:p-5 z-20">
      <div 
        className="flex justify-between items-center cursor-pointer md:cursor-default" 
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3 className="text-base md:text-lg font-semibold text-white mb-0 md:mb-3">{title}</h3>
        <button className="text-white md:hidden focus:outline-none">
          {isOpen ? <FaChevronUp /> : <FaChevronDown />}
        </button>
      </div>
      
      <div 
        className={`${
          isOpen ? "flex" : "hidden"
        } md:flex flex-col gap-1 md:gap-0 md:divide-y md:divide-slate-600 mt-3 md:mt-0 transition-all duration-300 ease-in-out`}
      >
        {items.map((item, index) => (
          <Link
            key={item.id}
            to={`${basePath}/${item.id}`}
            onClick={() => setIsOpen(false)}
            className={`block text-xs md:text-xs lg:text-sm px-3 md:px-4 py-2.5 rounded-md font-medium transition duration-300 ${
              activeItem?.id === item.id
                ? "bg-slate-600 text-white shadow-md"
                : "text-gray-300 hover:bg-slate-600 hover:text-white"
            }`}
          >
            {item.title}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SidebarNavigation;
