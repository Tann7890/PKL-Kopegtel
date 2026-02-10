import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import ProtectedRoute from "./ProtectedRoute";
import LoginPage from "../pages/auth/LoginPage";
import NotFoundPage from "../pages/errors/NotFoundPage";
import HomePage from "../pages/user/HomePage";
import AboutPage from "../pages/user/AboutPage";
import BlogPage from "../pages/user/BlogPage";
import ContactPage from "../pages/user/ContactPage";
import ProjectsPage from "../pages/user/ProjectsPage";
import ServicesPage from "../pages/user/ServicesPage";
import AwardsPage from "../pages/user/AwardsPage";
import BlogDetailPage from "../pages/user/BlogDetailPage";
import ProductCatalogPage from "../pages/user/ProductCatalogPage";
import ProductDetailPage from "../pages/user/ProductDetailPage";

// Lazy Loading untuk halaman admin & editor
const AdminDashboard = lazy(() => import("../pages/admin/AdminDashboard"));
const UserManagement = lazy(() => import("../pages/admin/UserManagement"));
const ContactManagement = lazy(() =>
  import("../pages/admin/ContactManagement")
);

const EditorDashboard = lazy(() => import("../pages/editor/EditorDashbard"));
const AwardManagement = lazy(() => import("../pages/editor/AwardManagement"));
const BlogPostManagement = lazy(() =>
  import("../pages/editor/BlogPostManagement")
);
const ProjectManagement = lazy(() =>
  import("../pages/editor/ProjectManagement")
);
const ServiceManagement = lazy(() =>
  import("../pages/editor/ServiceManagement")
);
const ProductManagement = lazy(() =>
  import("../pages/editor/ProductManagement")
);
const TestimonialManagement = lazy(() =>
  import("../pages/editor/TestimonialManagement")
);
const AdsManagement = lazy(() =>
  import("../pages/editor/AdsManagement")
);

// Loading Component
const LoadingSpinner = () => <div>Loading...</div>;

function AppRoutes() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        {/* ✅ FIX: HomePage sekarang bisa diakses langsung */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* ✅ Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/user-management"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <UserManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/contact-management"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ContactManagement />
            </ProtectedRoute>
          }
        />

        {/* ✅ Editor Routes (Accessible by Editor Only) */}
        <Route
          path="/editor/dashboard"
          element={
            <ProtectedRoute allowedRoles={["editor"]}>
              <EditorDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/editor/award-management"
          element={
            <ProtectedRoute allowedRoles={["editor"]}>
              <AwardManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/editor/blog-post-management"
          element={
            <ProtectedRoute allowedRoles={["editor"]}>
              <BlogPostManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/editor/project-management"
          element={
            <ProtectedRoute allowedRoles={["editor"]}>
              <ProjectManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/editor/service-management"
          element={
            <ProtectedRoute allowedRoles={["editor"]}>
              <ServiceManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/editor/product-management"
          element={
            <ProtectedRoute allowedRoles={["editor"]}>
              <ProductManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/editor/testimonial-management"
          element={
            <ProtectedRoute allowedRoles={["editor"]}>
              <TestimonialManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/editor/ads-management"
          element={
            <ProtectedRoute allowedRoles={["editor"]}>
              <AdsManagement />
            </ProtectedRoute>
          }
        />

        {/* ✅ Admin Access to Editor Modules (Duplicate Routes for /admin path) */}
        <Route
          path="/admin/award-management"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AwardManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/blog-post-management"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <BlogPostManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/project-management"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ProjectManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/service-management"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ServiceManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/product-management"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ProductManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/testimonial-management"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <TestimonialManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/ads-management"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdsManagement />
            </ProtectedRoute>
          }
        />

        {/* ✅ Rute lainnya */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogDetailPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:projectId" element={<ProjectsPage />} />
        <Route path="/products" element={<ProductCatalogPage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        <Route path="/awards" element={<AwardsPage />} />
        <Route path="/awards/:awardId" element={<AwardsPage />} />
        <Route path="/services/:serviceId" element={<ServicesPage />} />
        <Route path="/services" element={<ServicesPage />} />

        {/* ✅ Not Found Page */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}

export default AppRoutes;
