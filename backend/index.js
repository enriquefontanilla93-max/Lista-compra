require('dotenv').config();
const express = require('express');

const {Pool} = require ('pg');

const app = express();
app.use(express.json());
const pool = new Pool ({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
});

function validarId(req, res, next) {
    if (!Number.isInteger(Number(req.params.id))){
        return res.status(400).send('El id no es válido');
    }
    if (!req.body.cantidad ||
        !Number.isInteger(req.body.cantidad) ||
        req.body.cantidad <= 0) {
        return res.status(400).send('El producto debe contener un nombre y una cantidad válidos');
    }
    next();
}

function validarProducto(req, res, next){
    if (!req.body.nombre || !req.body.nombre.trim()) {
    return res.status(400).send('El producto debe contener un nombre y no puede ser solo espacios');
    }
    next();
}

pool.query('SELECT NOW()')
    .then(result => {
        console.log(result.rows);
    })
    .catch(error => {
        console.log(error);
    });

app.get('/', (req, res) => {
    res.send('Hola desde mi servidor');
});
app.get('/listas/:id', validarId, (req, res) => {
    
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

app.get('/listas/:id/productos', validarId, (req, res) => {
    pool.query(
        'SELECT * FROM listas WHERE id = $1',
        [req.params.id] 
    )
        .then(result => {
            if (result.rows.length === 0) {
        return res.status(404).send('La lista no existe');
            }
        pool.query(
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

app.post('/listas/:id/productos', validarId, validarProducto, (req, res) => {

    pool.query('SELECT * FROM listas WHERE id = $1',
        [req.params.id]
    )
    .then(result => {
        if(result.rows.length === 0){
            return res.status(404).send('La lista no existe');
        }
        pool.query(
    'INSERT INTO productos (nombre, cantidad, lista_id) VALUES ($1, $2, $3)',
    [req.body.nombre.trim(), req.body.cantidad, req.params.id] 
)
    .then(result => {
        res.send('Producto añadido correctamente');
    })
    .catch(error => {
        console.error(error);
        res.status(500).send('Error al insertar el producto');
    });
    })
    .catch(error => {
        console.error(error);
        res.status(500).send('Error al consultar la base de datos');
    });

});

app.put('/productos/:id', validarId, validarProducto, (req, res) => {

    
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
        
    

app.delete('/productos/:id', validarId, (req, res) =>{
    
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
app.listen(3000, () => {
    console.log('Servidor ejecutandose en http://localhost:3000');
});