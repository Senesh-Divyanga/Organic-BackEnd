const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const cors = require('cors');
// const userRoutes = require('./routes/userRoutes');
const { registerUser, loginUser, getUserProfile, updateUser, deleteUser } = require('./controllers/userControllers');
const { addProduct, getProducts, updateProduct, deleteProduct } = require('./controllers/productControllers');
const { createOrder, getOrders, updateOrder, deleteOrder } = require('./controllers/orderControllers');
const { protect } = require('./middleware/authMiddleware');
const productRoutes = require('./routes/productRoutes');
const path = require('path');



dotenv.config();

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

const app = express();


app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


app.get('/', (req, res) => {
    res.send('Hello World!');
});


// user routes

app.post('/api/users/register', registerUser);
app.post('/api/users/login', loginUser);
app.get('/api/users/profile', protect, getUserProfile);
app.put('/api/users/update', protect, updateUser);
app.delete('/api/users/delete', protect, deleteUser);


// product routes

app.use('/api/products', productRoutes);

const uploadFields = productRoutes.uploadFields;

app.post('/api/products', addProduct);
app.get('/api/products', getProducts);
app.put('/api/products/:name', updateProduct);
app.delete('/api/products/:name', deleteProduct);


// order routes

app.post('/api/orders', createOrder);
app.get('/api/orders', getOrders);
app.put('/api/orders/:id', updateOrder);
app.delete('/api/orders/:id', deleteOrder);






app.listen(3000, () => {
    console.log('Server is running on port 3000');
});