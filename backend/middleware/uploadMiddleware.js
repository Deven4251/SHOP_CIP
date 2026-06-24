const multer = require('multer');
const path = require('path');

const imageFilter = (req, file, cb) => {
	const ext = file.mimetype.split('/')[1];
	if (ext === 'jpg' || ext === 'jpeg' || ext === 'png') {
		cb(null, true);
	} else {
		cb('Please select image file only', false);
	}
};

const storage = multer.diskStorage({
	destination: (req, file, cb) => {
		cb(null, path.join(__dirname, '../uploads'));
	},
	filename: (req, file, cb) => {
		const ext = file.mimetype.split('/')[1];
		cb(null, `pic_${Date.now()}.${ext}`);
	},
});

const upload = multer({
	storage,
	fileFilter: imageFilter,
});

module.exports = upload;
