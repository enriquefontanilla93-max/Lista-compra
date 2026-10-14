const express = require('express');
const router = express.Router();
const { pool } = require('../db');
const { validarId, validarProducto } = require('../middleware/validaciones');

router.put('/:id', validarId, validarProducto, (req, res) => {

    
    pool.query(
            'UPDATE productos SET nombre = $1, cantidad = $2 WHERE id = $3',
            [req.body.nombre.trim(), req.body.cantidad, req.params.id]
        )
            .then(result => {
                if(result.rowCount === 0){
                   return res.status(404).send('El producto no existe');
                }
                res.send('Producto actualizado correctamente');
            })
            .catch(error =>{
                console.error(error);
                res.status(500).send('Error al actualizar el producto');
            });
});

router.delete('/:id', validarId, (req, res) =>{
    
    pool.query('DELETE FROM productos WHERE id = $1',
        [req.params.id] 
    )
        .then(result => {
            if (result.rowCount === 0){
                res.status(404).send('Producto no encontrado');
            }else {
                res.send('Producto eliminado');
            }
        })
        .catch(error => {
            console.error(error);
            res.status(500).send('Error al eliminar el producto');
        });
});

module.exports = router;