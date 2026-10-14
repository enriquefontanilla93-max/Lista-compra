const express = require('express');
const router = express.Router();
const {pool} = require('../db');
const {validarId, validarProducto} = require('../middleware/validaciones');

router.get('/:id', validarId, (req, res) => {
    
    pool.query(
        'SELECT * FROM listas WHERE id = $1',
        [req.params.id] 
    )
        .then(result => {
            if(result.rows.length === 0){
            return res.status(404).send('La lista no existe');
        }
            res.send(result.rows[0]);
        })
        .catch(error => {
            console.error(error);
            res.status(500).send('Error al consultar la base de datos');
        });
});

router.get('/:id/productos', validarId, (req, res) => {
    pool.query(
        'SELECT * FROM listas WHERE id = $1',
        [req.params.id] 
    )
        .then(result => {
            if (result.rows.length === 0) {
        return res.status(404).send('La lista no existe');
            }
        return pool.query(
            'SELECT * FROM productos WHERE lista_id = $1' ,
            [req.params.id]
        )
            .then(result => {
                res.send(result.rows);
            })
        })
        .catch(error => {
            console.error(error);
            res.status(500).send('Error al consultar la base de datos');
        });
});

router.post('/:id/productos', validarId, validarProducto, (req, res) => {

    pool.query('SELECT * FROM listas WHERE id = $1',
        [req.params.id]
    )
    .then(result => {
        if(result.rows.length === 0){
            return res.status(404).send('La lista no existe');
        }
       return pool.query(
    'INSERT INTO productos (nombre, cantidad, lista_id) VALUES ($1, $2, $3)',
    [req.body.nombre.trim(), req.body.cantidad, req.params.id] 
)
    .then(result => {
        res.send('Producto añadido correctamente');
    })
    })
    .catch(error => {
        console.error(error);
        res.status(500).send('Error al procesar la solicitud');
    });

});
module.exports = router;