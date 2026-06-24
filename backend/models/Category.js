const mongoose = require('mongoose');

const Category = mongoose.model('catmodels', new mongoose.Schema({
	catname: { type: String, required: true },
}));

module.exports = Category;
