const Product = require("../models/productSchema");

const getProducts = async (req, res) => {
  try {
    const products = await Product.find({ owner: req.user }).sort({
      createdAt: -1,
    });
    res.status(200).json(products);
  } catch (error) {
    res
      .status(500)
      .json({
        message: "Server error while fetching products",
        error: error.message,
      });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.findOne({ _id: req.params.id, owner: req.user });
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(product);
  } catch (error) {
    res
      .status(400)
      .json({ message: "Invalid ID format", error: error.message });
  }
};

const createProduct = async (req, res) => {
  try {
    const { name, img, description } = req.body;
    const owner = req.user;

    if (!name || !img) {
      return res
        .status(400)
        .json({ message: "Please provide both name and image URL" });
    }

    const product = await Product.create({
      name,
      img,
      description,
      owner,
    });

    res.status(201).json(product);
  } catch (error) {
    res
      .status(400)
      .json({ message: "Product creation failed", error: error.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate(
      { _id: req.params.id, owner: req.user },
      req.body,
      { new: true, runValidators: true } // Return the updated doc and check schema rules
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(400).json({ message: "Update failed", error: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({
      _id: req.params.id,
      owner: req.user,
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res
      .status(200)
      .json({ message: "Product removed successfully", id: req.params.id });
  } catch (error) {
    res.status(400).json({ message: "Deletion failed", error: error.message });
    console.log("Deletion Failed: ", error)
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
