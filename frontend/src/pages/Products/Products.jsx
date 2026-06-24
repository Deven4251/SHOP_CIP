import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import ProductFilter from '../../components/product/ProductFilter';
import ProductGrid from '../../components/product/ProductGrid';
import { getCategories, getProductsByCategory } from '../../services/productService';
import { addToCart } from '../../services/cartService';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import '../../styles/style.css';

const Products = () => {
	const [catdata, setCatdata] = useState([]);
	const [pdata, setPdata] = useState([]);
	const { userEmail } = useAuth();
	const { refreshCartCount } = useCart();
	const jump = useNavigate();
	const { id } = useParams();

	useEffect(() => {
		if (id) getProducts(id);
	}, [id]);

	useEffect(() => {
		loadCategories();
	}, []);

	const loadCategories = async () => {
		const data = await getCategories();
		setCatdata(data);
	};

	const getProducts = async (catId) => {
		const data = await getProductsByCategory(catId);
		setPdata(data);
	};

	const handleAddToCart = async (product) => {
		if (!userEmail) {
			jump('/ulogin');
			return;
		}
		const data = await addToCart({
			email: userEmail,
			pname: product.pname,
			price: product.price,
			offer: product.offerprice,
			pic: product.pic,
			pid: product._id,
		});
		alert(data.msg);
		refreshCartCount();
	};

	return (
		<>
			<Navbar />
			<div className="container-fluid">
				<div className="row mt-3">
					<div className="col-md-3">
						<ProductFilter categories={catdata} />
					</div>
					<div className="col-md-9">
						<ProductGrid products={pdata} onAddToCart={handleAddToCart} />
					</div>
				</div>
			</div>
			<Footer />
		</>
	);
};

export default Products;
