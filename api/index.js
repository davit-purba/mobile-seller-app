const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const crypto = require("crypto");
const nodemailer = require("nodemailer");

const app = express();
const port = 8002;
const cors = require("cors");
app.use(cors());

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

const jwt = require("jsonwebtoken");
app.listen(port, () => {
  console.log("Server is running on port 8002");
});

// const createDefaultCategories = async () => {
//   try {
//     await Category.create({ name: 'Kuliner', imageUrl: 'https://kedan.pemkomedan.go.id/kategori/1694660441_1b9ebbf842a3538f3460.jpg' });

//     await Category.create({ name: 'Fashion', imageUrl: 'https://kedan.pemkomedan.go.id/kategori/1694660424_ff7a05524097a3df688a.jpg' });

//     await Category.create({ name: 'Bahan Pokok', imageUrl: 'https://kedan.pemkomedan.go.id/kategori/1694660386_299d0e1772d32a51afc2.jpg' });

//     await Category.create({ name: 'Kerajinan', imageUrl: 'https://kedan.pemkomedan.go.id/kategori/1694660416_31c3c777b46c6b1aad13.jpg' });

//     console.log("Kategori berhasil dibuat.");
//   } catch (err) {
//     console.error("Gagal membuat kategori:", err);
//   }
// };

mongoose
  .connect("mongodb+srv://developerbackend6:hOcd6qMfzp7EdxTG@cluster0.2v64tid.mongodb.net/")
  .then(() => {
    console.log("Connected to database");
  })
  .catch((err) => {
    console.log("Error connecting to the database", err);
  });


const User = require("./models/user");
const Order = require("./models/order");
const Seller = require("./models/seller");
const Product = require("./models/product");
const Category = require("./models/category");


const addHeaderToDatabaseRequest = (req, res, next) => {
  req.headers['Authorization'] = `Bearer <token>`;
  next();
};

const reloadDataMiddleware = async (req, res, next) => {
  await next();
  await reloadData();
};

async function reloadData() {
  try {
      const updatedUsers = await User.find();
      const allUserCarts = await User.find({}, 'cart');
      const allUserAddress = await User.find({}, 'addresses');
      const allUserOrders = await User.find({}, 'orders');
      const updatedOrders = await Order.find();
      const updatedSellers = await Seller.find();
      const updatedProducts = await Product.find();
      const updatedCategories = await Category.find();

      console.log("Data reloaded");
  } catch (error) {
      console.error("Error reloading data:", error);
  }
};

app.use(addHeaderToDatabaseRequest)

app.post("*", reloadDataMiddleware)

app.put("*", reloadDataMiddleware)

app.delete("*", reloadDataMiddleware)


const sendVerificationEmail = async (email, verificationToken) => {
  // Create a Nodemailer transporter
  const transporter = nodemailer.createTransport({
    // Configure the email service or SMTP details here
    service: "gmail",
    auth: {
      user: "developerbackend6@gmail.com",
      pass: "syxcdhgdhjd",
    },
  });

  const mailOptions = {
    from: "amazon.com",
    to: email,
    subject: "Email Verification",
    text: `Please click the following link to verify your email: http://192.168.43.185:8002/verify/${verificationToken}`,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Verification email sent successfully");
  } catch (error) {
    console.error("Error sending verification email:", error);
  }
};


app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    //Check name, email and password is empty
    if (!email || !password) {
      return res.status(400).json({ message: "Name, email, and password are required" });
    }
    // Check if the email is already registered
    const existingUser = await Seller.findOne({ email });
    
    if (existingUser) {
      console.log("Email already registered:", email); // Debugging statement
      return res.status(400).json({ message: "Email already registered" });
    }

    // Create a new user
    const newUser = new Seller({ name, email, password });

    // Generate and store the verification token
    // newUser.verificationToken = crypto.randomBytes(20).toString("hex");

    // Save the user to the database
    await newUser.save();

    // Debugging statement to verify data
    console.log("New User Registered:", newUser);

    // Send verification email to the user
    // Use your preferred email service or library to send the email
    // sendVerificationEmail(newUser.email, newUser.verificationToken);

    res.status(201).json({
      message:
        "Registration successful. Please check your email for verification.",
    });
  } catch (error) {
    console.log("Error during registration:", error);
    res.status(500).json({ message: "Registration failed" });
  }
});

