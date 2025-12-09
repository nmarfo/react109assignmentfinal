import { useContext } from "react";
import GlobalContext from "../state/globalContext";

function Cart() {
  const { cart, removeProductFromCart, clearCart } = useContext(GlobalContext);

  function getTotalItems() {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  function getTotalPrice() {
    return cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container my-4">
        <h3>Your cart is empty.</h3>
      </div>
    );
  }

  return (
    <div className="container my-4">
      <h3 className="mb-4">Are you ready to complete your purchase?</h3>

      {cart.map((product) => (
        <section className="w-75 mx-auto" key={product._id}>
          <div className="border bg-white mb-3 p-3 d-flex gap-3 align-items-center">
            <img width={120} src={product.image} alt={product.title} />
            <div className="flex-grow-1">
              <h5 className="mb-1">{product.title}</h5>
              <span className="badge text-bg-dark">{product.category}</span>
            </div>
            <div>Price: ${product.price.toFixed(2)}</div>
            <div>QTY: {product.quantity}</div>
            <div>
              Total: ${(product.price * product.quantity).toFixed(2)}
            </div>
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={() => removeProductFromCart(product._id)}
            >
              Remove
            </button>
          </div>
        </section>
      ))}

      <div className="w-75 mx-auto mt-4 d-flex justify-content-between align-items-center">
        <div>
          <h5>You have {getTotalItems()} products in your cart</h5>
          <h4>
            Total: <strong>${getTotalPrice().toFixed(2)}</strong>
          </h4>
        </div>

        <div className="d-flex gap-2">
          <button className="btn btn-outline-secondary" onClick={clearCart}>
            Clear Cart
          </button>
          <button className="btn btn-success">Checkout</button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
