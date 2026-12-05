const Tatuadores = require('../models/tatuadores');
exports.listar = (req,res) => res.json(Tatuadores.listar());
function validar(d) {
  if (!d || typeof d.nombre !== 'string' || !d.nombre.trim() || typeof d.especialidad !== 'string' || !d.especialidad.trim()) return 'Nombre y especialidad son obligatorios.';
  if (!Number.isSafeInteger(d.experiencia) || d.experiencia < 0) return 'Experiencia inválida.';
  if (typeof d.imagen !== 'string' || !d.imagen.trim()) return 'Imagen obligatoria.';
}
exports.idValido = (req,res,next) => {
  const id = Number(req.params.id);
  if (!/^\d+$/.test(req.params.id) || !Number.isSafeInteger(id) || id < 1) return res.status(400).json({mensaje:'ID inválido.'});
  req.tatuadorId = id;
  next();
};
exports.crear = (req,res) => {
  const error = validar(req.body);
  if (error) return res.status(400).json({mensaje:error});
  res.status(201).json(Tatuadores.crear(req.body));
};
exports.actualizar = (req,res) => {
  if (!Tatuadores.buscar(req.tatuadorId)) return res.status(404).json({mensaje:'Tatuador no encontrado.'});
  const error = validar(req.body);
  if (error) return res.status(400).json({mensaje:error});
  res.json(Tatuadores.actualizar(req.tatuadorId,req.body));
};
exports.eliminar = (req,res) => {
  try {
    if (!Tatuadores.eliminar(req.tatuadorId)) return res.status(404).json({mensaje:'Tatuador no encontrado.'});
    res.status(204).end();
  } catch (error) {
    if (error.errcode === 787) return res.status(409).json({mensaje:'El tatuador tiene citas asociadas.'});
    throw error;
  }
};
