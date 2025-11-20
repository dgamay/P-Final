const express = require('express');
const app = express();
app.use(express.json());

const PORT = 3001;  // <<--- Puerto fijo del microservicio


const clients = [
  { id: '1', name: 'Ana', active: true },
  { id: '2', name: 'Luis', active: true }
];

app.get('/clientes', (req, res) => res.json(clients));/* endpoind para mostrar todos los vlienetes */
/* Este bloque de codigo se encarga de mostrar clientes por su ID: */
app.get('/clientes/:id', (req, res) => {
  const c = clients.find(x => x.id === req.params.id);
  if (!c) return res.status(404).json({ error: 'Cliente no encontrado' });
  res.json(c);
});

// -------------------------------
// Mensaje elegante en consola
// -------------------------------
app.listen(PORT, () => {
  console.log(`Clientes service running → http://localhost:${PORT}`);
});