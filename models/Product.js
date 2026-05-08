const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: String,
    description: String,
    price: Number,
    images: [String],
    hoverImage: String,
    video: String,
    category: String,
    stock: { type: Number, default: 5 },
    likes: { type: Number, default: 0 },
    dislikes: { type: Number, default: 0 },
    likedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    salesCount: { type: Number, default: 0 }
});

module.exports = mongoose.model('Product', productSchema);