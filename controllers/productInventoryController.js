const express = require("express");
const router = express.Router();
const ProductInventory = require("../models/productInventoryModel");

// Create a new product
const createProduct = async (req, res) => {
  try {
    const { name, sku, category, price, stock_quantity } = req.body;
    const newProduct = new ProductInventory({
      name,
      sku,
      category,
      price,
      stock_quantity,
    });

    if (!name || !sku || !category || price == null || stock_quantity == null) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (price <= 0 || stock_quantity <= 0) {
      return res
        .status(400)
        .json({ message: "Price and stock quantity must be positive" });
    }
    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getProducts = async (req, res) => {
  try {
    const { page, perPage, category, minPrice, maxPrice } = req.query;
    let filter = {};
    if (category) {
      filter.category = category;
    }
    if (minPrice !== undefined) {
      filter.price = { ...filter.price, $gte: Number(minPrice) };
    }
    if (maxPrice !== undefined) {
      filter.price = { ...filter.price, $lte: Number(maxPrice) };
    }

    const products = await ProductInventory.find(filter)
      .skip((page - 1) * perPage)
      .limit(Number(perPage));

    const totalCount = await ProductInventory.countDocuments(filter);
    const totalPages = Math.ceil(totalCount / perPage);

    res.status(200).json({
      data: products,
      totalPages,
      currentPage: Number(page),
      totalCount,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getLowStockProducts = async (req, res) => {
  try {
    const lowStockProducts = await ProductInventory.find({
      stock_quantity: { $lt: 10 },
    });
    const sortedLowStockProducts = lowStockProducts.sort(
      (a, b) => a.stock_quantity - b.stock_quantity,
    );

    res.status(200).json({ data: sortedLowStockProducts });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
module.exports = {
  createProduct,
  getProducts,
  getLowStockProducts,
};
