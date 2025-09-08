import React from "react";

export default function DashboardHome() {
  return (
    <>
      <h2>Dashboard </h2>

      {/* Example small cards */}
      <div className="row">
        <div className="col-md-3">
          <div className="card p-3 mb-3">
            <h6>Visits</h6>
            <h3>70,340</h3>
            <small>See detailed report</small>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card p-3 mb-3">
            <h6>Orders</h6>
            <h3>102</h3>
            <small>Product-wise sales</small>
          </div>
        </div>
      </div>
    </>
  );
}
