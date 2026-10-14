const express = require('express');
const router = express.Router();
const { pool } = require('../db');
const { validarId, validarProducto } = require('../middleware/validaciones');

router.put('/:id', validarId, validarProducto, (req, res) => {

    
    pool.query(
            'UPDATE productos SET nombre = $1, cantidad = $2 WHERE id = $3 RETURNING *',
            [req.body.nombre.trim(), req.body.cantidad, req.params.id]
        )
            .then(result => {
                if(result.rowCount === 0){
                   return res.status(404).send('El producto no existe');
                }
                res.status(200).send(result.rows[0]);
            })
            .catch(error =>{
                console.error(error);
                res.status(500).send('Error al actualizar el producto');
            });
});

router.patch('/:id/comprado', validarId, (req, res) => {
    if(typeof req.body.comprado !== "boolean"){
        return res.status(400).send('El campo comprado debe ser true o false')
    }
    pool.query('UPDATE productos SET comprado = $1 WHERE id = $2 RETURNING *',
        [req.body.comprado, req.params.id]
    )
        .then(result => {
            if(result.rowCount === 0){
                   return res.status(404).send('El producto no existe');
            }
            res.status(200).send(result.rows[0]);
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
                return res.status(404).send('Producto no encontrado');
            }
            res.status(204).send();
            
        })
        .catch(error => {
            console.error(error);
            res.status(500).send('Error al eliminar el producto');
        });
});

module.exports = router;