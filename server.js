const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON request bodies
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory array to store product data
let products = [
  { id: 1, name: 'Laptop', price: 899.99, category: 'Electronics', stock: 10 },
  { id: 2, name: 'Office Chair', price: 129.50, category: 'Furniture', stock: 25 }
];

// READ ALL: GET /api/products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// READ ONE: GET /api/products/:id
app.get('/api/products/:id', (req, res) => {
  const productId = Number(req.params.id);
  const product = products.find(p => p.id === productId);

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  res.json(product);
});

// CREATE: POST /api/products
app.post('/api/products', (req, res) => {
  const { name, price, category, stock } = req.body;

  if (!name || price === undefined || !category || stock === undefined) {
    return res.status(400).json({ error: 'name, price, category, and stock are required' });
  }

  if (Number(price) < 0 || Number(stock) < 0) {
    return res.status(400).json({ error: 'price and stock must be non-negative numbers' });
  }

  const newProduct = {
    id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
    name,
    price: Number(price),
    category,
    stock: Number(stock)
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

// UPDATE: PUT /api/products/:id
app.put('/api/products/:id', (req, res) => {
  const productId = Number(req.params.id);
  const { name, price, category, stock } = req.body;

  const productIndex = products.findIndex(p => p.id === productId);

  if (productIndex === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }

  if (name !== undefined) products[productIndex].name = name;
  if (price !== undefined) products[productIndex].price = Number(price);
  if (category !== undefined) products[productIndex].category = category;
  if (stock !== undefined) products[productIndex].stock = Number(stock);

  if (products[productIndex].price < 0 || products[productIndex].stock < 0) {
    return res.status(400).json({ error: 'price and stock must be non-negative numbers' });
  }

  res.json(products[productIndex]);
});

// DELETE: DELETE /api/products/:id
app.delete('/api/products/:id', (req, res) => {
  const productId = Number(req.params.id);
  const productIndex = products.findIndex(p => p.id === productId);

  if (productIndex === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const deletedProduct = products.splice(productIndex, 1);
  res.json({ message: 'Product deleted successfully', deletedProduct: deletedProduct[0] });
});

// Serve the web application
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
