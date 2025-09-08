import { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";

export default function ProductForm({ onAdd, categories }) {
  const [show, setShow] = useState(false);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !price || !category || !image) return alert("All fields are required");

    onAdd({ title, price, category, image });

    setTitle("");
    setPrice("");
    setCategory("");
    setImage("");
    handleClose();
  };

  return (
    <>
      {/* Button to open modal */}
      <Button variant="success" className="mb-3" onClick={handleShow}>
        + Add Product
      </Button>

      {/* Modal */}
      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton className="bg-light">
          <Modal.Title>Add Product</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Product Title</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Price</Form.Label>
              <Form.Control
                type="number"
                placeholder="Enter price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
                min="0"
                step="0.01"
              />
            </Form.Group>
<Form.Group className="mb-4">
  <Form.Label>Category</Form.Label>
  <div className="category-wrapper">
    <Form.Select
      value={category}
      onChange={(e) => setCategory(e.target.value)}
      required
      className="category-select"
    >
      <option value="">Select category</option>
      {categories.map((c) => (
        <option key={c} value={c}>
          {c.charAt(0).toUpperCase() + c.slice(1)}
        </option>
      ))}
    </Form.Select>
  </div>
</Form.Group>


            <Form.Group className="mb-3">
              <Form.Label>Image URL</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter image URL"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                required
              />
            </Form.Group>

            {image && (
              <div className="text-center mt-3">
                <img
                  src={image}
                  alt="preview"
                  style={{ maxWidth: "100%", maxHeight: "200px", borderRadius: "8px" }}
                />
              </div>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
}
