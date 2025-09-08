export default function ProductList({ products, onEdit, onDelete }) {
  return (
    <div className="products-page">
      <table className="table table-bordered align-middle">
        <thead className="table-light">
          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Title</th>
            <th>Category</th>
            <th>Price</th>
            <th style={{ width: 150 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center">
                No products found
              </td>
            </tr>
          ) : (
            products.map((p) => (
              <tr key={p.id} className="product-item">
                <td>{p.id}</td>
                <td>
                  <img
                    src={p.image}
                    alt={p.title}
                    style={{
                      width: "50px",
                      height: "50px",
                      objectFit: "contain",
                    }}
                  />
                </td>
                <td>{p.title}</td>
                <td>{p.category}</td>
                <td>${p.price}</td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-warning me-2 mx-3"
                    onClick={() => onEdit(p)}
                    title="Edit"
                  >
                  <i className="fas fa-edit"></i>
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => onDelete(p.id)}
                    title="Delete"
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
