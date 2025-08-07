const Product = require('../models/productModel');


const addProduct = async (req, res) => {

    try {

        const { name, description, price, category, stock } = req.body;

        const mainImage = req.files['mainImage']?.[0]?.filename || null;
        const sideImages = req.files['sideImages']?.map(file => file.filename) || [];

        const newProduct = new Product({
            name,
            description,
            price,
            category,
            stock,
            mainImage,
            sideImages
        })

        await newProduct.save();


        res.status(201).json({ message: 'Product added successfully', product: newProduct });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }

}


const getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}


const updateProduct = async (req, res) => {
    try {
        const { price, description } = req.body;
        const nameParam = req.params.name;

        const mainImage = req.files['mainImage']?.[0]?.filename;
        const sideImages = req.files['sideImages']?.map(file => file.filename);

        const updateFields = {
            ...(price && { price }),
            ...(description && { description }),
        };

        if (mainImage) updateFields.mainImage = mainImage;
        if (sideImages?.length) updateFields.sideImages = sideImages;

        const updatedProduct = await Product.findOneAndUpdate(
            { name: nameParam },
            { $set: updateFields },
            { new: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({ message: 'Product not found with title: ' + nameParam });
        }

        res.status(200).json({ message: 'Product updated', product: updatedProduct });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


const deleteProduct = async (req, res) => {
    try {
        const nameParam = req.params.name;
        const deletedProduct = await Product.findOneAndDelete({ name: nameParam });

        if (!deletedProduct) {
            return res.status(404).json({ message: `No product found with name: ${nameParam}` });
        }

        res.status(200).json({ message: 'Product deleted successfully', product: deletedProduct });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    addProduct,
    getProducts,
    updateProduct,
    deleteProduct
};