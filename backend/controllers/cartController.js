const Cart = require('../models/Cart');

exports.addToCart = async (req, res) => {
	try {
		const { email, pname, price, offer, pic, pid } = req.body;
		const rec = new Cart({
			email,
			pname,
			price,
			offer,
			pic,
			qty: '1',
			pid,
		});
		const data = await rec.save();
		if (data) {
			res.json({ msg: 'Saved' });
		} else {
			res.json({ msg: 'Error' });
		}
	} catch (e) {
		res.json({ msg: 'Technical Error' });
	}
};

exports.getCart = async (req, res) => {
	try {
		const rec = await Cart.find({ email: req.cookies.usercookie });
		res.json(rec);
	} catch (e) {
		res.json({ msg: 'Technical Error' });
	}
};

exports.updateCart = async (req, res) => {
	try {
		let fqty = parseInt(req.body.qty);
		if (req.body.opr === 'plus') {
			fqty++;
		} else {
			fqty--;
		}

		let rec = '';
		if (fqty <= 0) {
			rec = await Cart.findOneAndDelete({ _id: req.body.cid });
		} else {
			rec = await Cart.findOneAndUpdate({ _id: req.body.cid }, { qty: fqty });
		}

		if (rec) {
			res.json({ msg: 'Saved' });
		} else {
			res.json({ msg: 'Technical Error' });
		}
	} catch (e) {
		res.json({ msg: 'Technical Error' });
	}
};
