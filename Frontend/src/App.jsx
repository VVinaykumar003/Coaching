import { BrowserRouter as Router, Routes, Route, Outlet } from "react-router-dom";
import Header from "./components/layout/Header"
import Footer from "./components/layout/Footer"
import Home from "./pages/Home"
import AIStudyPartner from "./components/layout/AIStudyPartner"
import ScrollToTop from "./components/layout/ScrollToTop"
import StickyContact from "./components/layout/StickyContact"
import Courses from "./pages/Courses"
import Features from "./pages/Features"
import Blog from "./pages/Blog"
import Contact from "./pages/Contact"
import AdminLayout from "./components/layout/AdminLayout"
import Dashboard from "./components/layout/Dashboard"
import ManageCourses from "./components/layout/ManageCourses"
import ManageBlogs from "./components/layout/ManageBlogs"
import ManageTestimonials from "./components/layout/ManageTestimonials"
// import ManageUsers from "./components/layout/ManageUsers"
import About from "./pages/About";
import Login from "./pages/Login";
import BlogPage from "./components/layout/BlogPage";

const PublicLayout = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50">
      <Header />
      <Outlet />
      <Footer />
      {/* Floating Global Widgets */}
      <ScrollToTop />
      <AIStudyPartner />
      <StickyContact />
    </div>
  );
};

function App() {

  return (
    <Router>
      <Routes>
        {/* Public Routes with Header, Footer, and Global Widgets */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/features" element={<Features />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
        </Route>
        
        {/* Admin Routes without Public Header/Footer */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="manage-courses" element={<ManageCourses />} />
          <Route path="manage-blogs" element={<ManageBlogs />} />
          <Route path="manage-testimonials" element={<ManageTestimonials />} />
          {/* <Route path="manage-users" element={<ManageUsers />} /> */}
        </Route>
      </Routes>
    </Router>
  )
}

export default App
