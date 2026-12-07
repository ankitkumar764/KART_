// Product model laao, DB se data isi se aayega
import Product from '../models/product.js';
import mongoose from 'mongoose';

// GET /api/products
// Saare products laao
export const getProducts = async (req, res) => {
  // find() bina condition ke = collection ke saare documents
  const search=req.query.search || '';

  const filter={
    title:{$regex:search, $options:'i'}
  }
  const products = await Product.find(filter);

  // frontend ko JSON bhejo
  res.json(products);
};

// GET /api/products/:id
// Ek product laao (id URL se aati hai)
export const getProductById = async (req, res) => {
  // req.params.id = URL ka :id wala hissa
  const { id } = req.params;

  // // galat format ki id (jaise /api/products/abc) ho to 404 do
  // if (!mongoose.isValidObjectId(id)) {
  //   return res.status(404).json({ message: 'Product not found' });
  // }

  // id se ek product dhoondo
  const product = await Product.findById(id);

  // id sahi format ki thi par DB mein nahi mila
  if (!product) {
     res.status(404);
     throw new Error('Product not found');
     //ye error throw is liye kiya kyuki isi se humara middlware active hog
     //errorhandler wala 
  }

  res.json(product);
};