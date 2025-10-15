const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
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
    addresses: [
        {
            name: {
                type: String,
                require: true
            },
            noTelp: {
                type: String,
                require: true
            },
            city: {
                type: String,
                require: true
            },
            noHouse: {
                type: String,
                require: true
            },
            addressComplete: {
                type: String,
                require: true
            },
        }
    ],
    cart: [
        {
            seller: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Seller',
                required: true
            },
            imageUrl: String,
            name: String,
            price: String,
            size: String,
            color: String,
            weight: String,
            quantity: String,
        }
    ],
    orders: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Order"
        }
    ],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const User = mongoose.model("User", userSchema);

module.exports = User