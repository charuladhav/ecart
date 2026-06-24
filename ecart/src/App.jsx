import React, { useState, useMemo } from "react";
import "./App.css";

const PRODUCTS = [
  { id: "p1", name: "Single-Origin Coffee Beans", category: "Pantry", price: 14.5, icon: "☕", tint: "#C0532D" },
  { id: "p2", name: "Wildflower Honey Jar", category: "Pantry", price: 9.0, icon: "🍯", tint: "#D9A52C" },
  { id: "p3", name: "Sourdough Starter Kit", category: "Bakery", price: 12.0, icon: "🍞", tint: "#8C6E4A" },
  { id: "p4", name: "Aged Cheddar Wedge", category: "Dairy", price: 11.25, icon: "🧀", tint: "#D9A52C" },
  { id: "p5", name: "Heirloom Tomato Pack", category: "Produce", price: 6.5, icon: "🍅", tint: "#C0532D" },
  { id: "p6", name: "Cold-Pressed Olive Oil", category: "Pantry", price: 18.75, icon: "🫒", tint: "#5B6B4E" },
  { id: "p7", name: "Dark Roast Chocolate Bar", category: "Sweets", price: 5.25, icon: "🍫", tint: "#6B4A2F" },
  { id: "p8", name: "Loose Leaf Chamomile Tea", category: "Pantry", price: 8.0, icon: "🌼", tint: "#D9A52C" },
];

const TAX_RATE = 0.08;
const money = (n) => `$${n.toFixed(2)}`;

function App() {
  const [cart, setCart] = useState({});

  const addToCart = (id) => {
    setCart((c) => ({
      ...c,
      [id]: (c[id] || 0) + 1,
    }));
  };

  const changeQty = (id, delta) => {
    setCart((c) => {
      const next = { ...c, [id]: (c[id] || 0) + delta };
      if (next[id] <= 0) delete next[id];
      return next;
    });
  };

  const removeFromCart = (id) => {
    setCart((c) => {
      const next = { ...c };
      delete next[id];
      return next;
    });
  };

  const lineItems = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, qty]) => {
          const product = PRODUCTS.find((p) => p.id === id);
          return product ? { ...product, qty } : null;
        })
        .filter(Boolean),
    [cart]
  );

  const itemCount = lineItems.reduce((sum, li) => sum + li.qty, 0);
  const subtotal = lineItems.reduce(
    (sum, li) => sum + li.qty * li.price,
    0
  );
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  return (
    <div className="app">
      <div className="container">
        <div className="header">
          <div>
            <p className="tagline">Pantry Market · No. 12 Birch Street</p>
            <h1 className="title">General & Co.</h1>
          </div>

          <div className="cart-count">
            🧺 {itemCount} {itemCount === 1 ? "item" : "items"} in cart
          </div>
        </div>

        <div className="main-content">
          <div className="products-grid">
            {PRODUCTS.map((product) => (
              <div className="product-card" key={product.id}>
                <div className="card-top">
                  <div
                    className="icon-circle"
                    style={{ background: `${product.tint}1A` }}
                  >
                    {product.icon}
                  </div>

                  <span className="category">{product.category}</span>
                </div>

                <h3>{product.name}</h3>

                <div className="price-row">
                  <span>{money(product.price)}</span>

                  <button onClick={() => addToCart(product.id)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-panel">
            <h2>Cart</h2>

            {lineItems.length === 0 ? (
              <p className="empty-cart">
                Your cart is empty. Add some products.
              </p>
            ) : (
              <>
                {lineItems.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <div className="cart-info">
                      <span>
                        {item.icon} {item.name}
                      </span>

                      <span>{money(item.qty * item.price)}</span>
                    </div>

                    <div className="cart-actions">
                      <div>
                        <button
                          onClick={() => changeQty(item.id, -1)}
                        >
                          -
                        </button>

                        <span>{item.qty}</span>

                        <button
                          onClick={() => changeQty(item.id, 1)}
                        >
                          +
                        </button>
                      </div>

                      <button
                        className="remove-btn"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </>
            )}

            <div className="summary">
              <div>
                <span>Subtotal</span>
                <span>{money(subtotal)}</span>
              </div>

              <div>
                <span>Tax</span>
                <span>{money(tax)}</span>
              </div>

              <div className="total">
                <span>Total</span>
                <span>{money(total)}</span>
              </div>
            </div>

            <button
              className="checkout-btn"
              disabled={lineItems.length === 0}
              onClick={() =>
                alert(
                  `Checking out ${itemCount} items for ${money(total)}`
                )
              }
            >
              Checkout · {money(total)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;