import { useState, useEffect } from "react";

export default function EditProductModal({ show, product, onHide, onSave }) {
  const [form, setForm] = useState({ title: "", price: "", category: "" });

  useEffect(() => {
    if (product) {
      setForm({
        title: product.title || "",
        price: product.price || "",
        category: product.category || "",
      });
    }
  }, [product]);

  if (!show) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...product, ...form });
  };

  return (
    <div className="modal d-block" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Edit Product</h5>
            <button type="button" className="btn-close" onClick={onHide}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <input
                className="form-control mb-2"
                placeholder="Title"
                name="title"
                value={form.title}
                onChange={handleChange}
              />
              <input
                type="number"
                className="form-control mb-2"
                placeholder="Price"
                name="price"
                value={form.price}
                onChange={handleChange}
              />
              <input
                className="form-control mb-2"
                placeholder="Category"
                name="category"
                value={form.category}
                onChange={handleChange}
              />
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onHide}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
