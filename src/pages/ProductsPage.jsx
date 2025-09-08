import React, { useEffect, useState } from "react";
import axios from "axios";

import ProductForm from "../components/ProductForm";
import ProductList from "../components/ProductList";
import EditProductModal from "../components/EditProductModal";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("");

  const [editingProduct, setEditingProduct] = useState(null);
  const [showEdit, setShowEdit] = useState(false);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [pRes, cRes] = await Promise.all([
          axios.get("https://fakestoreapi.com/products"),
          axios.get("https://fakestoreapi.com/products/categories"),
        ]);
        setProducts(pRes.data);
        setCategories(cRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const handleAdd = async (data) => {
    try {
      const res = await axios.post("https://fakestoreapi.com/products", data);
      const created = res.data;
      if (!created.id) created.id = Date.now();
      setProducts((p) => [created, ...p]);
      alert("Product added");
    } catch (err) {
      console.error(err);
      alert("Failed to add product.");
    }
  };

  const handleEditOpen = (product) => {
    setEditingProduct(product);
    setShowEdit(true);
  };

  const handleUpdate = async (updated) => {
    try {
      const res = await axios.put(`https://fakestoreapi.com/products/${updated.id}`, updated);
      const data = res.data;
      setProducts((prev) => prev.map((p) => (p.id === data.id ? data : p)));
      setShowEdit(false);
      setEditingProduct(null);
      alert("Product updated.");
    } catch (err) {
      console.error(err);
      alert("Failed to update product.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await axios.delete(`https://fakestoreapi.com/products/${id}`);
      setProducts((prev) => prev.filter((p) => p.id !== id));
      alert("Product deleted.");
    } catch (err) {
      console.error(err);
      alert("Failed to delete.");
    }
  };

  const filtered = products.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = filterCategory ? p.category === filterCategory : true;
    return matchesSearch && matchesCategory;
  });

 return (
  <div className="products-page">
    <div className="container my-4">
      <div className="card products-card shadow-sm">
        <div className="card-body products-card-body">
          <div className="d-flex flex-column flex-md-row align-items-md-center mb-4">
            <h2 className="me-md-auto mb-3 mb-md-0">Products</h2>
            <div className="d-flex gap-2 w-100 w-md-auto">
              <input
                className="form-control products-input mx-3"
                style={{ maxWidth: 240 }}
                placeholder="Search by title..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <select
                className="form-select products-select"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option value="">All categories</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c.charAt(0).toUpperCase() + c.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-4">
            <ProductForm onAdd={handleAdd} categories={categories} />
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <ProductList
              products={filtered}
              onEdit={handleEditOpen}
              onDelete={handleDelete}
            />
          )}
        </div>
      </div>

      <EditProductModal
        show={showEdit}
        product={editingProduct}
        onHide={() => setShowEdit(false)}
        onSave={handleUpdate}
      />
    </div>
  </div>
);

}
