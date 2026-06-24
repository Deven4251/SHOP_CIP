const Category = require('../models/Category');

exports.createCategory = async (req, res) => {
	try {
		const catname = req.body.catname.trim();
		if (catname === '') {
			return res.json({ msg: 'Please enter category name' });
		}
		const rec = new Category({ catname });
		const rec1 = await rec.save();
		if (rec1) {
			res.json({ msg: 'New Category Added' });
		} else {
			res.json({ msg: 'Technical Error' });
		}
	} catch (e) {
		res.json({ msg: 'Technical Error' });
	}
};

exports.getCategories = async (req, res) => {
	try {
		const data = await Category.find();
		res.json(data);
	} catch (e) {
		res.json({ msg: 'Technical Error' });
	}
};

exports.getCategoryById = async (req, res) => {
	try {
		const data = await Category.findOne({ _id: req.params.id });
		res.json(data);
	} catch (e) {
		res.json({ msg: 'Technical Error' });
	}
};

exports.updateCategory = async (req, res) => {
	try {
		const cid = req.body.cid;
		const catname = req.body.catname.trim();
		if (catname === '') {
			return res.json({ msg: 'Please enter category name' });
		}
		const data = await Category.findOneAndUpdate({ _id: cid }, { catname });
		if (data) {
			res.json({ msg: 'Record Updated' });
		} else {
			res.json({ msg: 'Technical Error' });
		}
	} catch (e) {
		res.json({ msg: 'Technical Error' });
	}
};

exports.deleteCategory = async (req, res) => {
	try {
		const rec = await Category.findOneAndDelete({ _id: req.body.cid });
		if (rec) {
			res.json({ msg: 'Record Deleted' });
		} else {
			res.json({ msg: 'Technical Error' });
		}
	} catch (e) {
		res.json({ msg: 'Technical Error' });
	}
};
