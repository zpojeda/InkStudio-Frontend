const express = require('express');
const cors = require('cors');
const inicializar = require('./config/inicializar');
inicializar();
const app = express();
app.use(cors({origin: /^http:\/\/(localhost|127\.0\.0\.1):517\d$/}));
app.use(express.json());
app.get('/api/salud', (req,res) => res.json({mensaje:'InkStudio API funcionando'}));
app.use('/api/tatuadores', require('./routes/tatuadores'));
app.use('/api/citas', require('./routes/citas'));
app.use((req,res) => res.status(404).json({mensaje:'Ruta no encontrada.'}));
app.use((error,req,res,next) => {
  if (error.type === 'entity.parse.failed') return res.status(400).json({mensaje:'JSON inválido.'});
  console.error(error);
  res.status(500).json({mensaje:'Error interno del servidor.'});
});
app.listen(3000, 'localhost', () => console.log('API en http://localhost:3000/api'));
