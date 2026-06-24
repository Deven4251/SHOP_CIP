import { useEffect } from 'react';
import { useCart } from '../context/CartContext';

const useCartCount = () => {
	const { cartCount, refreshCartCount } = useCart();

	useEffect(() => {
		refreshCartCount();
	}, [refreshCartCount]);

	return cartCount;
};

export default useCartCount;
