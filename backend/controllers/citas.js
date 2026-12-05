const Citas = require('../models/citas');
const Tatuadores = require('../models/tatuadores');
const estados = ['Pendiente','Confirmada','Completada','Cancelada'];
function validar(d) {
  if (!d || typeof d.cliente !== 'string' || !d.cliente.trim() || typeof d.estilo !== 'string' || !d.estilo.trim()) return 'Cliente y estilo son obligatorios.';
  if (!Number.isSafeInteger(d.tatuador_id) || !Tatuadores.buscar(d.tatuador_id)) return 'Selecciona un tatuador existente.';
  if (typeof d.fecha !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(d.fecha) || !Number.isFinite(Date.parse(d.fecha)) || new Date(d.fecha).toISOString().slice(0,10) !== d.fecha) return 'Fecha inválida.';
  if (typeof d.hora !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(d.hora)) return 'Hora inválida.';
  if (!Number.isSafeInteger(d.precio) || d.precio < 0) return 'Precio inválido.';
  if (!estados.includes(d.estado)) return 'Estado inválido.';
}
function idValido(req,res,next) {
  const id = Number(req.params.id);
  if (!/^\d+$/.test(req.params.id) || !Number.isSafeInteger(id) || id < 1) return res.status(400).json({mensaje:'ID inválido.'});
  req.citaId = id;
  next();
}
exports.idValido = idValido;
exports.listar = (req,res) => res.json(Citas.listar());
exports.buscar = (req,res) => {
  const cita = Citas.buscar(req.citaId);
  if (!cita) return res.status(404).json({mensaje:'Cita no encontrada.'});
  res.json(cita);
};
exports.crear = (req,res) => {
  const error = validar(req.body);
  if (error) return res.status(400).json({mensaje:error});
  res.status(201).json(Citas.crear(req.body));
};
exports.actualizar = (req,res) => {
  if (!Citas.buscar(req.citaId)) return res.status(404).json({mensaje:'Cita no encontrada.'});
  const error = validar(req.body);
  if (error) return res.status(400).json({mensaje:error});
  res.json(Citas.actualizar(req.citaId,req.body));
};
exports.eliminar = (req,res) => {
  if (!Citas.eliminar(req.citaId)) return res.status(404).json({mensaje:'Cita no encontrada.'});
  res.status(204).end();
};
