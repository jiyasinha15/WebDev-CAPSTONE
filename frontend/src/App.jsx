
import { useEffect, useState } from "react";
import {
  Link, NavLink, Route, Routes, useNavigate, useParams
} from "react-router-dom";
import {
  ShoppingBag, ShoppingCart, Search, LogOut, User, Package,
  ShieldCheck, Menu, X, Heart, ArrowRight, Star, Truck,
  RefreshCw, Headphones, Sparkles, SlidersHorizontal
} from "lucide-react";
import { useShop } from "./store";
import api from "./api";

const money = n => `₹${Number(n || 0).toLocaleString("en-IN")}`;

const fallback =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800";

const categoryImages = [
  {
    name: "Electronics",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500"
  },
  {
    name: "Fashion",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500"
  },
  {
    name: "Home",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500"
  },
  {
    name: "Accessories",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  }
];

/* ================= HEADER ================= */

function Header() {
  const { user, logout, cart } = useShop();
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="header">
      <div className="nav wrap">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-icon"><ShoppingBag size={21} /></span>
          ShopEase<span className="dot">.</span>
        </Link>

        <button className="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>

        <nav className={open ? "navlinks show" : "navlinks"}>
          <NavLink to="/" onClick={closeMenu}>Home</NavLink>
          <a href="/#categories" onClick={closeMenu}>Categories</a>
          <a href="/#products" onClick={closeMenu}>Products</a>

          <NavLink to="/cart" onClick={closeMenu}>
            <ShoppingCart size={17} /> Cart
            <b className="count">
              {cart.reduce((n, x) => n + x.quantity, 0)}
            </b>
          </NavLink>

          {user && (
            <NavLink to="/orders" onClick={closeMenu}>
              <Package size={17} /> My Orders
            </NavLink>
          )}

          {user?.role === "admin" && (
            <NavLink to="/admin" onClick={closeMenu}>
              <ShieldCheck size={17} /> Admin
            </NavLink>
          )}

          {user ? (
            <button className="nav-action" onClick={() => {
              logout();
              closeMenu();
            }}>
              <LogOut size={16} /> Logout
            </button>
          ) : (
            <NavLink className="login-link" to="/login" onClick={closeMenu}>
              <User size={16} /> Login
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}

/* ================= PRODUCT CARD ================= */

function ProductCard({ p, wishlist, toggleWishlist }) {
  const { addToCart } = useShop();
  const liked = wishlist.includes(p._id);

  return (
    <article className="product-card">
      <Link to={`/product/${p._id}`} className="product-image">
        <img
          src={p.image || fallback}
          alt={p.name}
          onError={e => {
            e.currentTarget.src = fallback;
          }}
        />
        <span className="category-tag">{p.category || "General"}</span>
      </Link>

      <button
        type="button"
        onClick={() => toggleWishlist(p._id)}
        aria-label="Toggle wishlist"
        style={{
          position: "absolute",
          marginTop: "-220px",
          right: "12px",
          width: "36px",
          height: "36px",
          border: "0",
          borderRadius: "50%",
          background: "white",
          color: liked ? "#e34d65" : "#53635a",
          display: "grid",
          placeItems: "center",
          cursor: "pointer",
          zIndex: 2
        }}
      >
        <Heart size={18} fill={liked ? "#e34d65" : "none"} />
      </button>

      <div className="product-info">
        <Link to={`/product/${p._id}`} className="product-name">
          {p.name}
        </Link>

        <p className="muted small">
          {p.stock > 0 ? `${p.stock} in stock` : "Out of stock"}
        </p>

        <div className="product-bottom">
          <strong>{money(p.price)}</strong>
          <button
            disabled={!p.stock}
            className="add-btn"
            onClick={() => addToCart(p)}
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}

/* ================= HOME PAGE ================= */

function Home() {
  const { products, fetchProducts, loading } = useShop();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("latest");
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const categories = [
    "All",
    ...new Set(products.map(p => p.category).filter(Boolean))
  ];

  const toggleWishlist = id => {
    setWishlist(old =>
      old.includes(id)
        ? old.filter(item => item !== id)
        : [...old, id]
    );
  };

  const runSearch = e => {
    e.preventDefault();
    fetchProducts({ search, category });
  };

  const chooseCategory = value => {
    setCategory(value);
    fetchProducts({ search, category: value });
    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  const sortedProducts = [...products].sort((a, b) => {
    if (sort === "low") return a.price - b.price;
    if (sort === "high") return b.price - a.price;
    if (sort === "name") return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">
              <Sparkles size={14} style={{ verticalAlign: "middle" }} />
              {" "}YOUR EVERYDAY MARKETPLACE
            </span>

            <h1>
              Find what you love.
              <br />
              <em>Love what you find.</em>
            </h1>

            <p>
              Discover amazing products, explore new collections and enjoy
              a simple shopping experience — all in one place.
            </p>

            <a className="primary-btn" href="#products">
              Explore products <ArrowRight size={18} />
            </a>

            <div style={{
              display: "flex",
              gap: "22px",
              flexWrap: "wrap",
              marginTop: "30px",
              color: "#587365",
              fontSize: "13px",
              fontWeight: 600
            }}>
              <span><Truck size={16} /> Easy delivery</span>
              <span><ShieldCheck size={16} /> Secure shopping</span>
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-circle"></div>
            <img
              src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=900"
              alt="ShopEase shopping collection"
            />
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="wrap" style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
        gap: "16px",
        paddingTop: "25px"
      }}>
        {[
          [Truck, "Easy Delivery", "Convenient shopping"],
          [ShieldCheck, "Secure Shopping", "Safe account access"],
          [RefreshCw, "Easy Ordering", "Simple order process"],
          [Headphones, "Customer Support", "We're here to help"]
        ].map(([Icon, title, sub]) => (
          <div key={title} style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "17px",
            background: "#fff",
            border: "1px solid #e8eee9",
            borderRadius: "12px"
          }}>
            <span style={{
              background: "#e8f5ef",
              color: "#087f5b",
              width: "42px",
              height: "42px",
              borderRadius: "11px",
              display: "grid",
              placeItems: "center",
              flexShrink: 0
            }}>
              <Icon size={20} />
            </span>
            <span>
              <b style={{ display: "block", fontSize: "13px" }}>{title}</b>
              <small style={{ color: "#89918e" }}>{sub}</small>
            </span>
          </div>
        ))}
      </section>

      {/* CATEGORIES */}
      <section className="wrap section" id="categories">
        <div className="section-head">
          <div>
            <span className="eyebrow">FIND YOUR FAVOURITES</span>
            <h2>Shop by category</h2>
          </div>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))",
          gap: "18px"
        }}>
          {categoryImages.map(item => (
            <button
              key={item.name}
              onClick={() => chooseCategory(item.name)}
              style={{
                border: "0",
                padding: 0,
                background: "#fff",
                borderRadius: "15px",
                overflow: "hidden",
                textAlign: "left",
                cursor: "pointer",
                boxShadow: "0 5px 20px rgba(20,48,34,.06)"
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "100%",
                  height: "145px",
                  objectFit: "cover",
                  display: "block"
                }}
              />
              <span style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "15px",
                fontWeight: 700
              }}>
                {item.name}
                <ArrowRight size={17} color="#087f5b" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <main className="wrap section" id="products">
        <div className="section-head">
          <div>
            <span className="eyebrow">CURATED FOR YOU</span>
            <h2>Popular products</h2>
            <p className="muted small">
              Explore products picked for your everyday needs.
            </p>
          </div>
          <span className="muted">{products.length} products</span>
        </div>

        <div className="filters">
          <form onSubmit={runSearch} className="searchbox">
            <Search size={18} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search products..."
            />
            <button type="submit">Search</button>
          </form>

          <select
            value={category}
            onChange={e => {
              setCategory(e.target.value);
              fetchProducts({ search, category: e.target.value });
            }}
          >
            {categories.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select value={sort} onChange={e => setSort(e.target.value)}>
            <option value="latest">Sort: Default</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>

        {loading ? (
          <p className="notice">Loading products...</p>
        ) : sortedProducts.length ? (
          <div className="product-grid">
            {sortedProducts.map(p => (
              <ProductCard
                key={p._id}
                p={p}
                wishlist={wishlist}
                toggleWishlist={toggleWishlist}
              />
            ))}
          </div>
        ) : (
          <div className="empty">
            <ShoppingBag size={38} />
            <h3>No products found</h3>
            <p>Add products from the admin dashboard to display them here.</p>
            <Link to="/admin" className="primary-btn">
              Go to Admin
            </Link>
          </div>
        )}

        {wishlist.length > 0 && (
          <p className="muted small" style={{ marginTop: "20px" }}>
            <Heart size={14} fill="#e34d65" color="#e34d65"
              style={{ verticalAlign: "middle" }} />
            {" "}{wishlist.length} products added to your wishlist
          </p>
        )}
      </main>

      {/* BOTTOM BANNER */}
      <section style={{
        background: "#eaf4ed",
        padding: "45px 0",
        marginBottom: "20px"
      }}>
        <div className="wrap" style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "20px",
          flexWrap: "wrap"
        }}>
          <div>
            <span className="eyebrow">SHOP SMARTER WITH SHOPEASE</span>
            <h2 style={{
              fontFamily: "Manrope",
              fontSize: "27px",
              margin: "10px 0"
            }}>
              Your next favourite find is waiting.
            </h2>
            <p className="muted">Browse the collection and find something you love.</p>
          </div>
          <a className="primary-btn" href="#products">
            Start shopping <ArrowRight size={17} />
          </a>
        </div>
      </section>
    </>
  );
}

