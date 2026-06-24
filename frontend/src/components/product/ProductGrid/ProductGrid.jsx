import ProductCard from '../ProductCard';

const ProductGrid = ({ products, onAddToCart }) => (
	<div className="row mt-3">
		{products.map((product) => (
			<ProductCard key={product._id} product={product} onAddToCart={onAddToCart} />
		))}
	</div>
);

export default ProductGrid;
