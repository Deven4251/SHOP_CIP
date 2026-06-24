const mongoose = require('mongoose');

const connectDB = async () => {
	try {
		await mongoose.connect(process.env.MONGODB_URI);
		console.log('Connection Done');
	} catch (error) {
		console.log('Error in Connection');
	}
};

module.exports = connectDB;
