import { useState } from "react";
import axios from "axios";
import "./AddProduct.css";

const API_BASE_URL = "https://inventory-be-qdxb.onrender.com";

const AddProduct = () => {
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [supplier, setSupplier] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post(`${API_BASE_URL}/add`, {
        productName,
        category,
        quantity,
        price,
        supplier,
      })
      .then(() => {
        alert("Product saved successfully!");
        setProductName("");
        setCategory("");
        setQuantity("");
        setPrice("");
        setSupplier("");
      })
      .catch(() => {
        alert("Unable to save product.");
      });
  };

  return (
    <section className="form-grid">
      <div className="hero-card">
        <p className="eyebrow">Inventory workflow</p>
        <h2>Track products with the same CRUD logic, but in a cleaner inventory flow.</h2>
        <p>
          Add products, list them in a table, update details in a modal, and delete records when stock changes.
        </p>
      </div>

      <div className="form-card">
        <div className="form-header">
          <p className="eyebrow">New item</p>
          <h3>Add Product</h3>
        </div>

        <form onSubmit={handleSubmit} className="product-form">
          <label>
            Product Name
            <input
              type="text"
              placeholder="Wireless Keyboard"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              required
            />
          </label>

          <label>
            Category
            <input
              type="text"
              placeholder="Accessories"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            />
          </label>

          <div className="form-row">
            <label>
              Quantity
              <input
                type="number"
                min="0"
                step="1"
                placeholder="25"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
              />
            </label>

            <label>
              Price
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="49.99"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </label>
          </div>

          <label>
            Supplier
            <input
              type="text"
              placeholder="Tech Source Co."
              value={supplier}
              onChange={(e) => setSupplier(e.target.value)}
              required
            />
          </label>

          <button type="submit" className="primary-button">Save Product</button>
        </form>
      </div>
    </section>
  );
};

export default AddProduct;
