const express = require('express');
const cors = require('cors');
const pool = require('./db');
const app = express();

app.use(cors());
app.use(express.json());

// Endpoint 1: Seguridad (Login de prueba)
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await pool.query(
      'SELECT * FROM usuarios WHERE email = $1 AND password = $2',
      [email, password],
    );
    if (user.rows.length > 0) {
      res.json({ mensaje: 'Bienvenido', usuario: user.rows[0].nombre });
    } else {
      res.status(401).json({ error: 'Credenciales incorrectas' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Endpoint 2: CRUD (Ver Alojamientos)
app.get('/alojamientos', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM alojamientos');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
// --- ACCIÓN DEL NEGOCIO: AGENDAR RESERVA ---
app.post('/reservas', async (req, res) => {
  const { usuario_id, habitacion_id, fecha_entrada, fecha_salida } = req.body;
  try {
    const nuevaReserva = await pool.query(
      'INSERT INTO reservas (usuario_id, habitacion_id, fecha_entrada, fecha_salida, estado) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [usuario_id, habitacion_id, fecha_entrada, fecha_salida, 'PENDIENTE'],
    );
    res.status(201).json({
      mensaje: 'Reserva agendada correctamente',
      reserva: nuevaReserva.rows[0],
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// Endpoint para Cambio de Estado (Requisito de la guía)
app.patch('/reservas/:id/confirmar', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      "UPDATE reservas SET estado = 'CONFIRMADA' WHERE id = $1 RETURNING *",
      [id],
    );
    if (result.rows.length === 0)
      return res.status(404).json({ error: 'No existe esa reserva' });

    res.json({
      mensaje: 'Reserva confirmada con éxito',
      reserva: result.rows[0],
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
