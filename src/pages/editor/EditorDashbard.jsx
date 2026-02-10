import React, { useState, useEffect } from "react";
import Layout from "../../components/Layouts/PanelLayout";
import { Link } from "react-router-dom";
import {
  FaTachometerAlt,
  FaCogs,
  FaBoxOpen,
  FaProjectDiagram,
  FaTrophy,
  FaBlog,
  FaComment,
  FaAd,
} from "react-icons/fa";

// Import Services (Excluded Users & Contacts)
import { getServices } from "../../services/Services/serviceService";
import { getProducts } from "../../services/Products/productService";
import { getProjects } from "../../services/Projects/projectService";
import { getAwards } from "../../services/Awards/AwardService";
import { getBlogPosts } from "../../services/Blog-post/blogPostServices";
import { getTestimonials } from "../../services/Testimonials/testimonialService";
import { getAds } from "../../services/Ads/adsService";

const EditorDashboard = () => {
  const [counts, setCounts] = useState({
    services: 0,
    products: 0,
    projects: 0,
    awards: 0,
    blogPosts: 0,
    testimonials: 0,
    ads: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [
          services,
          products,
          projects,
          awards,
          blogPosts,
          testimonials,
          ads,
        ] = await Promise.all([
          getServices(),
          getProducts(),
          getProjects(),
          getAwards(),
          getBlogPosts(),
          getTestimonials(),
          getAds(),
        ]);

        setCounts({
          services: services?.length || 0,
          products: products?.length || 0,
          projects: projects?.length || 0,
          awards: awards?.length || 0,
          blogPosts: blogPosts?.length || 0,
          testimonials: testimonials?.length || 0,
          ads: ads?.length || 0,
        });
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCounts();
  }, []);

  const menuItems = [
    {
      title: "Services",
      count: counts.services,
      desc: "active services",
      icon: <FaCogs className="text-3xl text-purple-500" />,
      link: "/editor/service-management",
      color: "border-l-4 border-purple-500",
    },
    {
      title: "Products",
      count: counts.products,
      desc: "products listed",
      icon: <FaBoxOpen className="text-3xl text-orange-500" />,
      link: "/editor/product-management",
      color: "border-l-4 border-orange-500",
    },
    {
      title: "Projects",
      count: counts.projects,
      desc: "completed projects",
      icon: <FaProjectDiagram className="text-3xl text-pink-500" />,
      link: "/editor/project-management",
      color: "border-l-4 border-pink-500",
    },
    {
      title: "Awards",
      count: counts.awards,
      desc: "awards won",
      icon: <FaTrophy className="text-3xl text-yellow-500" />,
      link: "/editor/award-management",
      color: "border-l-4 border-yellow-500",
    },
    {
      title: "Blog Posts",
      count: counts.blogPosts,
      desc: "articles published",
      icon: <FaBlog className="text-3xl text-red-500" />,
      link: "/editor/blog-post-management",
      color: "border-l-4 border-red-500",
    },
    {
      title: "Testimonials",
      count: counts.testimonials,
      desc: "client reviews",
      icon: <FaComment className="text-3xl text-teal-500" />,
      link: "/editor/testimonial-management",
      color: "border-l-4 border-teal-500",
    },
    {
      title: "Ads Management",
      count: counts.ads,
      desc: "active banners",
      icon: <FaAd className="text-3xl text-indigo-500" />,
      link: "/editor/ads-management",
      color: "border-l-4 border-indigo-500",
    },
  ];

  return (
    <Layout>
      <div className="p-4 md:p-6 lg:p-8">
        <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
          <FaTachometerAlt className="text-xl md:text-2xl lg:text-3xl text-blue-600" />
          <div>
            <h1 className="text-lg md:text-xl font-semibold text-gray-800">
              Editor Dashboard
            </h1>
            <p className="text-gray-600 text-xs md:text-sm">
              Manage content, services, and products.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {menuItems.map((item, index) => (
              <Link
                to={item.link}
                key={index}
                className={`bg-white p-4 md:p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-between cursor-pointer group ${item.color}`}
              >
                <div>
                  <h3 className="text-gray-500 text-xs md:text-sm font-medium uppercase tracking-wider mb-1">
                    {item.title}
                  </h3>
                   <div className="flex items-baseline gap-2">
                    <span className="text-2xl md:text-3xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                      {item.count}
                    </span>
                    <span className="text-xs text-gray-400 capitalize">{item.desc}</span>
                   </div>
                </div>
                <div className="p-3 bg-gray-50 rounded-full group-hover:bg-blue-50 transition-colors">
                  {item.icon}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default EditorDashboard;
