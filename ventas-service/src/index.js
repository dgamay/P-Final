const express = require('express');
const app = express();
app.use(express.json());

const PORT = 3003;

let ventas = [];

const CLIENTS_URL = process.env.CLIENTS_URL || 'http://clientes:3001'; // nombre del servicio en docker-compose
const PRODUCTS_URL = process.env.PRODUCTS_URL || 'http://productos:3002';

app.get('/test', async (req, res) => {
  try {
    const clienteRes = await fetch('http://clientes:3001/clientes/1');
    const cliente = await clienteRes.json();

    const productoRes = await fetch('http://productos:3002/productos/1');
    const producto = await productoRes.json();

    res.json({
      mensaje: "Comunicación exitosa 🔥",
      cliente,
      producto
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error comunicándose con los servicios" });
  }
});

app.post('/ventas', async (req, res) => {
  const { clienteId, items } = req.body; // items: [{productId, quantity}]
  // 1) Verificar cliente
  const clientResp = await fetch(`${CLIENTS_URL}/clientes/${clienteId}`);
  if (clientResp.status !== 200) return res.status(400).json({ error: 'Cliente inválido' });
  const client = await clientResp.json();
  if (!client.active) return res.status(400).json({ error: 'Cliente no activo' });

  // 2) Verificar productos y stock
  let total = 0;
  for (const it of items) {
    const pResp = await fetch(`${PRODUCTS_URL}/productos/${it.productId}`);
    if (pResp.status !== 200) return res.status(400).json({ error: `Producto ${it.productId} no encontrado` });
    const product = await pResp.json();
    if (product.stock < it.quantity) return res.status(400).json({ error: `Stock insuficiente para ${product.name}` });
    total += product.price * it.quantity;
  }

  // 3) Registrar venta (simple)
  const venta = { id: `v${ventas.length+1}`, clienteId, items, total, date: new Date() };
  ventas.push(venta);

  res.status(201).json(venta);
});

app.get('/ventas', (req, res) => res.json(ventas));

// -------------------------------
// Mensaje elegante en consola
// -------------------------------
app.listen(PORT, () => {
  console.log(`Ventas service running → http://localhost:${PORT}`);
});