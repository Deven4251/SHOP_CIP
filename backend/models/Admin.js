const mongoose = require('mongoose');

const Admin = mongoose.model('loginmodel', new mongoose.Schema({
	Username: { type: String, required: true },
	Password: { type: String, required: true },
}));

module.exports = Admin;
