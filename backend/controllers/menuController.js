const MenuItem = require("../models/MenuItem");

// Create Menu Item
// ==============================
exports.createMenuItem = async (req, res) => {
  try {
    const { name, description, price, image, category, isAvailable } = req.body;

    // Check duplicate menu item
    const existingItem = await MenuItem.findOne({ name });

    if (existingItem) {
      return res.status(400).json({
        success: false,
        message: "Menu item already exists",
      });
    }
    // Create Menu Item
    console.log(req.body);
    const menuItem = await MenuItem.create({
      name,
      description,
      price,
      image,
      category,
      isAvailable,
    });
    console.log(menuItem);

    res.status(201).json({
      success: true,
      message: "Menu Item created successfully",
      menuItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==============================
// Get All Menu Items
// ==============================
exports.getAllMenuItems = async (req, res) => {
  try {
    const menuItems = await MenuItem.find().populate("category");

    res.status(200).json({
      success: true,
      count: menuItems.length,
      menuItems,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==============================
// Get Menu Item By ID
// ==============================
exports.getMenuItemById = async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id).populate(
      "category",
    );

    if (!menuItem) {
      return res.status(404).json({
        success: false,
        message: "Menu Item not found",
      });
    }

    res.status(200).json({
      success: true,
      menuItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==============================
// Update Menu Item
// ==============================
exports.updateMenuItem = async (req, res) => {
  try {
    const menuItem = await MenuItem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!menuItem) {
      return res.status(404).json({
        success: false,
        message: "Menu Item not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Menu Item updated successfully",
      menuItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==============================
// Delete Menu Item
// ==============================
exports.deleteMenuItem = async (req, res) => {
  try {
    const menuItem = await MenuItem.findByIdAndDelete(req.params.id);

    if (!menuItem) {
      return res.status(404).json({
        success: false,
        message: "Menu Item not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Menu Item deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