/* ================= PRODUCT DETAIL ================= */

function ProductDetail({ id }) {
  const [p, setP] = useState(null);
  const { addToCart } = useShop();

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(r => setP(r.data.product))
      .catch(() => setP(false));
  }, [id]);

  if (p === null) return <div className="wrap section">Loading...</div>;
  if (!p) return <div className="wrap section">Product not found.</div>;

  return (
    <main className="wrap section detail">
      <img src={p.image || fallback} alt={p.name} />
      <div>
        <span className="eyebrow">{p.category}</span>
        <h1>{p.name}</h1>
        <h2>{money(p.price)}</h2>
        <p>{p.description}</p>
        <p className="muted">{p.stock} available</p>
        <button
          className="primary-btn"
          disabled={!p.stock}
          onClick={() => addToCart(p)}
        >
          <ShoppingCart size={18} /> Add to cart
        </button>
      </div>
    </main>
  );
}

/* ================= LOGIN / REGISTER ================= */

function Login() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const { saveSession } = useShop();
  const nav = useNavigate();

  const submit = async e => {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      const { data } = await api.post(`/auth/${mode}`, form);
      saveSession(data);
      nav(data.user.role === "admin" ? "/admin" : "/");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="auth-wrap">
      <form className="auth-card" onSubmit={submit}>
        <span className="eyebrow">WELCOME TO SHOPEASE</span>
        <h1>{mode === "login" ? "Welcome back" : "Create account"}</h1>
        <p className="muted">
          {mode === "login"
            ? "Login to continue shopping."
            : "Join us and start exploring."}
        </p>

        {mode === "register" && (
          <label>
            Full name
            <input
              required
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
            />
          </label>
        )}

        <label>
          Email address
          <input
            type="email"
            required
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
          />
        </label>

        <label>
          Password
          <input
            type="password"
            minLength="6"
            required
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
          />
        </label>

        {error && <p className="error">{error}</p>}

        <button className="primary-btn full" disabled={busy}>
          {busy
            ? "Please wait..."
            : mode === "login" ? "Login" : "Create account"}
        </button>

        <p className="switch">
          {mode === "login" ? "New to ShopEase?" : "Already have an account?"}
          {" "}
          <button
            type="button"
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setError("");
            }}
          >
            {mode === "login" ? "Create account" : "Login"}
          </button>
        </p>
      </form>
    </main>
  );
}

