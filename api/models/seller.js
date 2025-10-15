const mongoose = require('mongoose')

const sellerSchema = new mongoose.Schema({
    name: {
        type: String,
        require: true,
    },
    email: {
        type: String,
        require: true,
        unique: true
    },
    password: {
        type: String,
        require: true
    },
    verified: {
        type: Boolean,
        require: true
    },
    imageUrl: {
        type: String,
        required: false
    },
    verificationToken: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Seller = mongoose.model("Seller", sellerSchema);

module.exports = Seller