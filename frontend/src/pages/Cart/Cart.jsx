import { useEffect, useState, useCallback } from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { getCart, updateCartItem } from '../../services/cartService';
import { placeOrder } from '../../services/orderService';
import { getImageUrl } from '../../utils/api';
import { useCart } from '../../context/CartContext';
import '../../styles/style.css';

const Cart = () => {
	const [frm, setFrm] = useState({
		txtname: '',
		txtmobile: '',
		txtaddress: '',
		txtpmode: 'COD',
		txttxnId: '', // Added for verification
	});
	const [screenshot, setScreenshot] = useState(null); // Optional: for image verification
	const [cdata, setCdata] = useState([]);
	const [pricing, setPricing] = useState({ subtotal: 0, discount: 0, total: 0 });
	const [loading, setLoading] = useState(false);
	const { refreshCartCount } = useCart();

	const loadCart = useCallback(async () => {
		setLoading(true);
		try {
			const data = await getCart();
			let subtotal = 0;
			let total = 0;

			data.forEach((item) => {
				subtotal += parseInt(item.price || 0) * parseInt(item.qty || 0);
				total += parseInt(item.offer || 0) * parseInt(item.qty || 0);
			});

			setPricing({
				subtotal,
				discount: subtotal - total,
				total,
			});
			setCdata(data);
			refreshCartCount();
		} catch (err) {
			console.error("Failed to fetch cart:", err);
		} finally {
			setLoading(false);
		}
	}, [refreshCartCount]);

	useEffect(() => {
		loadCart();
	}, [loadCart]);

	const handleInputChange = (e) => {
		const { id, value } = e.target;
		setFrm((prev) => ({ ...prev, [id]: value }));
	};

	const handleFileChange = (e) => {
		setScreenshot(e.target.files[0]);
	};

	const saveOrder = async () => {
		if (!frm.txtname.trim()) return alert('Please enter your name');
		if (!frm.txtmobile.trim()) return alert('Please enter your mobile number');
		if (!frm.txtaddress.trim()) return alert('Please enter your shipping address');
		if (pricing.total === 0) return alert('Your cart is empty');

		// Payment verification check
		if (frm.txtpmode === 'Online') {
			if (!frm.txttxnId.trim()) {
				return alert('Please enter the 12-digit UPI Transaction ID for verification.');
			}
			if (frm.txttxnId.trim().length < 12) {
				return alert('Invalid Transaction ID. It must be at least 12 digits long.');
			}
		}

		try {
			// Sending transaction details to your placeOrder service
			const data = await placeOrder({
				name: frm.txtname,
				mobile: frm.txtmobile,
				address: frm.txtaddress,
				paymentmode: frm.txtpmode,
				amount: pricing.total,
				transactionId: frm.txtpmode === 'Online' ? frm.txttxnId : 'N/A',
				// Note: If you want to send the raw screenshot image file, you would scale
				// this payload up to a FormData object instead of standard JSON.
			});

			alert(data.msg || "Order Placed! Payment status is pending verification.");
			setFrm({ txtname: '', txtmobile: '', txtaddress: '', txtpmode: 'COD', txttxnId: '' });
			setScreenshot(null);
			loadCart();
		} catch (err) {
			alert("Failed to place order. Try again.");
		}
	};

	const updateQuantity = async (cid, opr, currentQty) => {
		await updateCartItem(cid, opr, currentQty);
		loadCart();
	};

	const upiString = `upi://pay?pa=yourupiid@bank&pn=YourStoreName&am=${pricing.total}&cu=INR`;
	const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(upiString)}`;

	return (
		<div className="d-flex flex-column min-vh-100 bg-dark text-light">
			<Navbar />

			<div className="container flex-grow-1 my-5">
				<h2 className="mb-4 flow-text">Shopping Cart</h2>

				{loading && cdata.length === 0 ? (
					<div className="text-center my-5"><div className="spinner-border text-info"></div></div>
				) : cdata.length === 0 ? (
					<div className="text-center my-5 p-5 card bg-secondary">
						<h3>Your cart feels lonely.</h3>
						<p className="text-muted">Add some items to get started!</p>
					</div>
				) : (
					<div className="row g-4">
						{/* Left Column: Cart Items + Verification Setup */}
						<div className="col-lg-7">
							<div className="mb-4">
								{cdata.map((item) => (
									<div className="card mb-3 p-3 bg-secondary border-0" key={item._id}>
										<div className="row align-items-center g-3">
											<div className="col-auto">
												<img
													src={getImageUrl(item.pic)}
													className="img-fluid rounded"
													style={{ width: '80px', height: '80px', objectFit: 'cover' }}
													alt={item.pname}
												/>
											</div>
											<div className="col">
												<h5 className="mb-1 text-truncate" style={{ maxWidth: '250px' }}>{item.pname}</h5>
												<div className="d-flex align-items-center gap-2">
													<span className="text-info fw-bold">₹{item.offer}</span>
													<small className="text-decoration-line-through text-muted">₹{item.price}</small>
												</div>
											</div>
											<div className="col-auto">
												<div className="input-group input-group-sm border rounded bg-dark" style={{ width: '110px' }}>
													<button
														className="btn btn-link text-light text-decoration-none shadow-none px-2"
														onClick={() => updateQuantity(item._id, 'minus', item.qty)}
													>-</button>
													<span className="form-control bg-transparent text-light text-center border-0 px-1">{item.qty}</span>
													<button
														className="btn btn-link text-light text-decoration-none shadow-none px-2"
														onClick={() => updateQuantity(item._id, 'plus', item.qty)}
													>+</button>
												</div>
											</div>
										</div>
									</div>
								))}
							</div>

							{/* Dynamic QR Code Panel + Verification Fields */}
							{frm.txtpmode === 'Online' && (
								<div className="card p-4 bg-secondary border-0 border-start border-info border-3 mb-4">
									<div className="row g-4 mb-3">
										<div className="col-sm-auto text-center">
											<div className="bg-white p-2 d-inline-block rounded shadow">
												<img
													src={qrCodeUrl}
													alt="Payment QR Code"
													style={{ width: '140px', height: '140px' }}
												/>
											</div>
										</div>
										<div className="col-sm">
											<h5 className="text-info fw-bold mb-2">Step 1: Scan & Transfer</h5>
											<p className="fs-3 fw-bold mb-2">Amount: ₹{pricing.total}</p>
											<p className="text-muted small">
												Scan using your favored UPI application (PhonePe, GPay, Paytm) to complete payment seamlessly.
											</p>
										</div>
									</div>

									{/* Verification Section */}
									<div className="bg-dark p-3 rounded border border-secondary">
										<h6 className="text-warning fw-bold mb-3">Step 2: Proof of Payment</h6>
										<div className="row g-3">
											<div className="col-md-12">
												<label htmlFor="txttxnId" className="form-label small text-light">UPI Transaction ID / UTR (12 Digits)*</label>
												<input
													type="text"
													id="txttxnId"
													value={frm.txttxnId}
													onChange={handleInputChange}
													className="form-control bg-secondary text-light border-0"
													placeholder="Example: 349812094321"
													maxLength={16}
												/>
											</div>
											<div className="col-md-12">
												<label className="form-label small text-light">Upload Screenshot (for future reference)</label>
												<input
													type="file"
													accept="image/*"
													onChange={handleFileChange}
													className="form-control bg-secondary text-light border-0 small"
												/>
											</div>
										</div>
									</div>
								</div>
							)}
						</div>

						{/* Right Column: Checkout Form & Pricing Summary */}
						<div className="col-lg-5">
							<div className="card p-4 bg-secondary border-0 sticky-top" style={{ top: '90px', zIndex: 10 }}>
								<h4 className="mb-4 text-info fw-bold">Order Summary</h4>

								<div className="d-flex justify-content-between mb-2">
									<span className="text-muted">Subtotal</span>
									<span>₹{pricing.subtotal}</span>
								</div>
								<div className="d-flex justify-content-between mb-2 text-success">
									<span>Discount</span>
									<span>- ₹{pricing.discount}</span>
								</div>
								<hr className="my-3 text-muted" />
								<div className="d-flex justify-content-between mb-4 fs-5 fw-bold">
									<span>Total</span>
									<span className="text-info">₹{pricing.total}</span>
								</div>

								<h5 className="mb-3 text-white-50">Shipping Information</h5>
								<div className="mb-3">
									<label htmlFor="txtname" className="form-label small text-muted">Full Name</label>
									<input type="text" id="txtname" value={frm.txtname} onChange={handleInputChange} className="form-control bg-dark text-light border-0" placeholder="John Doe" />
								</div>
								<div className="mb-3">
									<label htmlFor="txtmobile" className="form-label small text-muted">Mobile Number</label>
									<input type="text" id="txtmobile" value={frm.txtmobile} onChange={handleInputChange} className="form-control bg-dark text-light border-0" placeholder="9876543210" />
								</div>
								<div className="mb-3">
									<label htmlFor="txtaddress" className="form-label small text-muted">Shipping Address</label>
									<textarea id="txtaddress" value={frm.txtaddress} onChange={handleInputChange} className="form-control bg-dark text-light border-0" rows="2" placeholder="Street, City, pincode"></textarea>
								</div>
								<div className="mb-4">
									<label htmlFor="txtpmode" className="form-label small text-muted">Payment Mode</label>
									<select id="txtpmode" value={frm.txtpmode} onChange={handleInputChange} className="form-select bg-dark text-light border-0">
										<option value="COD">Cash on Delivery (COD)</option>
										<option value="Online">Online Payment</option>
									</select>
								</div>

								<button className="btn btn-info btn-lg w-100 fw-bold" onClick={saveOrder}>
									Place Order
								</button>
							</div>
						</div>
					</div>
				)}
			</div>

			<Footer />
		</div>
	);
};

export default Cart;
