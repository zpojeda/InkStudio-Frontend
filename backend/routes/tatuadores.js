const router = require('express').Router();
const controlador = require('../controllers/tatuadores');
router.get('/', controlador.listar);
router.post("/", controlador.crear);
router.put("/:id", controlador.idValido, controlador.actualizar);
router.delete("/:id", controlador.idValido, controlador.eliminar);
module.exports = router;
