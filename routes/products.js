const router = require('express').Router();
const Product = require('../models/Product');

router.get('/', async (req, res) => {
    try {
        const products = await Product.find().sort({ salesCount: -1 });
        res.status(200).json(products);
    } catch (err) { res.status(500).json(err); }
});

router.post('/:id/like', async (req, res) => {
    try {
        const { userId } = req.body;
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json("Product not found");
        
        if (product.likedBy && product.likedBy.includes(userId)) {
            product.likes = Math.max(0, product.likes - 1);
            product.likedBy = product.likedBy.filter(id => id.toString() !== userId);
        } else {
            product.likes += 1;
            if (!product.likedBy) product.likedBy = [];
            product.likedBy.push(userId);
            if (product.dislikes > 0) product.dislikes = Math.max(0, product.dislikes - 1);
        }
        
        await product.save();
        res.status(200).json({ likes: product.likes, liked: product.likedBy.includes(userId) });
    } catch (err) { res.status(500).json(err); }
});

router.post('/:id/dislike', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json("Product not found");
        
        if (product.dislikes === undefined) product.dislikes = 0;
        product.dislikes += 1;
        if (product.likedBy && product.likedBy.includes(req.body.userId)) {
            product.likes = Math.max(0, product.likes - 1);
            product.likedBy = product.likedBy.filter(id => id.toString() !== req.body.userId);
        }
        
        await product.save();
        res.status(200).json({ dislikes: product.dislikes });
    } catch (err) { res.status(500).json(err); }
});

module.exports = router;