const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        require: true
    },
    seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Seller",
        require: true
    },
    products: [
        {
            seller: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Seller',
                required: true
            },
            name: {
                type: String,
                require: true
            },
            quantity: {
                type: Number,
                require: true
            },
            price: {
                type: Number,
                require: true
            },
            imageUrl: {
                type: String,
                require: true
            },
            size: {
                type: String,
                require: true
            },
            color: {
                type: String,
                require: true
            },
            weight: {
                type: Number,
                require: true
            },
            description:{
                type: String,
                require: false
            },
        }
    ],
    totalPrice: {
        type: Number,
        require: true
    },
    shippingAddress: {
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
        }
    },
    paymentMethod: {
        type: String,
        require: true
    },
    confirmationSeller: {
        type: Boolean,
        require: false,
        default: false
    },
    canceledUser: {
        type: Boolean,
        require: false, 
        default: false,
    },
    createdAt: {
        type: Date,
        default: Date.now
    },

});

const Order = mongoose.model("Order", orderSchema);

module.exports = Order
