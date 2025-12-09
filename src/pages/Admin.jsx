// src/pages/Admin.jsx
import { useState } from "react";
import "./Admin.css";


function Admin() {
  // COUPONS STATE
  const [couponCode, setCouponCode] = useState("");
  const [couponDiscount, setCouponDiscount] = useState("");
  const [coupons, setCoupons] = useState([
    // optional: pre-loaded like the screenshot
    { code: "NOV29", discount: 15 },
    { code: "DEC1", discount: 10 },
  ]);

  function saveCoupon() {
    if (!couponCode || !couponDiscount) return;

    const newCoupon = {
      code: couponCode,
      discount: Number(couponDiscount),
    };

    setCoupons([...coupons, newCoupon]);
    setCouponCode("");
    setCouponDiscount("");
  }

  // PRODUCTS STATE
  const [prodTitle, setProdTitle] = useState("");
  const [prodCategory, setProdCategory] = useState("");
  const [prodImage, setProdImage] = useState("");
  const [prodPrice, setProdPrice] = useState("");
  const [products, setProducts] = useState([]);

  function saveProduct() {
    if (!prodTitle || !prodCategory || !prodImage || !prodPrice) return;

    const newProduct = {
      id: Date.now(),
      title: prodTitle,
      category: prodCategory,
      image: prodImage,
      price: Number(prodPrice),
    };

    setProducts([...products, newProduct]);

    setProdTitle("");
    setProdCategory("");
    setProdImage("");
    setProdPrice("");
  }

  return (
    <div className="container my-4">
      <h1 className="text-center mb-5">Store Administration</h1>

      <div className="row g-4">
        {/* LEFT SIDE – ADD PRODUCTS */}
        <section className="col-md-6">
          <div className="p-4 border rounded bg-white">
            <h3 className="mb-4">Add Products</h3>

            <div className="mb-3">
              <label className="form-label">Title</label>
              <input
                type="text"
                className="form-control"
                value={prodTitle}
                onChange={(e) => setProdTitle(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Category</label>
              <input
                type="text"
                className="form-control"
                value={prodCategory}
                onChange={(e) => setProdCategory(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Image <span className="text-muted">(URL)</span>
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="https://www.image.com/category/1"
                value={prodImage}
                onChange={(e) => setProdImage(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <label className="form-label">Price</label>
              <input
                type="number"
                min="0"
                step="0.01"
                className="form-control"
                value={prodPrice}
                onChange={(e) => setProdPrice(e.target.value)}
              />
            </div>

            <div className="text-center">
              <button className="btn btn-dark" onClick={saveProduct}>
                Save Product
              </button>
            </div>
          </div>

          {/* PRODUCTS LIST */}
          <div className="mt-4">
            <h5>Products List:</h5>
            {products.length === 0 ? (
              <p>There are no products</p>
            ) : (
              <ul className="list-group">
                {products.map((p) => (
                  <li
                    key={p.id}
                    className="list-group-item d-flex justify-content-between"
                  >
                    <span>
                      {p.title} ({p.category})
                    </span>
                    <span>${p.price.toFixed(2)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* RIGHT SIDE – ADD COUPONS */}
        <section className="col-md-6">
          <div className="p-4 border rounded bg-white">
            <h3 className="mb-4">Add Coupons</h3>

            <div className="mb-3">
              <label className="form-label">Code</label>
              <input
                type="text"
                className="form-control"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <label className="form-label">Discount</label>
              <input
                type="number"
                className="form-control"
                min="0"
                max="100"
                value={couponDiscount}
                onChange={(e) => setCouponDiscount(e.target.value)}
              />
            </div>

            <div className="text-center">
              <button className="btn btn-dark" onClick={saveCoupon}>
                Save Coupon
              </button>
            </div>
          </div>

          {/* COUPONS LIST */}
          <div className="mt-4">
            <h5>Coupons List:</h5>
            {coupons.length === 0 ? (
              <p>There are no coupons</p>
            ) : (
              <ul className="list-group">
                {coupons.map((c, index) => (
                  <li key={index} className="list-group-item">
                    {c.code} - {c.discount}%
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Admin;
