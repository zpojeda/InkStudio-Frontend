const db = require('../config/database');
exports.listar = () => db.prepare('SELECT * FROM citas ORDER BY id').all();
exports.buscar = id => db.prepare('SELECT * FROM citas WHERE id = ?').get(id);
exports.crear = d => {
  const resultado = db.prepare('INSERT INTO citas (cliente,tatuador_id,fecha,hora,estilo,precio,estado) VALUES (?,?,?,?,?,?,?)').run(d.cliente,d.tatuador_id,d.fecha,d.hora,d.estilo,d.precio,d.estado);
  return exports.buscar(Number(resultado.lastInsertRowid));
};
exports.actualizar = (id,d) => {
  db.prepare('UPDATE citas SET cliente=?,tatuador_id=?,fecha=?,hora=?,estilo=?,precio=?,estado=? WHERE id=?').run(d.cliente,d.tatuador_id,d.fecha,d.hora,d.estilo,d.precio,d.estado,id);
  return exports.buscar(id);
};
exports.eliminar = id => db.prepare('DELETE FROM citas WHERE id=?').run(id).changes;
