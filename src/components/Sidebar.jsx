import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <nav id="sidebar">
      <div className="sidebar-header">
        <Link to="/">
          <img src="/img/dumylogoimg.png" className="img-fluid" alt="Logo"  />
        </Link>
      </div>

      <ul className="list-unstyled components">
        <li>
          <NavLink to="/" className="dashboard" end>
          <p><i class="fa-solid fa-house-user"></i></p>
            <span>Dashboard</span>
          </NavLink>
        </li>

        <li className="mt-2">
          <NavLink to="/products" data-bs-toggle="collapse" aria-expanded="false">
            <p><i class="fa-solid fa-cart-shopping"></i></p>
            <span>Products</span>
          </NavLink>
     
        </li>
      </ul>
    </nav>
  );
}
