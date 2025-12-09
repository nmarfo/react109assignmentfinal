import "./Product.css";
import QuantityPicker from "./QuantityPicker";
import { useState, useContext } from "react";
import GlobalContext from "../state/globalContext";

function Product({ data }) {
  const [quantity, setQuantity] = useState(1);
  const { addProductToCart } = useContext(GlobalContext);

  function handleQuantityChange(qty) {
    setQuantity(qty);
  }

  function getTotal() {
    return (data.price * quantity).toFixed(2);
  }

  function handleAddToCart() {
    const productForCart = {
      _id: data._id,
      title: data.title,
      category: data.category,
      price: data.price,
      image: "/images/" + data.image,
      quantity,
    };

    addProductToCart(productForCart);
  }

  return (
    <div className="product">
      <img
        className="product-img"
        src={"/images/" + data.image}
        alt={data.title}
      />

      <h5 className="product-title">{data.title}</h5>

      <div className="product-details">
        <label className="product-name">{data.title}</label>
        <label className="product-price">${data.price}</label>
        <label className="total-price">Total: ${getTotal()}</label>
      </div>

      <QuantityPicker onChange={handleQuantityChange} />

      <button className="btn-add" onClick={handleAddToCart}>
        Add to Cart
      </button>
    </div>
  );
}

export default Product;
