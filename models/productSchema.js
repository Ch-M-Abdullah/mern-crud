const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    img: {
      type: String,
      required: [true, "Image URL is required"],
      trim: true,
    },
    description: {
      type: String,
      required: false,
      default: "",
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,   // include virtuals
      versionKey: false, // remove __v
      transform: (_, ret) => {
        ret.id = ret._id;  // add id
        delete ret._id;    // remove _id
        return ret;
      },
    }
  }
);

// Creating model
const Product = mongoose.model("Product", productSchema);

module.exports = Product;
