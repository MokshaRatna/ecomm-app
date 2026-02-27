import Header from "./Header";
import Footer from "./Footer";
import { useEffect, useState } from "react";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const updated = cart.map(item => ({
      ...item,
      quantity: item.quantity || 1
    }));

    setCartItems(updated);
  }, []);

  const increaseQty = (index) => {
    const temp = [...cartItems];
    temp[index].quantity += 1;
    setCartItems(temp);
    localStorage.setItem("cart", JSON.stringify(temp));
  };

  const decreaseQty = (index) => {
    const temp = [...cartItems];
    if (temp[index].quantity > 1) {
      temp[index].quantity -= 1;
      setCartItems(temp);
      localStorage.setItem("cart", JSON.stringify(temp));
    }
  };

  const removeItem = (index) => {
    const updated = cartItems.filter((_, i) => i !== index);
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <Header />

      <div style={{ paddingTop: "120px", textAlign: "center" }}>
        <h1>Your Cart</h1>

        {cartItems.length === 0 ? (
          <h3>No items in cart</h3>
        ) : (
          <div className="products">
            {cartItems.map((item, index) => (
              <div className="product" key={index}>
                <img src={item.thumbnail} alt={item.title} />
                <h3>{item.title}</h3>
                <p>${item.price}</p>

                <div>
                  <button onClick={() => decreaseQty(index)}>-</button>
                  <span style={{ margin: "0 15px" }}>{item.quantity}</span>
                  <button onClick={() => increaseQty(index)}>+</button>
                </div>

                <button onClick={() => removeItem(index)}>Delete</button>
              </div>
            ))}

            <h1>Total: ${total}</h1>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}

export default Cart;
