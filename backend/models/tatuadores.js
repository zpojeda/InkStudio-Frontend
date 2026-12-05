const db = require('../config/database');
exports.listar = () => db.prepare('SELECT * FROM tatuadores ORDER BY id').all();
exports.buscar = id => db.prepare('SELECT * FROM tatuadores WHERE id = ?').get(id);
exports.crear = datos => {
  const resultado = db.prepare('INSERT INTO tatuadores (nombre,especialidad,experiencia,imagen) VALUES (?,?,?,?)').run(datos.nombre.trim(),datos.especialidad.trim(),datos.experiencia,datos.imagen.trim());
  return exports.buscar(resultado.lastInsertRowid);
};
exports.actualizar = (id,datos) => {
  db.prepare('UPDATE tatuadores SET nombre=?,especialidad=?,experiencia=?,imagen=? WHERE id=?').run(datos.nombre.trim(),datos.especialidad.trim(),datos.experiencia,datos.imagen.trim(),id);
  return exports.buscar(id);
};
exports.eliminar = id => db.prepare('DELETE FROM tatuadores WHERE id=?').run(id).changes > 0;
