import { Link } from 'react-router-dom';

const ProductFilter = ({ categories }) => (
	<div className="blink1">
		<h4 className="h4">Shop Category</h4>
		<ul>
			{categories.map((category) => (
				<li key={category._id} style={{ cursor: 'pointer' }}>
					<Link className="p1" to={`/product/${category._id}`}>
						{category.catname}
					</Link>
				</li>
			))}
		</ul>
	</div>
);

export default ProductFilter;
