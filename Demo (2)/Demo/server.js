// REST API
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());


let users = [
  { id: 1, name: 'Jc', email: 'john@gmail.com' },
  { id: 2, name: 'Danica', email: 'danica@example.com' },
];

let products = [
  { id: 1, name: 'Kape', price: 10.00 },
  { id: 2, name: 'KApe2', price: 11.00 },
];

app.get('/', (req, res) => res.send('Demo API'));

// GET ALL USERS
app.get("/users", (req, res) => {
  res.status(200).json(users);
});

// GET USER BY ID
app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  const user = users.find(user => user.id === id);

  if (!user) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  res.status(200).json(user);
});

// POST USER
app.post("/users", (req, res) => {
  const user = {
    id: users.length + 1,
    ...req.body
  };

  users.push(user);

  res.status(201).json(user);
});

// PUT USER
app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = users.findIndex(user => user.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  users[index] = {
    id,
    ...req.body
  };

  res.status(200).json(users[index]);
});

// PATCH USER
app.patch("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  const user = users.find(user => user.id === id);

  if (!user) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  Object.assign(user, req.body);

  res.status(200).json(user);
});

// DELETE USER
app.delete("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  users = users.filter(user => user.id !== id);

  res.status(204).send();
});

// GET ALL PRODUCTS
app.get("/products", (req, res) => {
  res.status(200).json(products);
});

// POST PRODUCT
app.post("/products", (req, res) => {
  const product = {
    id: products.length + 1,
    ...req.body
  };

  products.push(product);

  res.status(201).json(product);
});

// PUT PRODUCT
app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = products.findIndex(product => product.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  products[index] = {
    id,
    ...req.body
  };

  res.status(200).json(products[index]);
});

// PATCH PRODUCT
app.patch("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const product = products.find(product => product.id === id);

  if (!product) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  Object.assign(product, req.body);

  res.status(200).json(product);
});

// DELETE PRODUCT
app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  products = products.filter(product => product.id !== id);

  res.status(204).send();
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});