import { useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import DashboardHome from "./pages/DashboardHome";
import ProductsPage from "./pages/ProductsPage";
// import DashboardCards from "./components/DashboardCards";
// import EmployeeTable from "./components/EmployeeTable";
// import Activities from "./components/Activities";
//  import Footer from "./components/Footer";
import {Routes, Route } from "react-router-dom";

export default function App() {
  useEffect(() => {
    // use the global jQuery loaded in index.html
    const $ = window.$ || window.jQuery;
    if (!$) return;

    const handleSidebarClick = () => {
      $("#sidebar").toggleClass("active");
      $("#content").toggleClass("active");
    };
    const handleMoreClick = () => {
      $("#sidebar,.body-overlay").toggleClass("show-nav");
    };

    $("#sidebarCollapse").on("click", handleSidebarClick);
    $(".more-button,.body-overlay").on("click", handleMoreClick);

    // cleanup to avoid duplicate bindings on hot reload
    return () => {
      $("#sidebarCollapse").off("click", handleSidebarClick);
      $(".more-button,.body-overlay").off("click", handleMoreClick);
    };
  }, []);

  return (
   
     <div className="wrapper">
      <Sidebar />
      <div id="content">
        <Navbar />
        <div className="container-fluid mt-3">
          <Routes>
            <Route path="/" element={<DashboardHome />} />
            <Route path="/products" element={<ProductsPage />} />
          </Routes>
        </div>
      </div>
    </div>
 
  );
}
