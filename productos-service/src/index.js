// ===============================
// Microservicio de Productos
// ===============================

const express = require('express');
const app = express();
app.use(express.json());

const PORT = 3002;


// -------------------------------
// BASE DE DATOS TEMPORAL (mock)
// -------------------------------
/*
   IMPORTANTE:
   Para que el servicio de ventas pueda consultar un producto con:
   GET http://productos:3002/productos/1
   Debemos asegurarnos de que el ID "1" exista.
*/
let products = [
  { id: "1", name: "Laptop Lenovo", price: 2800, stock: 10 },
  { id: "2", name: "Teclado Mecánico", price: 180, stock: 25 },
  { id: "3", name: "Mouse Inalámbrico", price: 75, stock: 40 }
];

// -------------------------------
// ENDPOINT GET: Todos los productos
// -------------------------------
app.get('/productos', (req, res) => {
  res.json(products);
});

// -------------------------------
// ENDPOINT GET: Producto por ID
// -------------------------------
/*
   NOTA IMPORTANTE:
   req.params.id SIEMPRE es un STRING.
   Por eso usamos === req.params.id y NO parseInt().
*/
app.get('/productos/:id', (req, res) => {
  const productoEncontrado = products.find(p => p.id === req.params.id);

  if (!productoEncontrado) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }

  res.json(productoEncontrado);
});

// -------------------------------
// Inicializar servidor
// -------------------------------
app.listen(PORT, () => {
  console.log(`Productos service running → http://localhost:${PORT}`);
});