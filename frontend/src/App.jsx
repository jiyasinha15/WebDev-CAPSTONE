
import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  Route,
  Routes,
  useNavigate,
  useParams,
} from "react-router-dom";
import {
  ShoppingBag,
  ShoppingCart,
  Search,
  LogOut,
  User,
  Package,
  ShieldCheck,
  Menu,
  X,
  Heart,
  ArrowRight,
  Truck,
  RefreshCw,
  Headphones,
  Sparkles,
  Trash2,
  Plus,
  Minus,
} from "lucide-react";

import api from "./api";
import { ShopContext } from "./store";
import { useContext } from "react";
import { WishlistProvider, useWishlist } from "./WishlistContext";
import OrderTracker from "./OrderTracker";

/* ================= HEADER ================= */

function Header() {
  const { user, cart, logout } = useContext(ShopContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <header className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          <ShoppingBag size={25} />
          <span>ShopEase</span>
        </Link>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <NavLink to="/" onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>

          <NavLink to="/products" onClick={() => setMenuOpen(false)}>
            Products
          </NavLink>

          {user && (
            <NavLink to="/wishlist" onClick={() => setMenuOpen(false)}>
              <Heart size={17} /> Wishlist
            </NavLink>
          )}

          <NavLink to="/cart" onClick={() => setMenuOpen(false)}>
            <ShoppingCart size={17} /> Cart ({cartCount})
          </NavLink>

          {user && (
            <NavLink to="/orders" onClick={() => setMenuOpen(false)}>
              My Orders
            </NavLink>
          )}

          {String(user?.role || "").toLowerCase() === "admin" && (
            <NavLink to="/admin">
              Admin
            </NavLink>
          )}

          {user ? (
            <button
              className="nav-auth"
              onClick={() => {
                logout();
                setMenuOpen(false);
              }}
            >
              <LogOut size={17} /> Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="nav-auth"
              onClick={() => setMenuOpen(false)}
            >
              <User size={17} /> Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

/* ================= PRODUCT CARD ================= */


function ProductCard({ product }) {
  const { addToCart } = useContext(ShopContext);
  const { wishlistProducts, toggleWishlist } = useWishlist();
  const navigate = useNavigate();

  const liked = wishlistProducts.some(
    (item) => item._id === product._id
  );

  const handleWishlist = async () => {
    try {
      if (!user) {
        navigate("/login");
        return;
      }
      await toggleWishlist(product._id);
    } catch (error) {
      alert(error.response?.data?.message || "Wishlist update failed");
    }
  };

  const { user } = useContext(ShopContext);

  return (
    <article className="product-card">
      <div style={{ position: "relative" }}>
        <Link to={`/products/${product._id}`} className="product-image">
          <img
            src={product.image || "https://placehold.co/500x400?text=ShopEase"}
            alt={product.name}
          />
          <span className="product-category">{product.category}</span>
        </Link>

        <button
          type="button"
          onClick={handleWishlist}
          aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            border: "none",
            borderRadius: "50%",
            width: "38px",
            height: "38px",
            background: "white",
            color: liked ? "#e84c68" : "#555",
            cursor: "pointer",
            display: "grid",
            placeItems: "center",
          }}
        >
          <Heart size={19} fill={liked ? "#e84c68" : "none"} />
        </button>
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>
        <p>{product.description?.slice(0, 75) || "Explore this product"}</p>

        <div className="product-bottom">
          <strong>₹{product.price}</strong>
          <button className="add-cart-btn" onClick={() => addToCart(product)}>
            <ShoppingCart size={16} /> Add
          </button>
        </div>
      </div>
    </article>
  );
}


/* ================= HOME PAGE ================= */

function Home() {
  const { products, loading, fetchProducts } = useContext(ShopContext);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    fetchProducts();
  }, []);

  const categories = [
    { name: "Electronics", emoji: "💻" },
    { name: "Fashion", emoji: "👗" },
    { name: "Home", emoji: "🏠" },
    { name: "Accessories", emoji: "⌚" },
  ];

  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">
            <Sparkles size={16} /> Welcome to ShopEase
          </span>

          <h1>
            Discover Your
            <br />
            <span>Perfect Style.</span>
          </h1>

          <p>
            Shop your favourite products at amazing prices.
            A smarter and easier shopping experience starts here.
          </p>

          <Link to="/products" className="primary-btn">
            Explore Products <ArrowRight size={18} />
          </Link>

          <div className="hero-note">
            <span><Truck size={17} /> Easy Shopping</span>
            <span><RefreshCw size={17} /> Quality Products</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
            alt="ShopEase shopping collection"
          />
        </div>
      </section>

      <section className="trust-strip">
        <div><Truck /> Easy Delivery</div>
        <div><ShieldCheck /> Secure Shopping</div>
        <div><Headphones /> Customer Support</div>
        <div><RefreshCw /> Easy Returns</div>
      </section>

      <section className="categories-section" id="categories">
        <div className="section-heading">
          <span>EXPLORE COLLECTIONS</span>
          <h2>Shop by Category</h2>
          <p>Find exactly what you are looking for.</p>
        </div>

        <div className="category-grid">
          {categories.map((item) => (
            <button
              className="category-card"
              key={item.name}
              onClick={() => {
                setCategory(item.name);
                document
                  .getElementById("products-section")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <span>{item.emoji}</span>
              <h3>{item.name}</h3>
              <ArrowRight size={18} />
            </button>
          ))}
        </div>
      </section>

      <section className="products-section" id="products-section">
        <div className="section-heading">
          <span>OUR COLLECTION</span>
          <h2>Featured Products</h2>
          <p>Discover products selected for you.</p>
        </div>

        <div className="product-toolbar">
          <div className="search-box">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            {categories.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        {loading ? (
          <p className="loading-text">Loading products...</p>
        ) : filteredProducts.length > 0 ? (
          <div className="product-grid">
            {filteredProducts.slice(0, 8).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Package size={40} />
            <h3>No products found</h3>
            <p>Try another search or category.</p>
          </div>
        )}

        <div className="view-all">
          <Link to="/products" className="secondary-btn">
            View All Products <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section className="bottom-banner">
        <div>
          <span>SHOP SMART. LIVE BETTER.</span>
          <h2>Your next favourite product is waiting.</h2>
          <p>Explore our collection and enjoy shopping with ShopEase.</p>
        </div>
        <Link to="/products" className="primary-btn">
          Start Shopping <ArrowRight size={18} />
        </Link>
      </section>
    </>
  );
}

/* ================= ALL PRODUCTS ================= */

function Products() {
  const { products, loading, fetchProducts } = useContext(ShopContext);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const filtered = products.filter((product) =>
    product.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="page-container">
      <div className="section-heading">
        <span>SHOP WITH US</span>
        <h2>All Products</h2>
        <p>Explore our complete collection.</p>
      </div>

      <div className="search-box">
        <Search size={19} />
        <input
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <p>Loading products...</p>
      ) : filtered.length ? (
        <div className="product-grid">
          {filtered.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Package size={40} />
          <h3>No products available</h3>
        </div>
      )}
    </main>
  );
}

/* ================= PRODUCT DETAIL ================= */

function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useContext(ShopContext);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data.product || data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    getProduct();
  }, [id]);

  if (loading) return <p className="loading-text">Loading product...</p>;
  if (!product) return <h2 className="page-container">Product not found.</h2>;

  return (
    <main className="page-container detail-page">
      <div className="detail-image">
        <img
          src={product.image || "https://placehold.co/600x500"}
          alt={product.name}
        />
      </div>

      <div className="detail-info">
        <span>{product.category}</span>
        <h1>{product.name}</h1>
        <h2>₹{product.price}</h2>
        <p>{product.description}</p>
        <p>Available Stock: {product.stock ?? "Available"}</p>

        <button
          className="primary-btn"
          onClick={() => addToCart(product)}
        >
          <ShoppingCart size={18} /> Add to Cart
        </button>
      </div>
    </main>
  );
}

