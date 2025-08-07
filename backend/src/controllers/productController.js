const Product = require('../models/Product.js');

async function getAllProduct(req, res) {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        console.log("Error in getAllProduct controller", error);
        res.status(500).json({message: "internal Server error"});
    }
}

async function createProduct(req, res) {
    const { image, title, description } = req.body;

    try {
        const newProduct = new Product({ image, title, description });
        await newProduct.save();
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(500).json({ message: 'Error creating product', error });
    }
}

module.exports = { getAllProduct, createProduct };