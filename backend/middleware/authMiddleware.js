const requireAdmin = (req, res, next) => {
	if (!req.cookies.cookiesdata) {
		return res.status(401).json({ msg: 'Unauthorized' });
	}
	next();
};

const requireUser = (req, res, next) => {
	if (!req.cookies.usercookie) {
		return res.status(401).json({ msg: 'Unauthorized' });
	}
	next();
};

module.exports = { requireAdmin, requireUser };
