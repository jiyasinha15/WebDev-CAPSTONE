
import { createContext, useContext, useEffect, useState } from "react";
import { ShopContext } from "./store";
import api from "./api";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const { user } = useContext(ShopContext);
  const [wishlistProducts, setWishlistProducts] = useState([]);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      setWishlistProducts([]);
      return;
    }

    const fetchWishlist = async () => {
      setWishlistLoading(true);
      try {
        const { data } = await api.get("/wishlist");
        setWishlistProducts(data.products || []);
      } catch (error) {
        console.error("Wishlist error:", error);
      } finally {
        setWishlistLoading(false);
      }
    };

    fetchWishlist();
  }, [user]);

  const toggleWishlist = async (productId) => {
    const alreadySaved = wishlistProducts.some(
      (product) => product._id === productId
    );

    const { data } = alreadySaved
      ? await api.delete(`/wishlist/${productId}`)
      : await api.post(`/wishlist/${productId}`);

    setWishlistProducts(data.products || []);
  };

  return (
    <WishlistContext.Provider
      value={{ wishlistProducts, wishlistLoading, toggleWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