/* ================= CART ================= */

function Cart() {
  const { cart, changeQty, removeFromCart, cartTotal } = useShop();
  const nav = useNavigate();

  return (
    <main className="wrap section">
      <div className="section-head">
        <div>
          <span className="eyebrow">YOUR BAG</span>
          <h2>Shopping cart</h2>
        </div>
      </div>

      {!cart.length ? (
        <div className="empty">
          <ShoppingCart size={38} />
          <h3>Your cart is empty</h3>
          <Link className="primary-btn" to="/">Explore products</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {cart.map(p => (
              <div className="cart-item" key={p._id}>
                <img src={p.image || fallback} alt={p.name} />

                <div className="cart-desc">
                  <b>{p.name}</b>
                  <span className="muted">{money(p.price)}</span>

                  <div className="qty">
                    <button onClick={() => changeQty(p._id, p.quantity - 1)}>
                      −
                    </button>
                    <span>{p.quantity}</span>
                    <button onClick={() => changeQty(p._id, p.quantity + 1)}>
                      +
                    </button>
                    <button
                      className="remove"
                      onClick={() => removeFromCart(p._id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <strong>{money(p.price * p.quantity)}</strong>
              </div>
            ))}
          </div>

          <aside className="summary">
            <h3>Order summary</h3>
            <div><span>Subtotal</span><b>{money(cartTotal)}</b></div>
            <div><span>Shipping</span><b>Free</b></div>
            <hr />
            <div className="total">
              <span>Total</span>
              <strong>{money(cartTotal)}</strong>
            </div>
            <button
              className="primary-btn full"
              onClick={() => nav("/checkout")}
            >
              Proceed to checkout
            </button>
          </aside>
        </div>
      )}
    </main>
  );
}

/* ================= CHECKOUT ================= */

function Checkout() {
  const { cart, cartTotal, setCart, user } = useShop();
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const nav = useNavigate();

  const place = async e => {
    e.preventDefault();

    if (!user) {
      nav("/login");
      return;
    }

    setBusy(true);
    setError("");

    try {
      const { data } = await api.post("/orders", {
        items: cart.map(p => ({
          productId: p._id,
          quantity: p.quantity
        })),
        shippingAddress: address
      });

      setCart([]);
      nav("/orders", { state: { message: data.message } });
    } catch (err) {
      setError(err.response?.data?.message || "Could not place order");
    } finally {
      setBusy(false);
    }
  };

  if (!cart.length) {
    return (
      <main className="wrap section empty">
        <h3>Your cart is empty</h3>
        <Link to="/">Continue shopping</Link>
      </main>
    );
  }

  return (
    <main className="auth-wrap">
      <form className="auth-card" onSubmit={place}>
        <span className="eyebrow">ALMOST THERE</span>
        <h1>Checkout</h1>
        <p className="muted">Payment method: Cash on Delivery</p>

        <label>
          Shipping address
          <textarea
            required
            rows="4"
            value={address}
            onChange={e => setAddress(e.target.value)}
            placeholder="House no., street, city, state, PIN code"
          />
        </label>

        <div className="total checkout-total">
          <span>Order total</span>
          <strong>{money(cartTotal)}</strong>
        </div>

        {error && <p className="error">{error}</p>}

        <button className="primary-btn full" disabled={busy}>
          {busy ? "Placing order..." : "Place order"}
        </button>
      </form>
    </main>
  );
}

/* ================= MY ORDERS ================= */

function Orders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/orders/my-orders")
      .then(r => setOrders(r.data.orders))
      .catch(e => setError(e.response?.data?.message || "Please login"));
  }, []);

  return (
    <main className="wrap section">
      <span className="eyebrow">ACCOUNT</span>
      <h2>My orders</h2>

      {error && <p className="error">{error}</p>}

      {orders.length === 0 && !error ? (
        <div className="empty">No orders yet.</div>
      ) : (
        orders.map(o => (
          <div className="order-card" key={o._id}>
            <div>
              <b>Order #{o._id.slice(-7).toUpperCase()}</b>
              <p className="muted small">
                {new Date(o.createdAt).toLocaleString()}
              </p>
            </div>

            <span className="status">{o.status}</span>
            <strong>{money(o.total)}</strong>

            <p className="muted small">
              {o.items.map(i => `${i.name} × ${i.quantity}`).join(", ")}
            </p>
          </div>
        ))
      )}
    </main>
  );
}

