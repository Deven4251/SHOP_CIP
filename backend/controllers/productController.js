const Product = require('../models/Product');

exports.createProduct = async (req, res) => {
	try {
		const { catid, pname, price, offerprice, description } = req.body;
		const pic = req.file.filename;
		const rec = new Product({
			catid,
			pname,
			price,
			offerprice,
			pic,
			description: description,
		});
		const data = await rec.save();
		if (data) {
			res.json({ msg: 'New Product Saved' });
		} else {
			res.json({ msg: 'Something went wrong' });
		}
	} catch (e) {
		res.json({ msg: 'Technical Error' });
	}
};

exports.getProducts = async (req, res) => {
	try {
		const rec = await Product.find();
		res.json(rec);
	} catch (e) {
		res.json({ msg: 'Technical Error' });
	}
};

exports.getProductsByCategory = async (req, res) => {
	try {
		const rec = await Product.find({ catid: req.body.catid });
		res.json(rec);
	} catch (e) {
		res.json({ msg: 'Technical Error' });
	}
};