/* ================= LOGIN ================= */

function Login() {
  const navigate = useNavigate();
  const { saveSession } = useContext(ShopContext);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data } = await api.post("/auth/login", form);
      console.log("ADMIN LOGIN DATA:", data);
      console.log("USER ROLE:", data.user?.role);
      saveSession(data);
      console.log("Logged in user:", data.user);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <div className="auth-icon"><User size={28} /></div>
        <h2>Welcome Back!</h2>
        <p>Login to continue shopping.</p>

        {error && <p className="error-message">{error}</p>}

        <label>Email Address</label>
        <input
          type="email"
          required
          placeholder="Enter your email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <label>Password</label>
        <input
          type="password"
          required
          placeholder="Enter your password"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button className="primary-btn full-btn" disabled={loading}>
          {loading ? "Please wait..." : "Login"}
        </button>

        <p className="auth-switch">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </main>
  );
}

/* ================= REGISTER ================= */

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post("/auth/register", form);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <div className="auth-icon"><ShoppingBag size={28} /></div>
        <h2>Create Account</h2>
        <p>Join ShopEase and start shopping.</p>

        {error && <p className="error-message">{error}</p>}

        <label>Full Name</label>
        <input
          required
          placeholder="Enter your name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <label>Email Address</label>
        <input
          type="email"
          required
          placeholder="Enter your email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <label>Password</label>
        <input
          type="password"
          required
          minLength={6}
          placeholder="Create a password"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button className="primary-btn full-btn" disabled={loading}>
          {loading ? "Creating account..." : "Register"}
        </button>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </main>
  );
}

