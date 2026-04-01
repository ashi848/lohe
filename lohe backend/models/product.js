const mongoose = require("mongoose")

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  price: {
    type: Number,
    required: true
  },

  description: {
    type: String
  },

  category: {
    type: String
  },

  images: [
    {
      type: String
    }
  ],

  sizes: [String],
  colors: [String],

  createdAt: {
    type: Date,
    default: Date.now
  }
})

module.exports = mongoose.model("Product", productSchema)