app.get('/check-email/:email', async (req, res) => {
  try {
    const email = req.params.email;

    const existingUser = await Seller.findOne({ email });

    res.json({ exists: !!existingUser });
  } catch (error) {
    console.error('Error occurred while checking email:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get("/verify/:token", async (req, res) => {
  try {
    const token = req.params.token;

    const user = await Seller.findOne({ verificationToken: token });
    if (!user) {
      return res.status(404).json({ message: "Invalid verification token" });
    }

    user.verified = true;
    user.verificationToken = undefined;

    await user.save();

    res.status(200).json({ message: "Email verified successfully" });
  } catch (error) {
    res.status(500).json({ message: "Email Verificatioion Failed" });
  }
});

const generateSecretKey = () => {
  const secretKey = crypto.randomBytes(32).toString("hex");

  return secretKey;
};

const secretKey = generateSecretKey();

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email, and password are required" });
    }
    const seller = await Seller.findOne({ email });
    if (!seller) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (seller.password !== password) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = jwt.sign({ userId: seller._id }, secretKey);

    res.status(200).json({ token });
  } catch (error) {
    res.status(500).json({ message: "Login Failed" });
  }
});

app.post("/products", async (req, res) => {
  try {
    const { userId, product } = req.body;

    if (!userId || !product) {
      return res.status(400).json({ message: "userId and product are required" });
    }
    console.log("data produk", product)

    const seller = await Seller.findById(userId);
    if (!seller) {
      return res.status(404).json({ message: "User not found" });
    }

    const newProduct = new Product(product)

    await newProduct.save();

    await seller.save();

    res.status(200).json({ message: "product created successfully" });
  } catch (error) {
    console.error("Error adding product:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});


app.put('/products/:userId/:productId', async (req, res) => {
  const { userId, productId } = req.params;
  const productUpdate = req.body;

  try {
    const product = await Product.findOne({ _id: productId, seller: userId });

    if (!product) {
      return res.status(404).json({ message: "Product not found or you are not authorized to update this product." });
    }

    Object.assign(product, productUpdate);

    await product.save();

    res.status(200).json({ message: "Product updated successfully", product });
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({ message: "Internal server error" });
  }
  console.log("produkUpdate", productUpdate)
});


app.delete('/products/:userId/:productId', async (req, res) => {
  const { userId, productId } = req.params;

  try {
    const deleteProduct = await Product.deleteOne({ _id: productId, seller: userId });

    if (!deleteProduct) {
      return res.status(404).json({ message: 'Produk tidak ditemukan.' });
    }
    if (deleteProduct.deletedCount > 0) {
      return res.status(200).json({ message: 'Produk berhasil dihapus.' });
    }
    console.log("dellll", deleteProduct)
  } catch (error) {
    console.error("Error delete product:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});


app.get("/profile/:userId", async (req, res) => {
  try {
    const userId = req.params.userId;

    const seller = await Seller.findById(userId);

    console.log("seller", seller)

    if (!seller) {
      return res.status(404).json({ message: "User not found" });
    }
    console.log("sellerrr", seller)

    res.status(200).json({ seller });
  } catch (error) {
    res.status(500).json({ message: "Error retrieving the user profile" });
  }
});


app.get("/products/:userId", async (req, res) => {
  try {
    const userId = req.params.userId;

    const products = await Product.find({ seller: userId }).populate("seller");

    if (!products || products.length === 0) {
      return res.status(404).json({ message: "No orders found for this user" })
    }
    console.log("produk user", products)

    res.status(200).json({ products });
  } catch (error) {
    res.status(500).json({ message: "Error" });
  }
})

app.get("/categories", async (req, res) => {
  try {
    const categories = await Category.find();

    if (!categories || categories.length === 0) {
      return res.status(404).json({ message: "Kategori Not Found" })
    }
    res.status(200).json({ categories });
  } catch (error) {
    res.status(500).json({ message: "Error" });
  }

})

app.get("/orders/:userId", async (req, res) => {
  try {
    const userId = req.params.userId;

    const orders = await Order.find({ seller: userId }).populate("seller")

    if (!orders || orders.length === 0) {
      return res.status(404)
    }
    res.status(200).json({ orders });
  } catch (error) {
    return res.status(500);
  }
})

app.get("/product/:orderId", async (req, res) => {
  try {
    const orderId = req.params.orderId;

    const dataProduct = await Order.findById(orderId)

    if (!dataProduct || dataProduct.length === 0) {
      return res.status(404)
    }
    res.status(200).json({ dataProduct });
  } catch (error) {
    return res.status(500);
  }
})


app.put('/order/:orderId', async (req, res) => {
  const setConfirmation = req.body;
  const {orderId} = req.params;

  try {
    const order = await Order.findOne({ _id: orderId });

    if (!order) {
      return res.status(404).json({ message: "Gagal konfirmasi pesanan" });
    }

    Object.assign(order, setConfirmation);

    await order.save();

    res.status(200).json({ message: "Pesanan berhasil dikonfirmasi", order });
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({ message: "Internal server error" });
  }
  console.log("KonfimasiBool", setConfirmation)
});