/* ================= CART ================= */

function Cart() {
  const { cart, changeQty, removeFromCart, cartTotal } =
    useContext(ShopContext);

  const navigate = useNavigate();

  if (!cart.length) {
    return (
      <main className="empty-state page-container">
        <ShoppingCart size={45} />
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <Link to="/products" className="primary-btn">
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="page-container">
      <div className="section-heading">
        <span>YOUR SHOPPING BAG</span>
        <h2>Shopping Cart</h2>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => {
            const product = item.product || item;
            const id = product._id;

            return (
              <div className="cart-item" key={id}>
                <img
                  src={product.image || "https://placehold.co/120"}
                  alt={product.name}
                />

                <div className="cart-item-info">
                  <h3>{product.name}</h3>
                  <strong>₹{product.price}</strong>

                  <div className="quantity-control">
                    <button onClick={() => changeQty(id, -1)}>
                      <Minus size={15} />
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => changeQty(id, 1)}>
                      <Plus size={15} />
                    </button>
                  </div>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(id)}
                  aria-label="Remove product"
                >
                  <Trash2 size={19} />
                </button>
              </div>
            );
          })}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-line">
            <span>Subtotal</span>
            <strong>₹{cartTotal}</strong>
          </div>
          <div className="summary-line">
            <span>Delivery</span>
            <strong>Free</strong>
          </div>
          <div className="summary-total">
            <span>Total</span>
            <strong>₹{cartTotal}</strong>
          </div>

          <button
            className="primary-btn full-btn"
            onClick={() => navigate("/checkout")}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </main>
  );
}

/* ================= CHECKOUT ================= */

