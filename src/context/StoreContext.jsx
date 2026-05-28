import React, { createContext, useContext, useState, useCallback } from 'react';
import { PROMO_CODES } from '../data/products';

const StoreContext = createContext();

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [promoCode, setPromoCode] = useState(null);

  const addToast = useCallback((message) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  }, []);

  const addToCart = useCallback((product, selectedSize) => {
    setCart(prev => {
      const key = `${product.id}-${selectedSize}`;
      const existing = prev.find(item => item.key === key);
      if (existing) {
        return prev.map(item => item.key === key ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, selectedSize, qty: 1, key }];
    });
    addToast(`${product.name} added to cart`);
  }, [addToast]);

  const removeFromCart = useCallback((key) => {
    setCart(prev => prev.filter(item => item.key !== key));
  }, []);

  const updateQty = useCallback((key, qty) => {
    if (qty < 1) return;
    setCart(prev => prev.map(item => item.key === key ? { ...item, qty } : item));
  }, []);

  const toggleWishlist = useCallback((product) => {
    setWishlist(prev => {
      const exists = prev.find(w => w.id === product.id);
      if (exists) {
        addToast(`Removed from wishlist`);
        return prev.filter(w => w.id !== product.id);
      }
      addToast(`Added to wishlist`);
      return [...prev, product];
    });
  }, [addToast]);

  const isWishlisted = useCallback((id) => wishlist.some(w => w.id === id), [wishlist]);

  const applyPromo = useCallback((code) => {
    const promo = PROMO_CODES[code.toUpperCase()];
    if (promo) {
      setPromoCode({ code: code.toUpperCase(), ...promo });
      addToast(`Promo applied: ${promo.label}`);
      return true;
    }
    return false;
  }, [addToast]);

  const removePromo = useCallback(() => setPromoCode(null), []);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = promoCode
    ? promoCode.type === 'percent' ? subtotal * promoCode.discount / 100 : promoCode.discount
    : 0;
  const shipping = subtotal > 5000 ? 0 : 150;
  const total = subtotal - discount + shipping;
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const login = useCallback((email, name) => {
    setUser({ email, name: name || email.split('@')[0] });
    addToast(`Welcome back, ${name || email.split('@')[0]}`);
  }, [addToast]);

  const logout = useCallback(() => {
    setUser(null);
    addToast('Signed out successfully');
  }, [addToast]);

  const clearCart = useCallback(() => setCart([]), []);

  return (
    <StoreContext.Provider value={{
      cart, addToCart, removeFromCart, updateQty, cartCount,
      subtotal, discount, shipping, total, promoCode, applyPromo, removePromo,
      user, login, logout,
      wishlist, toggleWishlist, isWishlisted,
      toasts, clearCart
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);
