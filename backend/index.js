require('dotenv').config();
const express = require('express');
const cors = require('cors');
const listasRouter = require('./routes/listas');
const productosRouter = require ('./routes/productos');
const app = express();

app.use(cors());
app.use(express.json());
app.use('/listas', listasRouter);
app.use('/productos', productosRouter);


app.get('/', (req, res) => {
    res.send('Hola desde mi servidor');
});    

app.listen(3000, () => {
    console.log('Servidor ejecutandose en http://localhost:3000');
});