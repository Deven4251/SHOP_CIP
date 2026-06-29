import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import ProductFilter from '../../components/product/ProductFilter';
import ProductGrid from '../../components/product/ProductGrid';
import { getCategories, getProductsByCategory } from '../../services/productService';
import { addToCart } from '../../services/cartService';
import { useAuth } from '../../context/AuthContext';
import '../../styles/style.css';

const Products = () => {
	const [catdata, setCatdata] = useState([]);
	const [pdata, setPdata] = useState([]);
	const { userEmail } = useAuth();
	const jump = useNavigate();
	const { id } = useParams();

	// Effect 1: Always load categories first on mount
	useEffect(() => {
		loadCategories();
	}, []);

	// Effect 2: Fetch products whenever the URL ID changes
	useEffect(() => {
		if (id) {
			getProducts(id);
		}
	}, [id]);

	// Effect 3: Smart Default fallback
	// If categories have loaded, but there's no active ID in the URL, grab the first category
	useEffect(() => {
		if (!id && catdata.length > 0) {
			const defaultCatId = catdata[0]._id;
			// Navigate to update the URL path to the first category automatically
			jump(`/products/${defaultCatId}`, { replace: true });
		}
	}, [id, catdata, jump]);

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
	};

	return (
		<>
			<Navbar />
			<div className="container-fluid">
				<div className="row mt-3">
					<div className="col-md-3">
						<ProductFilter categories={catdata} activeCategoryId={id} />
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
