import { useState } from "react";
import "./AddProduct.css";

interface Product {
  name: string;
  sku: string;
  category: string;
  price: string;
  stock: string;
  threshold: string;
}

export default function AddProduct() {
  const [product, setProduct] = useState<Product>({
    name: "",
    sku: "",
    category: "",
    price: "",
    stock: "",
    threshold: "1",
  });

  const [errors, setErrors] = useState<Partial<Product>>({});
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({ ...prev, [name]: "" }));
    setSuccess(false);
  };

  const validate = () => {

    const newErrors: Partial<Product> = {};

    if (!product.name.trim()) newErrors.name = "Product name is required";
    if (!product.sku.trim()) newErrors.sku = "SKU is required";
    if (!product.category) newErrors.category = "Select a category";

    if (product.price === "" || Number(product.price) < 0)
      newErrors.price = "Enter a valid price";

    if (
      product.stock === "" ||
      !Number.isInteger(Number(product.stock)) ||
      Number(product.stock) < 0
    ) newErrors.stock = "Enter a valid stock quantity";

    if (
      product.threshold === "" ||
      !Number.isInteger(Number(product.threshold)) ||
      Number(product.threshold) < 1
    )
      newErrors.threshold = "Threshold must be at least 1";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) return;

    const newProduct = {
      ...product,
      price: Number(product.price),
      stock: Number(product.stock),
      threshold: Number(product.threshold),
    };

    try {
      const response = await fetch("http://localhost:8080/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProduct),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to add product");
      }

      setSuccess(true);

    } catch (error) {
          if (error instanceof Error) {
            setApiError(error.message);
          } else {
            setApiError("Something went wrong");
          }
        }
  };

  const handleReset = () => {
    setProduct({
      name: "",
      sku: "",
      category: "",
      price: "",
      stock: "",
      threshold: "1",
    });
    setErrors({});
    setSuccess(false);
  };

  return (
    <div className="add-product-page">
      <div className="page-heading">
        <div>
          <h1>Add Product</h1>
        </div>
      </div>

      <div className="success-message-box">
        {success && (
          <div className="success-message">
            Product details validated successfully!
          </div>
        )},
        {
          apiError && (
            <div className="api-error">
              Failed to add product. Please try again.
            </div>
          )
        }
      </div>

      <form onSubmit={handleSubmit} className="product-form">
        <div className="form-section">
          <h2>Product Information</h2>
    
          <div className="form-grid">
            <div className="form-group">
              <label>Product Name *</label>
              <input
                name="name"
                value={product.name}
                onChange={handleChange}
                placeholder="e.g. Wireless Mouse"
                maxLength={20}
              />
              {errors.name && <span>{errors.name}</span>}
            </div>

            <div className="form-group">
              <label>SKU *</label>
              <input
                name="sku"
                value={product.sku}
                onChange={handleChange}
                placeholder="e.g. MOUSE001"
                maxLength={20}
              />
              {errors.sku && <span>{errors.sku}</span>}
            </div>

            <div className="form-group">
              <label>Category *</label>
              <select
                name="category"
                value={product.category}
                onChange={handleChange}
              >
                <option value="">Select category</option>
                <option value="Electronics">Electronics</option>
                <option value="Stationery">Stationery</option>
                <option value="Accessories">Accessories</option>
                <option value="Furniture">Furniture</option>
              </select>
              {errors.category && <span>{errors.category}</span>}
            </div>

            <div className="form-group">
              <label>Price (₹) *</label>
              <input
                type="number"
                name="price"
                value={product.price}
                onChange={handleChange}
                placeholder="0.00"
                min="0"
                step="0.01"
              />
              {errors.price && <span>{errors.price}</span>}
            </div>
          </div>
        </div>
        <div className="form-divider" />
        <div className="form-section">
          <h2>Inventory Information</h2>
          <div className="form-grid">
            <div className="form-group">
              <label>Initial Stock *</label>
              <input
                type="number"
                name="stock"
                value={product.stock}
                onChange={handleChange}
                placeholder="Enter quantity"
                min="0"
                step="1"
              />
              {errors.stock && <span>{errors.stock}</span>}
            </div>

            <div className="form-group">
              <label>Low Stock Threshold *</label>
              <input
                type="number"
                name="threshold"
                value={product.threshold}
                onChange={handleChange}
                min="1"
                step="1"
              />
              {errors.threshold && <span>{errors.threshold}</span>}
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="cancel-btn"
            onClick={handleReset}
          >
            Reset
          </button>

          <button type="submit" className="save-btn">
            Add Product
          </button>
        </div>
      </form>
    </div>
  );
}
