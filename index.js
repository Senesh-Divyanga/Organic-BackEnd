const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const cors = require('cors');
// const userRoutes = require('./routes/userRoutes');
const { registerUser, loginUser, getUserProfile, updateUser, deleteUser } = require('./controllers/userControllers');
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
// app.use('/api/users', userRoutes);

app.post('/api/users/register', registerUser);
app.post('/api/users/login', loginUser);
app.get('/api/users/profile', protect, getUserProfile);
app.put('/api/users/update', protect, updateUser);
app.delete('/api/users/delete', protect, deleteUser);


// product routes
app.use('/api/products', productRoutes);




app.listen(3000, () => {
    console.log('Server is running on port 3000');
});