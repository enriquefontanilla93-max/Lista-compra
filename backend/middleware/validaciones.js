const { pool } = require('../db');

function comprobarListaExiste(req, res, next){
     pool.query(
        'SELECT * FROM listas WHERE id = $1',
        [req.params.id] 
    )
        .then(result => {
            if(result.rows.length === 0){
            return res.status(404).send('La lista no existe');
        }
            next();
        })
        .catch(error => {
            console.error(error);
            res.status(500).send('Error al consultar la base de datos');
        });
}

function validarId(req, res, next) {
    if (!Number.isInteger(Number(req.params.id)) ||
        Number(req.params.id) <=0
    ){
        return res.status(400).send('El id no es válido');
    }
    next();
}

function validarProducto(req, res, next){
    if (!req.body.nombre || !req.body.nombre.trim()) {
    return res.status(400).send('El producto debe contener un nombre y no puede ser solo espacios');
    }
    if (!req.body.cantidad ||
        !Number.isInteger(req.body.cantidad) ||
        req.body.cantidad <= 0) {
        return res.status(400).send('El producto debe contener un nombre y una cantidad válidos');
    }
    next();
}

function validarConfirmacion(req, res, next) {
     if (req.body?.confirmado !== true) {
        return res.status(400).send('Debes confirmar el borrado');
    }
    next();   
}
module.exports = {
    validarId,
    validarProducto,
    comprobarListaExiste,
    validarConfirmacion
};