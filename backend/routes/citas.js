const router = require('express').Router();
const c = require('../controllers/citas');
router.get('/', c.listar);
router.get('/:id', c.idValido, c.buscar);
router.post('/', c.crear);
router.put('/:id', c.idValido, c.actualizar);
router.delete('/:id', c.idValido, c.eliminar);
module.exports = router;
