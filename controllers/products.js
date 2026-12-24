import { Op } from "sequelize";
import Product from "../models/Product.js";

const notFound = (res) => res.status(404).json({ message: "Product not found" });

// GET /api/products?search=kopi&category=minuman
const getProducts = async (req, res) => {
  const { search, category } = req.query;
  const where = {};
  if (search) where.name = { [Op.like]: `%${search}%` };
  if (category) where.category = String(category);

  const products = await Product.findAll({ where });
  res.json({ data: products });
};

const getProduct = async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  if (!product) return notFound(res);
  res.json({ data: product });
};

const createProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json({ data: product });
};

const updateProduct = async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  if (!product) return notFound(res);
  await product.update(req.body);
  res.json({ data: product });
};

const deleteProduct = async (req, res) => {
  const product = await Product.findByPk(req.params.id);
  if (!product) return notFound(res);
  await product.destroy();
  res.json({ message: "Product deleted" });
};

export { getProducts, getProduct, createProduct, updateProduct, deleteProduct };
