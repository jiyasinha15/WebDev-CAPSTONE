import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "./api";

export const ShopContext = createContext();
export const useShop = () => useContext(ShopContext);

export function ShopProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("shopease_user")) } catch { return null }
  });
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("shopease_cart")) || [] } catch { return [] }
  });
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => { localStorage.setItem("shopease_cart", JSON.stringify(cart)); }, [cart]);
  const saveSession = data => {
    localStorage.setItem("shopease_token", data.token);
    localStorage.setItem("shopease_user", JSON.stringify(data.user));
    setUser(data.user);
  };
  const logout = () => {
    localStorage.removeItem("shopease_token"); localStorage.removeItem("shopease_user"); setUser(null);
  };
  const fetchProducts = async (params = {}) => {
    setLoading(true);
    try { const { data } = await api.get("/products", { params }); setProducts(data.products); }
    finally { setLoading(false); }
  };
  const addToCart = product => setCart(old => {
    const found = old.find(x => x._id === product._id);
    if (found) return old.map(x => x._id === product._id ? { ...x, quantity: Math.min(x.quantity + 1, product.stock) } : x);
    return [...old, { ...product, quantity: 1 }];
  });
  const changeQty = (id, quantity) => setCart(old => old.map(x => x._id === id ? { ...x, quantity: Math.max(1, Math.min(Number(quantity), x.stock)) } : x));
  const removeFromCart = id => setCart(old => old.filter(x => x._id !== id));
  const cartTotal = useMemo(() => cart.reduce((sum, x) => sum + x.price * x.quantity, 0), [cart]);
  return <ShopContext.Provider value={{ user, saveSession, logout, cart, addToCart, changeQty, removeFromCart, cartTotal, products, fetchProducts, loading, setCart }}>{children}</ShopContext.Provider>;
}