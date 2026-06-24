import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { CookiesProvider } from 'react-cookie';
import { AuthProvider } from './context/AuthContext';
import { CartProvider, useCart } from './context/CartContext';
import AppRoutes from './routes/AppRoutes';
import './styles/index.css';
import './styles/style.css';

const CartInitializer = ({ children }) => {
	const { refreshCartCount } = useCart();

	useEffect(() => {
		refreshCartCount();
	}, [refreshCartCount]);

	return children;
};

const App = () => (
	<CookiesProvider>
		<AuthProvider>
			<CartProvider>
				<BrowserRouter>
					<CartInitializer>
						<AppRoutes />
					</CartInitializer>
				</BrowserRouter>
			</CartProvider>
		</AuthProvider>
	</CookiesProvider>
);

export default App;
