const express = require('express');
const router = express.Router();
const {pool} = require('../db');
const {validarId, validarProducto, comprobarListaExiste, validarConfirmacion} = require('../middleware/validaciones');

router.get('/', (req, res) => {
    pool.query(`SELECT l.id, l.nombre, COUNT(p.id) AS total_productos
                FROM listas AS l
                LEFT JOIN productos AS p
                    ON l.id = p.lista_id
                GROUP BY l.id, l.nombre
                ORDER BY total_productos DESC, l.id ASC;`)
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
        `SELECT l.id, l.nombre, COUNT(p.id) AS total_productos
        FROM listas AS l
        LEFT JOIN productos AS p
            ON l.id = p.lista_id
        WHERE l.id = $1
        GROUP BY l.id, l.nombre;`,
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

    if (orden === undefined) {

    } else if (orden === "nombre") {
        ordenSQL = 'ORDER BY p.nombre ASC';
    } else if (orden === "cantidad") {
        ordenSQL = 'ORDER BY p.cantidad ASC';
    } else {
    return res.status(400).send('El parámetro orden no es válido');
    }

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
                    ${ordenSQL};` ,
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

router.post('/', (req, res) => {
    const nombre = req.body.nombre;

    if (!nombre || !nombre.trim()) {
    return res.status(400).send('El producto debe contener un nombre y no puede ser solo espacios');
    }
    pool.query(
        'INSERT INTO listas (nombre) VALUES ($1) RETURNING *',
        [nombre.trim()]
    )
    .then(result => {
        res.status(201).send(result.rows[0]);
    })
    .catch(error => {
        console.error(error);
        res.status(500).send('Error al procesar la solicitud');
    });
});

router.delete('/:id', validarId, comprobarListaExiste, validarConfirmacion, (req, res) => {  
    pool.connect()
        .then(client => {
            return client.query('BEGIN')
                .then(() => {
                    return client.query(
                        'DELETE FROM productos WHERE lista_id = $1',
                        [req.params.id]
                    );
                })
                .then(() => {
                    return client.query(
                        'DELETE FROM listas WHERE id = $1',
                        [req.params.id]
                    );
                })
                .then(() => {
                    return client.query('COMMIT');
                })
                .then(() => {
                    res.status(204).send();
                })
                .catch(error => {
                    return client.query('ROLLBACK')
                        .then(() => {
                            console.error(error);
                            res.status(500).send(
                                'Error al eliminar la lista'
                            );
                        })
                        .catch(rollbackError => {
                            console.error(rollbackError);
                            res.status(500).send(
                                'Error al deshacer la operación'
                            );
                        });
                })
                .finally(() => {
                    client.release();
                });
        })
        .catch(error => {
            console.error(error);
            res.status(500).send(
                'Error al obtener una conexión con la base de datos'
            );
        });
});
module.exports = router;