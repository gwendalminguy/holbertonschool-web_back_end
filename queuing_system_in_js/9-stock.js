import express from "express";
import { createClient } from "redis";

const app = express();
const PORT = 1245;

const client = createClient();

const listProducts = [
  {
    id: 1,
    name: 'Suitcase 250',
    price: 50,
    stock: 4
  },
  {
    id: 2,
    name: 'Suitcase 450',
    price: 100,
    stock: 10
  },
  {
    id: 3,
    name: 'Suitcase 650',
    price: 350,
    stock: 2
  },
  {
    id: 4,
    name: 'Suitcase 1050',
    price: 550,
    stock: 5
  }
]

function getItemById(id) {
  // Retrieve an object from listProducts by its ID
  return listProducts.find(e => e.id === id);
}

function reserveStockById(itemId, stock) {
  // Reserve stock for a given item
  client.incrby(`item.${itemId}`, stock);
}

async function getCurrentReservedStockById(itemId) {
  // Retrieve stock reserved for a given item
  const stock = await new Promise((resolve, reject) => {
    client.get(`item.${itemId}`, (err, reply) => {
      if (err) {
        reject(err);
      } else {
        resolve(reply);
      }
    });
  });

  return Number(stock) || 0;
}

app.get("/list_products", (req, res) => {
  // List available products
  const products = []

  for (const element of listProducts) {
    products.push({
      itemId: element.id,
      itemName: element.name,
      price: element.price,
      initialAvailableQuantity: element.stock
    })
  }

  res.json(products);
});

app.get("/list_products/:itemId", async (req, res) => {
  // Retrieve a given product
  const itemId = parseInt(req.params.itemId);
  const product = getItemById(itemId);

  if (!product) {
    res.send("Product not found");
  }

  const reservedQuantity = await getCurrentReservedStockById(itemId);
  const currentQuantity = product.stock - reservedQuantity;

  res.json({
    itemId: product.id,
    itemName: product.name,
    price: product.price,
    initialAvailableQuantity: product.stock,
    currentQuantity: currentQuantity
  })
});

app.get("/reserve_product/:itemId", async (req, res) => {
  // Reserve a given product
  const itemId = parseInt(req.params.itemId);
  const product = getItemById(itemId);

  if (!product) {
    res.send("Product not found");
    return;
  }

  const reservedQuantity = await getCurrentReservedStockById(itemId);
  const currentQuantity = product.stock - reservedQuantity;

  if (currentQuantity <= 0) {
    res.json({
      status: "Not enough stock available",
      itemId: itemId
    })
  } else {
    reserveStockById(itemId, 1);
    res.json({
      status: "Reservation confirmed",
      itemId: itemId
    })
  }
});

app.listen(PORT, () => console.log(`Listening on port ${PORT}`));
