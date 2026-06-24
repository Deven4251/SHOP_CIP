import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Products from '../pages/Products';
import About from '../pages/About';
import Contact from '../pages/Contact';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Cart from '../pages/Cart';
import { AdminLogin, AdminDashboard, AdminCategory, AdminProduct } from '../pages/Admin';

const AppRoutes = () => (
	<Routes>
		<Route path="/" element={<Home />} />
		<Route path="/about" element={<About />} />
		<Route path="/contact" element={<Contact />} />
		<Route path="/product" element={<Products />} />
		<Route path="/product/:id" element={<Products />} />
		<Route path="/ulogin" element={<Login />} />
		<Route path="/usignup" element={<Register />} />
		<Route path="/cart" element={<Cart />} />
		<Route path="/admin" element={<AdminLogin />} />
		<Route path="/dashboard" element={<AdminDashboard />} />
		<Route path="/category" element={<AdminCategory />} />
		<Route path="/adminproduct" element={<AdminProduct />} />
	</Routes>
);

export default AppRoutes;
