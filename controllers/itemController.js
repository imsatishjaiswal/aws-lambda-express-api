const Item = require("../models/Item");
const connectToDatabase = require("../db");

// @desc    Create an Item
// @route   POST /items
exports.createItem = async (req, res) => {
  try {
    await connectToDatabase();
    const item = await Item.create(req.body);
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Get all Items
// @route   GET /items
exports.getItems = async (req, res) => {
  try {
    await connectToDatabase();
    const items = await Item.find();
    res.status(200).json({ success: true, count: items.length, data: items });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Get single Item
// @route   GET /items/:id
exports.getItem = async (req, res) => {
  try {
    await connectToDatabase();
    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }
    res.status(200).json({ success: true, data: item });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Update Item
// @route   PUT /items/:id
exports.updateItem = async (req, res) => {
  try {
    await connectToDatabase();
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }
    res.status(200).json({ success: true, data: item });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Delete Item
// @route   DELETE /items/:id
exports.deleteItem = async (req, res) => {
  try {
    await connectToDatabase();
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};
