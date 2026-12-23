import React, { useEffect, useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 1499,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    description: "Premium sound quality with comfortable design.",
    rating: 4.5,
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Electronics",
    price: 2499,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    description: "Track your fitness and stay connected.",
    rating: 4.7,
  },
  {
    id: 3,
    name: "Running Shoes",
    category: "Fashion",
    price: 1999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    description: "Comfortable shoes for everyday activities.",
    rating: 4.4,
  },
  {
    id: 4,
    name: "Stylish Handbag",
    category: "Fashion",
    price: 1799,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    description: "Elegant handbag for every occasion.",
    rating: 4.6,
  },
  {
    id: 5,
    name: "Classic Sunglasses",
    category: "Accessories",
    price: 999,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    description: "Stylish sunglasses with UV protection.",
    rating: 4.3,
  },
  {
    id: 6,
    name: "Travel Backpack",
    category: "Accessories",
    price: 1299,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    description: "Spacious backpack for travel and college.",
    rating: 4.5,
  },
  {
    id: 7,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 1899,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
    description: "Enjoy music with powerful sound.",
    rating: 4.4,
  },
  {
    id: 8,
    name: "Casual T-Shirt",
    category: "Fashion",
    price: 699,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    description: "Soft and comfortable everyday wear.",
    rating: 4.2,
  },
];

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("shopease-cart")) || [];
    } catch {
      return [];
    }
  });

  const [showCart, setShowCart] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem("shopease-cart", JSON.stringify(cart));
  }, [cart]);

  const categories = [
    "All",
    "Electronics",
    "Fashion",
    "Accessories",
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const addToCart = (product) => {
    setCart((previousCart) => {
      const existing = previousCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });

    setMessage(`${product.name} added to cart!`);

    setTimeout(() => setMessage(""), 2000);
  };

  const increaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  };

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const checkout = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    alert(
      `Thank you for shopping at ShopEase!\nYour total is ₹${totalPrice.toLocaleString("en-IN")}`
    );

    setCart([]);
    setShowCart(false);
  };

  return (
    <div className="app">

      {/* NAVBAR */}
      <header className="navbar">
        <a className="logo" href="#home">
          🇮🇳 ShopEase
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <button
          className="cart-button"
          onClick={() => setShowCart(!showCart)}
        >
          🛒 Cart ({totalItems})
        </button>
      </header>

      {/* HERO SECTION */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <span className="hero-tag">WELCOME TO SHOPEASE</span>

          <h1>
            Discover Your
            <br />
            Perfect Style
          </h1>

          <p>
            Shop your favorite products at amazing prices.
            Quality products, exciting offers and happy shopping!
          </p>

          <a href="#products" className="shop-now">
            Shop Now →
          </a>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="feature-card">
          <span>🚚</span>
          <h3>Free Delivery</h3>
          <p>On selected orders</p>
        </div>

        <div className="feature-card">
          <span>💳</span>
          <h3>Secure Payment</h3>
          <p>Safe shopping experience</p>
        </div>

        <div className="feature-card">
          <span>⭐</span>
          <h3>Best Quality</h3>
          <p>Quality products</p>
        </div>

        <div className="feature-card">
          <span>🎧</span>
          <h3>24/7 Support</h3>
          <p>We are here to help</p>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products-section" id="products">
        <div className="section-heading">
          <span>OUR COLLECTION</span>
          <h2>Explore Our Products</h2>
          <p>Find something special for yourself.</p>
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <span>🔍</span>
        </div>

        <div className="category-buttons">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {message && (
          <div className="success-message">
            {message}
          </div>
        )}

        <div className="product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div className="product-card" key={product.id}>
                <div className="product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                  />
                  <span className="product-category">
                    {product.category}
                  </span>
                </div>

                <div className="product-details">
                  <h3>{product.name}</h3>

                  <p>{product.description}</p>

                  <div className="rating">
                    ⭐ {product.rating} / 5
                  </div>

                  <div className="product-bottom">
                    <strong>
                      ₹{product.price.toLocaleString("en-IN")}
                    </strong>

                    <button
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart +
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="no-products">
              <h3>No products found!</h3>
              <p>Try another search or category.</p>
            </div>
          )}
        </div>
      </section>

      {/* CART */}
      {showCart && (
        <section className="cart-section" id="cart">
          <div className="cart-heading">
            <h2>🛒 Your Shopping Cart</h2>

            <button
              className="close-cart"
              onClick={() => setShowCart(false)}
            >
              ✕
            </button>
          </div>

          {cart.length === 0 ? (
            <p className="empty-cart">
              Your cart is empty. Start shopping!
            </p>
          ) : (
            <>
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p>₹{item.price.toLocaleString("en-IN")}</p>

                    <div className="quantity-controls">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    className="remove-button"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}

              <div className="cart-total">
                <h3>
                  Total: ₹{totalPrice.toLocaleString("en-IN")}
                </h3>

                <button onClick={checkout}>
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </section>
      )}

      {/* ABOUT */}
      <section className="about-section" id="about">
        <div className="about-content">
          <span>ABOUT US</span>
          <h2>Shopping Made Easy with ShopEase</h2>

          <p>
            ShopEase is your online shopping destination.
            We bring together fashion, electronics and
            accessories in one place. Our goal is to make
            shopping simple, enjoyable and affordable.
          </p>

          <a href="#products">Explore Products →</a>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact">
        <div className="footer-content">
          <div>
            <h2>🇮🇳 ShopEase</h2>
            <p>Your happiness is our priority.</p>
          </div>

          <div>
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#products">Products</a>
            <a href="#about">About Us</a>
          </div>

          <div>
            <h3>Contact</h3>
            <p>Email: support@shopease.com</p>
            <p>India</p>
          </div>
        </div>

        <div className="copyright">
          © 2026 ShopEase. All Rights Reserved.
        </div>
      </footer>

    </div>
  );
}

export default App;

