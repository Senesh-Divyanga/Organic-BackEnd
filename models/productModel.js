const mongoose = require('mongoose');



const productShema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    stock: {
        type: Number,
        required: true,
    },
    mainImage: {
        type: String,
        required: true,
    },
    sideImages: {
        type: [String],
        required: true,
    }
})


module.exports = mongoose.model('Product', productShema);