function Checkout() {
  const navigate = useNavigate();
  const { cart, cartTotal } = useContext(ShopContext);

  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleOrder = async (e) => {
    e.preventDefault();

    if (!cart.length) {
      setError("Your cart is empty.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await api.post("/orders", {
        items: cart.map((item) => ({
          productId: (item.product || item)._id,
          quantity: item.quantity,
        })),
        shippingAddress: address,
        paymentMethod: "COD",
      });

      navigate("/orders");
    } catch (err) {
      setError(err.response?.data?.message || "Order could not be placed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleOrder}>
        <div className="auth-icon"><Package size={28} /></div>
        <h2>Checkout</h2>
        <p>Complete your delivery details.</p>

        {error && <p className="error-message">{error}</p>}

        <label>Delivery Address</label>
        <textarea
          required
          rows="4"
          placeholder="Enter your complete address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <div className="summary-total">
          <span>Total Amount</span>
          <strong>₹{cartTotal}</strong>
        </div>

        <p>Payment Method: Cash on Delivery</p>

        <button
          className="primary-btn full-btn"
          disabled={loading || !cart.length}
        >
          {loading ? "Placing Order..." : "Place Order"}
        </button>
      </form>
    </main>
  );
}

/* ================= MY ORDERS ================= */

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getOrders = async () => {
      try {
        const { data } = await api.get("/orders/my-orders");
        setOrders(data.orders || data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    getOrders();
  }, []);

  return (
    <main className="page-container">
      <div className="section-heading">
        <span>YOUR ACCOUNT</span>
        <h2>My Orders</h2>
      </div>

      {loading ? (
        <p>Loading orders...</p>
      ) : orders.length ? (
        <div className="orders-list">
          {orders.map((order) => (
            <div className="order-card" key={order._id}>
              <div>
                <h3>Order #{order._id.slice(-8)}</h3>
                <p>
                  Date: {new Date(order.createdAt).toLocaleDateString()}
                </p>
                <p>Status: <strong>{order.status}</strong></p>
                <OrderTracker status={order.status} />
              </div>

              <strong>₹{order.total}</strong>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Package size={40} />
          <h3>No orders yet</h3>
          <Link to="/products" className="primary-btn">
            Start Shopping
          </Link>
        </div>
      )}
    </main>
  );
}


/* ================= Wishlist ================= */


function Wishlist() {
  const { wishlistProducts, wishlistLoading } = useWishlist();

  return (
    <main className="page-container">
      <div className="section-heading">
        <span>YOUR FAVOURITES</span>
        <h2>My Wishlist ❤️</h2>
        <p>Your saved products in one place.</p>
      </div>

      {wishlistLoading ? (
        <p>Loading wishlist...</p>
      ) : wishlistProducts.length ? (
        <div className="product-grid">
          {wishlistProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Heart size={42} />
          <h3>Your wishlist is empty</h3>
          <p>Save your favourite products to see them here.</p>
          <Link to="/products" className="primary-btn">
            Explore Products
          </Link>
        </div>
      )}
    </main>
  );
}



/* ================= ADMIN DASHBOARD ================= */


function Admin() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [uploading, setUploading] = useState(false);

  const emptyForm = {
    name: "",
    description: "",
    price: "",
    category: "Electronics",
    image: "",
    stock: "",
  };

  const [form, setForm] = useState(emptyForm);

  const loadData = async () => {
    try {
      const [productRes, orderRes] = await Promise.all([
        api.get("/products"),
        api.get("/orders"),
      ]);

      setProducts(productRes.data.products || productRes.data);
      setOrders(orderRes.data.orders || orderRes.data);
    } catch (error) {
      console.error(error);
      setMessage("Unable to load admin data.");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image size must be less than 5 MB.");
      return;
    }

    setSelectedFile(file);
    setMessage("");

    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setSelectedFile(null);
    setImagePreview("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      setUploading(true);

      let imageUrl = form.image;

      // Upload selected image to Cloudinary
      if (selectedFile) {
        const imageData = new FormData();
        imageData.append("image", selectedFile);

        const uploadRes = await api.post("/upload", imageData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        imageUrl = uploadRes.data.image;

        imageUrl = uploadRes.data.image;
      }

      const payload = {
        ...form,
        image: imageUrl,
        price: Number(form.price),
        stock: Number(form.stock),
      };

      if (editingId) {
        await api.put(`/products/${editingId}`, payload);
        setMessage("Product updated successfully!");
      } else {
        await api.post("/products", payload);
        setMessage("Product added successfully!");
      }

      resetForm();
      loadData();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to save product."
      );
    } finally {
      setUploading(false);
    }
  };

  const editProduct = (product) => {
    setEditingId(product._id);

    setForm({
      name: product.name || "",
      description: product.description || "",
      price: product.price || "",
      category: product.category || "Electronics",
      image: product.image || "",
      stock: product.stock || "",
    });

    setSelectedFile(null);
    setImagePreview(product.image || "");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await api.delete(`/products/${id}`);
      setMessage("Product deleted successfully!");
      loadData();
    } catch (error) {
      setMessage("Unable to delete product.");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/orders/${id}/status`, { status });
      setMessage("Order status updated!");
      loadData();
    } catch (error) {
      setMessage("Unable to update order status.");
    }
  };

  return (
    <main className="page-container admin-page">
      <div className="section-heading">
        <span>MANAGE YOUR STORE</span>
        <h2>Admin Dashboard</h2>
        <p>Manage products and customer orders.</p>
      </div>

      {message && <p className="success-message">{message}</p>}

      <div className="admin-stats">
        <div className="admin-stat">
          <Package size={25} />
          <h3>{products.length}</h3>
          <p>Total Products</p>
        </div>

        <div className="admin-stat">
          <ShoppingBag size={25} />
          <h3>{orders.length}</h3>
          <p>Total Orders</p>
        </div>
      </div>

      <section className="admin-section">
        <h2>{editingId ? "Update Product" : "Add New Product"}</h2>

        <form className="admin-form" onSubmit={handleSubmit}>
          <input
            placeholder="Product Name"
            required
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            type="number"
            placeholder="Price"
            required
            min="0"
            value={form.price}
            onChange={(e) =>
              setForm({ ...form, price: e.target.value })
            }
          />

          <select
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
          >
            <option>Electronics</option>
            <option>Fashion</option>
            <option>Home</option>
            <option>Accessories</option>
          </select>

          <input
            type="number"
            placeholder="Stock"
            required
            min="0"
            value={form.stock}
            onChange={(e) =>
              setForm({ ...form, stock: e.target.value })
            }
          />

          <label>Product Image</label>

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />

          {imagePreview && (
            <div style={{ margin: "12px 0" }}>
              <p>Image Preview:</p>
              <img
                src={imagePreview}
                alt="Product preview"
                style={{
                  width: "180px",
                  height: "150px",
                  objectFit: "cover",
                  borderRadius: "12px",
                }}
              />
            </div>
          )}

          <textarea
            placeholder="Product Description"
            rows="3"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />

          <button className="primary-btn" disabled={uploading}>
            {uploading
              ? "Uploading & Saving..."
              : editingId
                ? "Update Product"
                : "Add Product"}
          </button>

          {editingId && (
            <button
              type="button"
              className="secondary-btn"
              onClick={resetForm}
              disabled={uploading}
            >
              Cancel Edit
            </button>
          )}
        </form>
      </section>

      <section className="admin-section">
        <h2>Manage Products</h2>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Category</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td>{product.name}</td>
                  <td>₹{product.price}</td>
                  <td>{product.category}</td>
                  <td>{product.stock}</td>
                  <td>
                    <button onClick={() => editProduct(product)}>
                      Edit
                    </button>
                    <button onClick={() => deleteProduct(product._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="admin-section">
        <h2>Manage Orders</h2>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Update Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>#{order._id.slice(-8)}</td>
                  <td>₹{order.total}</td>
                  <td>{order.status}</td>
                  <td>
                    <select
                      value={order.status}
                      onChange={(e) =>
                        updateStatus(order._id, e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}


/* ================= PROTECTED ADMIN ROUTE ================= */

function AdminRoute() {
  const { user } = useContext(ShopContext);

  if (!user) return <Login />;

  if (String(user.role || "").toLowerCase() !== "admin") {
    return <h2 className="page-container">Access denied. Admin only.</h2>;
  }

  return <Admin />;
}

/* ================= NOT FOUND ================= */

function NotFound() {
  return (
    <main className="empty-state page-container">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <Link to="/" className="primary-btn">Go Home</Link>
    </main>
  );
}

/* ================= MAIN APP ================= */

export default function App() {
  return (
    <WishlistProvider>
      <>
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/admin" element={<AdminRoute />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <footer className="footer">
          <Link to="/" className="logo">
            <ShoppingBag size={22} /> ShopEase
          </Link>
          <p>Making online shopping simple and enjoyable.</p>
          <span>© {new Date().getFullYear()} ShopEase. All rights reserved.</span>
        </footer>
      </>
    </WishlistProvider>
  );
}
