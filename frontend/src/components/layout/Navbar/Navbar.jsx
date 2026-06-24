import { Link } from 'react-router-dom';
import { useCart } from '../../../context/CartContext';
import '../../../styles/style.css';

const Navbar = () => {
	const { cartCount } = useCart();

	return (
		<header className="header">
			<div className="container">
				<div className="header-content">
					<div className="logo">
						<Link to="/">
							<h1>ShopCip</h1>
						</Link>
					</div>
					<div className="search-bar">
						<input type="text" placeholder="Search for products..." />
						<button><i className="fa fa-search"></i></button>
					</div>
					<nav className="main-nav">
						<ul>
							<li><Link to="/"><i className="fa fa-home"></i> Home</Link></li>
							<li><Link to="/product"><i className="fa fa-shopping-bag"></i> Products</Link></li>
							<li><Link to="/about"><i className="fa fa-info-circle"></i> About</Link></li>
							<li><Link to="/contact"><i className="fa fa-envelope"></i> Contact</Link></li>
						</ul>
					</nav>
					<div className="user-actions">
						<Link to="/cart" className="cart-icon">
							<i className="fa fa-shopping-cart"></i>
							<span className="cart-count">{cartCount}</span>
						</Link>
					</div>
				</div>
			</div>
		</header>
	);
};

export default Navbar;
