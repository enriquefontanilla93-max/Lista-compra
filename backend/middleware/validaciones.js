function validarId(req, res, next) {
    if (!Number.isInteger(Number(req.params.id))){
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
module.exports = { validarId, validarProducto};