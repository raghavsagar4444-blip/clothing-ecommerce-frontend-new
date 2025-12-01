import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";

function Cart() {
  const [cart, setCart] = useState(null);

  const fetchCart = async () => {
    try {
      const res = await axiosClient.get("/cart");
      setCart(res.data);
    } catch (err) {
      console.log("Error fetching cart:", err);
    }
  };

  const handlePlaceOrder = async () => {
    try {
      await axiosClient.post("/orders");
      alert("Order placed successfully! Check your email 📩");
      fetchCart();
    } catch (err) {
      alert("Please login to place order");
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  if (!cart || cart.items.length === 0)
    return (
      <div className="container mt-5 text-center">
        <h3>Your cart is empty 🛍️</h3>
        <p>Add some products to continue shopping!</p>
      </div>
    );

  const totalPrice = cart.items.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0
  );

  return (
    <div className="container mt-5">
      <h3 className="mb-4 fw-bold">🛒 Your Cart</h3>
      <ul className="list-group mb-4">
        {cart.items.map((item) => (
          <li
            key={item._id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <div>
              <strong>{item.product.name}</strong>
              <span className="text-muted ms-2">x{item.qty}</span>
            </div>
            <span className="fw-bold text-success">
              ₹{item.product.price * item.qty}
            </span>
          </li>
        ))}
      </ul>

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold">Total:</h4>
        <h4 className="text-success fw-bold">₹{totalPrice}</h4>
      </div>

      <button className="btn btn-dark w-100" onClick={handlePlaceOrder}>
        ✔ Proceed to Checkout
      </button>
    </div>
  );
}

export default Cart;
