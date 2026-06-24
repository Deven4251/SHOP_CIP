import { useEffect, useState } from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { getCart, updateCartItem } from '../../services/cartService';
import { placeOrder } from '../../services/orderService';
import { getImageUrl } from '../../utils/api';
import { useCart } from '../../context/CartContext';
import '../../styles/style.css';

const Cart = () => {
	const [frm, setFrm] = useState({ txtname: '', txtmobile: '', txtaddress: '', txtpmode: '' });
	const [cdata, setCdata] = useState([]);
	const [totprice, setTotprice] = useState(0);
	const [total, setTotal] = useState(0);
	const [discount, setDiscount] = useState(0);
	const { refreshCartCount } = useCart();

	useEffect(() => {
		loadCart();
	}, []);

	const fun1 = (e) => {
		setFrm({ ...frm, [e.target.id]: e.target.value });
	};

	const loadCart = async () => {
		const data = await getCart();
		let totp = 0;
		let oprice = 0;
		for (let i = 0; i < data.length; i++) {
			totp += parseInt(data[i].price) * parseInt(data[i].qty);
			oprice += parseInt(data[i].offer) * parseInt(data[i].qty);
		}
		setTotprice(totp);
		setCdata(data);
		setDiscount(`-${totp - oprice}`);
		setTotal(oprice);
		refreshCartCount();
	};

	const saveOrder = async () => {
		if (frm.txtname.trim() === '') return alert('Please enter name');
		if (frm.txtmobile.trim() === '') return alert('Please enter mobile');
		if (frm.txtaddress.trim() === '') return alert('Please enter address');
		if (total === 0) return alert('Please add item in your cart');

		const data = await placeOrder({
			name: frm.txtname,
			mobile: frm.txtmobile,
			address: frm.txtaddress,
			paymentmode: frm.txtpmode,
			amount: total,
		});
		alert(data.msg);
		loadCart();
	};

	const updateCart = async (cid, opr, qty) => {
		await updateCartItem(cid, opr, qty);
		loadCart();
	};

	return (
		<>
			<Navbar />
			<div className="container-fluid">
				<div className="row mt-3">
					<div className="col-md-7">
						<table className="table table-bordered">
							<thead>
								<tr>
									<th>Name</th>
									<th>Price</th>
									<th>Offer</th>
									<th>pic</th>
									<th>Action</th>
								</tr>
							</thead>
							<tbody>
								{cdata.map((item) => (
									<tr key={item._id}>
										<td>{item.pname}</td>
										<td style={{ color: 'red' }}>₹ <del>{item.price}</del></td>
										<td>₹ {item.offer}</td>
										<td><img src={getImageUrl(item.pic)} style={{ width: '70px', height: '70px' }} alt={item.pname} /></td>
										<td>
											<button className="bg-success text-light" onClick={() => updateCart(item._id, 'plus', item.qty)}>+</button>
											&nbsp;{item.qty}&nbsp;
											<button className="bg-danger text-light" onClick={() => updateCart(item._id, 'minus', item.qty)}>-</button>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
					<div className="col-md-5">
						<div className="row mt-3">
							<table className="table table-stripped">
								<thead>
									<tr><th>Amount:</th><td>₹ {totprice}</td></tr>
									<tr><th>Discount:</th><td>₹ {discount}</td></tr>
									<tr><th>Total:</th><td>₹ {total}</td></tr>
								</thead>
							</table>
							<div className="form-group">
								<label>Name</label>
								<input type="text" id="txtname" onChange={fun1} className="form-control" />
							</div>
							<div className="form-group">
								<label>Mobile</label>
								<input type="text" id="txtmobile" onChange={fun1} className="form-control" />
							</div>
							<div className="form-group">
								<label>Shipping Address</label>
								<textarea id="txtaddress" onChange={fun1} className="form-control"></textarea>
							</div>
							<div className="form-group">
								<label>Payment Mode</label>
								<select className="form-control" onChange={fun1} id="txtpmode">
									<option value="COD">COD</option>
									<option value="Online">Online</option>
								</select>
							</div>
							<div className="form-group p-2">
								<button className="btn btn-info" onClick={saveOrder}>Place Order</button>
							</div>
						</div>
					</div>
				</div>
			</div>
			<Footer />
		</>
	);
};

export default Cart;
