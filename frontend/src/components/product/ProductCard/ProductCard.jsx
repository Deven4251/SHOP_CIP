import { getImageUrl } from '../../../utils/api';
import Button from '../../common/Button';

const ProductCard = ({ product, onAddToCart }) => (
	<div className="col-md-3">
		<div className="card text-center">
			<div className="blink2">
				<img
					className="card-img-top"
					style={{ width: '100%', height: '200px' }}
					src={getImageUrl(product.pic)}
					alt={product.pname}
				/>
				<div className="card-body">
					<h4 className="card-title text-info">{product.pname}</h4>
					<p className="card-text">
						<span className="text-danger">Price:<del>{product.price}</del></span>&nbsp;
						<span className="text-success">Offer:{product.offerprice}</span>
					</p>
					<p>details: {product.description}</p>
					<Button
						className="btn btn-dark"
						onClick={() => onAddToCart(product)}
					>
						Add to Cart
					</Button>
				</div>
			</div>
		</div>
	</div>
);

export default ProductCard;
