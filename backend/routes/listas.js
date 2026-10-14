const express = require('express');
const router = express.Router();
const {pool} = require('../db');
const {validarId, validarProducto, comprobarListaExiste} = require('../middleware/validaciones');

router.get('/', (req, res) => {
    pool.query('SELECT * FROM listas')
    .then(result => {
        res.send(result.rows);
    })
    .catch(error => {
        console.error(error);
        res.status(500).send('Error al consultar las listas');
    })
});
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

router.get('/:id/productos', validarId, comprobarListaExiste, (req, res) => {

    const comprado = req.query.comprado;
    const orden = req.query.orden;
    let filtroComprado = '';
    let ordenSQL = 'ORDER BY p.comprado ASC, p.nombre ASC';

    if (comprado === undefined) {
        // Devolver todos los productos
    } else if (comprado === "true") {
        filtroComprado = 'AND p.comprado = true';
    } else if (comprado === "false") {
        filtroComprado = 'AND p.comprado = false';
    } else {
        return res.status(400).send('El filtro comprado debe ser true o false');
    }
        return pool.query(
                    `SELECT 
                        p.id,
                        p.nombre AS producto,
                        l.nombre AS lista,
                        p.cantidad,
                        p.comprado
                    FROM productos AS p
                    JOIN listas AS l
                        ON p.lista_id = l.id
                    WHERE p.lista_id = $1
                    ${filtroComprado}
                    ORDER BY p.comprado ASC, p.nombre ASC;` ,
            [req.params.id]
        )
            .then(result => {
                res.send(result.rows);
            })
        .catch(error => {
            console.error(error);
            res.status(500).send('Error al consultar la base de datos');
        });
});



router.post('/:id/productos', validarId, validarProducto, comprobarListaExiste, (req, res) => {

    return pool.query(
    'INSERT INTO productos (nombre, cantidad, lista_id) VALUES ($1, $2, $3) RETURNING *',
    [req.body.nombre.trim(), req.body.cantidad, req.params.id] 
)
    .then(result => {
        res.status(201).send(result.rows[0]);
    })
    
    .catch(error => {
        console.error(error);
        res.status(500).send('Error al procesar la solicitud');
    });

});
module.exports = router;