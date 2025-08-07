const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');

const {
    addProduct,
    getProducts,
    updateProduct,
    deleteProduct
} = require('../controllers/productControllers');

// Multer config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    },
});

const upload = multer({ storage });

const uploadFields = upload.fields([
    { name: 'mainImage', maxCount: 1 },
    { name: 'sideImages', maxCount: 3 }
]);

// Routes
router.post('/', uploadFields, addProduct);
router.get('/', getProducts);
router.put('/:name', uploadFields, updateProduct);
router.delete('/:name', deleteProduct);

module.exports = router;
