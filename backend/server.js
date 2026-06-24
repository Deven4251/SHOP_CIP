const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT;
const FRONTEND_URL = process.env.FRONTEND_URL;

connectDB();

app.listen(PORT, () => {
	console.log(`Server Started on ${PORT}`);
	console.log(`Frontend URL: ${FRONTEND_URL}`);
});
