import { useState } from "react";
import "./QuantityPicker.css";   // ← THIS LINE ADDS THE CSS

function QuantityPicker({ onChange }) {
  const [quantity, setQuantity] = useState(1);

  function increase() {
    const value = quantity + 1;
    setQuantity(value);
    onChange(value);
  }

  function decrease() {
    if (quantity > 1) {
      const value = quantity - 1;
      setQuantity(value);
      onChange(value);
    }
  }

  return (
    <div className="quantity-picker">
      <button onClick={decrease}>-</button>
      <label>{quantity}</label>
      <button onClick={increase}>+</button>
    </div>
  );
}

export default QuantityPicker;
