const Order = require('../models/Order');
const OrderDetails = require('../models/OrderDetails');
const Cart = require('../models/Cart');

exports.getOrders = async (req, res) => {
	try {
		const rec = await Order.find();
		res.json(rec);
	} catch (e) {
		res.json({ msg: 'Technical Error' });
	}
};

exports.getOrderDetails = async (req, res) => {
	try {
		const rec = await OrderDetails.find({ orderno: req.params.id });
		res.json(rec);
	} catch (e) {
		res.json({ msg: 'Technical Error' });
	}
};

exports.placeOrder = async (req, res) => {
	try {
		const email = req.cookies.usercookie;
		const { mobile, name, address, amount } = req.body;
		const dt = new Date();
		const orderdate = `${dt.getDate()}/${dt.getMonth()}/${dt.getYear()}`;
		const status = 'Pending';
		const orderno = `ES-${dt.getDate()}${dt.getMonth()}${dt.getYear()}${dt.getMinutes()}${dt.getSeconds()}${dt.getMilliseconds()}`;
		const paymentmode = 'COD';

		const rec = new Order({
			name,
			email,
			mobile,
			address,
			orderstatus: status,
			orderdate,
			orderno,
			amount,
			paymentmode,
		});

		const data = await rec.save();
		if (data) {
			const cartItems = await Cart.find({ email: req.cookies.usercookie });
			for (let i = 0; i < cartItems.length; i++) {
				const rec2 = new OrderDetails({
					orderno,
					pname: cartItems[i].pname,
					price: cartItems[i].offer,
					pic: cartItems[i].pic,
					qty: cartItems[i].qty,
				});
				await rec2.save();
			}
			await Cart.deleteMany({ email: req.cookies.usercookie });
			res.json({ msg: 'Order Placed' });
		} else {
			res.json({ msg: 'Order cannot be placed' });
		}
	} catch (e) {
		res.json({ msg: 'Technical Error' });
	}
};
