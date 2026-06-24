require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const path = require('path');
const errorHandler = require('./middleware/errorHandler');
const upload = require('./middleware/uploadMiddleware');

const authController = require('./controllers/authController');
const categoryRoutes = require('./routes/categoryRoutes');
const productController = require('./controllers/productController');
const cartRoutes = require('./routes/cartRoutes');
const orderController = require('./controllers/orderController');

const app = express();

app.use(express.static(path.join(__dirname, 'uploads')));
app.use(express.static(path.join(__dirname, 'uploades')));
app.use(
	cors({
		origin: "http://localhost:3000",
		credentials: true,
		methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
		allowedHeaders: ["Content-Type"],
	})
  );
app.use(express.json());
app.use(cookieParser());

app.post('/login', authController.login);
app.get('/profile', authController.getProfile);
app.post('/signup', authController.signup);
app.post('/signuplog', authController.userLogin);

app.use('/category', categoryRoutes);

app.post('/adminproduct', upload.single('pro_pic'), productController.createProduct);
app.get('/adminproduct', productController.getProducts);
app.post('/productbycat', productController.getProductsByCategory);

app.use('/cart', cartRoutes);

app.get('/proorder', orderController.getOrders);
app.get('/orderdetails/:id', orderController.getOrderDetails);
app.post('/proorder', orderController.placeOrder);

app.use(errorHandler);

module.exports = app;
