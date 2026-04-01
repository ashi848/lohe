const express = require('express')
const router = express.Router()
const Wishlist = require('../models/Wishlist')
const Product = require('../models/Product') // make sure you have this

// GET wishlist for a user
router.get('/', async (req, res) => {
  const { userId } = req.query
  if (!userId) return res.status(400).json({ success: false, message: 'Missing userId' })

  try {
    const items = await Wishlist.find({ user: userId }).populate('product')
    const products = items.map(item => item.product)
    res.json({ success: true, items: products })
  } catch (err) {
    console.error(err)
    res.status(500).json({ success: false, message: 'Server error' })
  }
})

// POST to toggle wishlist (like/unlike)
router.post('/', async (req, res) => {
  const { userId, productId } = req.body
  if (!userId || !productId) return res.status(400).json({ success: false, message: 'Missing userId or productId' })

  try {
    // Check if product is already in wishlist
    const exists = await Wishlist.findOne({ user: userId, product: productId })

    if (exists) {
      // Remove from wishlist (toggle)
      await Wishlist.deleteOne({ _id: exists._id })
    } else {
      // Add to wishlist
      await Wishlist.create({ user: userId, product: productId })
    }

    // Return updated wishlist
    const updatedItems = await Wishlist.find({ user: userId }).populate('product')
    const products = updatedItems.map(item => item.product)

    res.json({ success: true, items: products })
  } catch (err) {
    console.error(err)
    res.status(500).json({ success: false, message: 'Server error' })
  }
})

module.exports = router