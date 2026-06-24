const Admin = require('../models/Admin');

exports.login = async (req, res) => {
	try {
		const uname = req.body.uname.trim();
		const psw = req.body.psw.trim();
		const data = await Admin.findOne({ Username: uname });

		if (data && psw === data.Password) {
			res.cookie('cookiesdata', uname).json({ msg: 'Valid Users' });
		} else {
			res.json({ msg: 'Invalid Login' });
		}
	} catch (e) {
		res.json({ msg: 'Technical Error' });
	}
};

exports.getProfile = async (req, res) => {
	try {
		const rec = await Admin.find({ username: req.cookies.cookiesdata });
		res.json(rec);
	} catch (e) {
		res.json({ msg: 'Technical Error' });
	}
};

exports.signup = async (req, res) => {
	try {
		const bcrypt = require('bcryptjs');
		const User = require('../models/User');
		const name = req.body.name.trim();
		const email = req.body.email.trim();
		const mobile = req.body.mobile.trim();
		const password = await bcrypt.hash(req.body.password.trim(), 12);
		const rec = new User({ name, email, mobile, password });
		await rec.save();
		res.json({ msg: 'Saved' });
	} catch (e) {
		res.json({ msg: 'Technical Error' });
	}
};

exports.userLogin = async (req, res) => {
	try {
		const bcrypt = require('bcryptjs');
		const User = require('../models/User');
		const email = req.body.email.trim();
		const password = req.body.password.trim();
		const rec = await User.find({ email });

		if (rec.length && (await bcrypt.compare(password, rec[0].password))) {
			res.cookie('usercookie', email).json({ msg: 'Valid User' });
		} else {
			res.json({ msg: 'Invalid User' });
		}
	} catch (e) {
		res.json({ msg: 'Technical Error' });
	}
};
