const express = require('express');
const router = express.Router();
const { pool } = require('../db');   




// prueba de vida
router.get('/test', (_req, res) => {
  res.json({ message: 'API is working!' });
});

router.post('/login', async (req, res) => {
  res.json({ message: 'User login endpoint' });
});

/*
GET
/tours
limit, offset
Devuelve una lista de tours limitada por el limit y offset.Ambos parámetros tienen un valor por defecto:
Limit 10
Offset 0
*/

router.get('/tours', async (req, res) => {
  const limit = parseInt(req.query.limit) || 10;
  const offset = parseInt(req.query.offset) || 0;
  try {
    const result = await pool.query('SELECT * FROM tourApp.tours LIMIT $1 OFFSET $2', [limit, offset]);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching tours:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/*
GET
/tours/availability
Sin parámetros
Devuelve la disponibilidad de los tours en base a la fecha actual, solamente de fechas futuras.Tampoco devuelve las horas que ya han sido reservadas.
*/

router.get('/tours/availability', async (req, res) => {
  try {
    const result = await pool.query(
     'SELECT * FROM tourApp.tours WHERE scheduleTime > NOW() AND tourApp.reserved = FALSE ORDER BY scheduleTime ASC'
    );
    res.json(result.rows);
  }
  catch (error) {
    console.error('Error fetching tour availability:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/*PUT
/tours/reserve
- personName
- scheduleTime
- tourId
Endpoint para reservar un tour a una hora específica. Setea en true la columna reserved. Actualiza la columna reservedBy con el personName.
*/

router.put('/tours/reserve', async (req, res) => {
  const { personName, scheduleTime, tourId } = req.body;
  try {
    const result = await pool.query(
      ' tours SET reserved = TRUE, reservedBUPDATEy = $1 WHERE id = $2 AND scheduleTime = $3 AND reserved = FALSE RETURNING *',
      [personName, tourId, scheduleTime]
    );
    if (result.rows.length === 0) {
      return res.status(400).json({ error: 'Tour not available for reservation' });
    }
    res.json({ message: 'Tour reserved successfully', tour: result.rows[0] });
  } catch (error) {
    console.error('Error reserving tour:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});


module.exports = router;
