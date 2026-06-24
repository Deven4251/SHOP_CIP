import { createContext, useContext, useState, useCallback } from 'react';
import { getCart } from '../services/cartService';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
	const [cartCount, setCartCount] = useState(0);

	const refreshCartCount = useCallback(async () => {
		try {
			const data = await getCart();
			setCartCount(Array.isArray(data) ? data.length : 0);
		} catch {
			setCartCount(0);
		}
	}, []);

	return (
		<CartContext.Provider value={{ cartCount, setCartCount, refreshCartCount }}>
			{children}
		</CartContext.Provider>
	);
};

export const useCart = () => useContext(CartContext);
