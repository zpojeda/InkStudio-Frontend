const db = require('./database');
function inicializar() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS tatuadores (
      id INTEGER PRIMARY KEY,
      nombre TEXT NOT NULL,
      especialidad TEXT NOT NULL,
      experiencia INTEGER NOT NULL CHECK(experiencia >= 0),
      imagen TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS citas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      cliente TEXT NOT NULL,
      tatuador_id INTEGER NOT NULL REFERENCES tatuadores(id),
      fecha TEXT NOT NULL,
      hora TEXT NOT NULL,
      estilo TEXT NOT NULL,
      precio INTEGER NOT NULL CHECK(precio >= 0),
      estado TEXT NOT NULL CHECK(estado IN ('Pendiente','Confirmada','Completada','Cancelada'))
    );
  `);
  // Sembrar una sola vez, incluso si luego se eliminan todas las citas.
  if (db.prepare('PRAGMA user_version').get().user_version >= 1) return;
  db.exec('BEGIN');
  try {
    const artista = db.prepare('INSERT INTO tatuadores VALUES (?, ?, ?, ?, ?)');
    artista.run(1,'Luna Vélez','Fine line',6,'/images/luna.jpg');
    artista.run(2,'Mateo Cruz','Blackwork',8,'/images/mateo.jpg');
    artista.run(3,'Sofía Ríos','Botánico',5,'/images/sofia.jpg');
    const cita = db.prepare('INSERT INTO citas (cliente,tatuador_id,fecha,hora,estilo,precio,estado) VALUES (?,?,?,?,?,?,?)');
    cita.run('Valentina Mora',1,'2026-12-02','10:00','Fine line',180000,'Confirmada');
    cita.run('Daniel Torres',2,'2026-12-03','14:30','Blackwork',320000,'Pendiente');
    cita.run('Camila Reyes',3,'2026-12-04','11:00','Botánico',240000,'Completada');
    db.exec('PRAGMA user_version = 1');
    db.exec('COMMIT');
  } catch (error) { db.exec('ROLLBACK'); throw error; }
}
module.exports = inicializar;
