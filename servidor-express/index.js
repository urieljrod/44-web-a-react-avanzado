import express from 'express';

const app = express();
const PORT = 3000;

// Endpoint que responde 'Hola Mundo'
app.get('/', (req, res) => {
  res.send('Hola Mundo');
});

// Levantar el servidor en el puerto 3000
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});