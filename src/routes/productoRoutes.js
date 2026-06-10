const express = require('express');
const router = express.Router();
const productoController = require('./productoController');
const upload = require('../middlewares/upload'); //




router.post('/productos', upload.single('imagen'), productoController.crearProducto);




router.get('/productos', productoController.obtenerProductos);




router.delete('/productos/:id', productoController.eliminarProducto);


module.exports = router;