/* ================= ADMIN DASHBOARD ================= */

function Admin() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "General",
    image: "",
    stock: 10
  });

  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState("");

  const load = async () => {
    const [p, o] = await Promise.all([
      api.get("/products"),
      api.get("/orders")
    ]);

    setProducts(p.data.products);
    setOrders(o.data.orders);
  };

  useEffect(() => {
    load().catch(e =>
      setMsg(e.response?.data?.message || "Admin access required")
    );
  }, []);

  const resetForm = () => {
    setForm({
      name: "",
      description: "",
      price: "",
      category: "General",
      image: "",
      stock: 10
    });
    setEditing(null);
  };

  const submit = async e => {
    e.preventDefault();
    setMsg("");

    try {
      if (editing) {
        await api.put(`/products/${editing}`, form);
      } else {
        await api.post("/products", form);
      }

      resetForm();
      setMsg("Product saved successfully");
      await load();
    } catch (e) {
      setMsg(e.response?.data?.message || "Unable to save product");
    }
  };

  const edit = p => {
    setEditing(p._id);
    setForm({
      name: p.name,
      description: p.description,
      price: p.price,
      category: p.category,
      image: p.image,
      stock: p.stock
    });
    window.scrollTo(0, 0);
  };

  const del = async id => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await api.delete(`/products/${id}`);
      setMsg("Product deleted");
      await load();
    } catch (e) {
      setMsg(e.response?.data?.message || "Delete failed");
    }
  };

  const status = async (id, value) => {
    try {
      await api.patch(`/orders/${id}/status`, { status: value });
      await load();
    } catch (e) {
      setMsg(e.response?.data?.message || "Status update failed");
    }
  };

  return (
    <main className="wrap section admin">
      <span className="eyebrow">CONTROL CENTER</span>
      <h1>Admin dashboard</h1>

      {msg && <p className="notice">{msg}</p>}

      <div className="stats">
        <div><span>Total Products</span><b>{products.length}</b></div>
        <div><span>Total Orders</span><b>{orders.length}</b></div>
        <div>
          <span>Revenue (all orders)</span>
          <b>{money(orders.reduce((s, o) => s + o.total, 0))}</b>
        </div>
      </div>

      <div className="admin-grid">
        <form className="panel" onSubmit={submit}>
          <h3>{editing ? "Update product" : "Add a product"}</h3>

          <label>
            Product name
            <input
              required
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
            />
          </label>

          <label>
            Description
            <textarea
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
            />
          </label>

          <div className="two">
            <label>
              Price (₹)
              <input
                required
                type="number"
                min="0"
                value={form.price}
                onChange={e => setForm({ ...form, price: e.target.value })}
              />
            </label>

            <label>
              Stock
              <input
                type="number"
                min="0"
                value={form.stock}
                onChange={e => setForm({ ...form, stock: e.target.value })}
              />
            </label>
          </div>

          <label>
            Category
            <input
              value={form.category}
              onChange={e => setForm({ ...form, category: e.target.value })}
            />
          </label>

          <label>
            Image URL
            <input
              value={form.image}
              onChange={e => setForm({ ...form, image: e.target.value })}
              placeholder="https://..."
            />
          </label>

          <button className="primary-btn full">
            {editing ? "Save changes" : "Add product"}
          </button>

          {editing && (
            <button
              type="button"
              className="secondary-btn full"
              onClick={resetForm}
            >
              Cancel edit
            </button>
          )}
        </form>

        <section className="panel">
          <h3>Manage products</h3>

          {products.map(p => (
            <div className="manage-row" key={p._id}>
              <img src={p.image || fallback} alt={p.name} />

              <div>
                <b>{p.name}</b>
                <p className="muted small">
                  {money(p.price)} · Stock {p.stock}
                </p>
              </div>

              <button onClick={() => edit(p)}>Edit</button>
              <button className="danger" onClick={() => del(p._id)}>
                Delete
              </button>
            </div>
          ))}
        </section>
      </div>

      <section className="panel orders-panel">
        <h3>Manage orders</h3>

        {orders.length === 0 ? (
          <p className="muted">No orders yet.</p>
        ) : (
          orders.map(o => (
            <div className="manage-row order-manage" key={o._id}>
              <div>
                <b>{o.user?.name || "Customer"}</b>
                <p className="muted small">
                  {o._id.slice(-8)} · {money(o.total)}
                </p>
              </div>

              <select
                value={o.status}
                onChange={e => status(o._id, e.target.value)}
              >
                {["Pending", "Processing", "Shipped", "Delivered", "Cancelled"].map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          ))
        )}
      </section>
    </main>
  );
}

/* ================= ROUTES ================= */

function ProductRoute() {
  const { id } = useParams();
  return <ProductDetail id={id} />;
}

function NotFound() {
  return (
    <main className="wrap section empty">
      <h2>Page not found</h2>
      <Link to="/">Go home</Link>
    </main>
  );
}

export default function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/product/:id" element={<ProductRoute />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <footer>
        <div className="wrap footer-inner">
          <Link to="/" className="brand">
            ShopEase<span className="dot">.</span>
          </Link>
          <p>Shopping made simple. © {new Date().getFullYear()} ShopEase.</p>
          <span>Built with MERN Stack</span>
        </div>
      </footer>
    </>
  );
}
