const SidebarItem = ({ item, activeItem, handleNavigation }) => {
  const isActive = activeItem === item.navlink;

  return (
    <li
      onClick={() => handleNavigation(item.navlink)}
      className={`relative cursor-pointer flex items-center p-3 rounded-lg transition-all duration-200
        group hover:bg-gray-100 hover:shadow-md hover:translate-x-1
        ${isActive ? "bg-gray-200 shadow-lg scale-[1.03]" : ""}
      `}
    >
      {/* Ikon & Nama */}
      <div className="flex items-center">
        <span
          className={`text-sm mr-3 transition-transform duration-300 group-hover:scale-110 
            ${
              isActive
                ? "text-gray-900"
                : "text-gray-500 group-hover:text-gray-800"
            }
          `}
        >
          {item.icon}
        </span>
        <span
          className={`text-xs   font-medium transition-colors duration-300
            ${
              isActive
                ? "text-gray-900 font-semibold"
                : "text-gray-700 group-hover:text-gray-900"
            }
          `}
        >
          {item.name}
        </span>
      </div>
    </li>
  );
};

export default SidebarItem;
