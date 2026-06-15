import { useEffect, useState } from "react";
import axios from "axios";
import "./ShowProducts.css";

const API_BASE_URL = "https://inventory-be-qdxb.onrender.com";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const ShowProducts = () => {
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [supplier, setSupplier] = useState("");

  const fetchProducts = () => {
    axios
      .get(`${API_BASE_URL}/get`)
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Error fetching products:", err));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const openModal = (product) => {
    setSelectedId(product._id);
    setProductName(product.productName);
    setCategory(product.category);
    setQuantity(product.quantity);
    setPrice(product.price);
    setSupplier(product.supplier);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const handleDelete = (id) => {
    axios
      .delete(`${API_BASE_URL}/delete/${id}`)
      .then(() => setProducts(products.filter((product) => product._id !== id)))
      .catch((err) => console.error("Error deleting product:", err));
  };

  const handleUpdateSubmit = (e) => {
    e.preventDefault();

    axios
      .put(`${API_BASE_URL}/update/${selectedId}`, {
        productName,
        category,
        quantity,
        price,
        supplier,
      })
      .then(() => {
        fetchProducts();
        closeModal();
      })
      .catch((err) => console.error("Error updating product:", err));
  };

  return (
    <section className="inventory-card">
      <div className="inventory-header">
        <div>
          <p className="eyebrow">Inventory list</p>
          <h2>All Products</h2>
        </div>
        <button className="ghost-button" onClick={fetchProducts}>Refresh</button>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Supplier</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map((product) => (
                <tr key={product._id}>
                  <td>{product.productName}</td>
                  <td>{product.category}</td>
                  <td>{product.quantity}</td>
                  <td>{currency.format(Number(product.price || 0))}</td>
                  <td>{product.supplier}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-update" onClick={() => openModal(product)}>Update</button>
                      <button className="btn-delete" onClick={() => handleDelete(product._id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No products found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Update Product</h3>
            <form onSubmit={handleUpdateSubmit} className="modal-form">
              <input
                type="text"
                placeholder="Product Name"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              />
              <div className="modal-row">
                <input
                  type="number"
                  min="0"
                  step="1"
                  placeholder="Quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  required
                />
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="Price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
              </div>
              <input
                type="text"
                placeholder="Supplier"
                value={supplier}
                onChange={(e) => setSupplier(e.target.value)}
                required
              />
              <div className="modal-actions">
                <button type="submit" className="btn-update">Save</button>
                <button type="button" className="btn-delete" onClick={closeModal}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default ShowProducts;
