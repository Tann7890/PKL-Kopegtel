import SidebarNavigation from "../Navigation/SidebarNavigation";
import ContentDisplay from "../UI/ContentDisplay";

const CardContainer = ({ items, activeItem, basePath, title }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 font-Poppins pt-20 md:pt-24">
      <div className="md:col-span-3 flex flex-col order-1 md:order-1">
        <SidebarNavigation
          title={title}
          items={items}
          activeItem={activeItem}
          basePath={basePath}
        />
      </div>
      <div className="md:col-span-9 flex flex-col order-2 md:order-2">
        <ContentDisplay activeItem={activeItem} />
      </div>
    </div>
  );
};

export default CardContainer;
