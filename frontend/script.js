

const formulario = document.getElementById('formularioLista');
formulario.addEventListener('submit', (event) =>{
    event.preventDefault();
    const nombre = document.getElementById('nombreLista').value.trim();

    if(nombre === ''){
        alert('Escribe un nombre para la lista');
        return;
    }
    fetch('http://localhost:3000/listas', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ nombre: nombre })
    })
    .then(response => {
        if (response.ok) {
            alert('Lista creada correctamente');
            cargarListas();
            document.getElementById('nombreLista').value = '';
        } else {
            alert('Error al crear la lista');
        }
    });
});
function cargarListas() {
    fetch('http://localhost:3000/listas')
        .then(response => {
            return response.json();
        })
        .then(datos => {
            const contenedor = document.getElementById('listas');
            contenedor.innerHTML = '';
            datos.forEach(lista => {
                const elemento = document.createElement('p');
                elemento.classList.add('nombre-lista');
                elemento.textContent = lista.nombre;
                const contador = document.createElement('span');
                contador.textContent = `${lista.total_productos} productos`;
                elemento.appendChild(contador);
                const flecha = document.createElement('span');
                flecha.textContent = '▶';
                elemento.appendChild(flecha);
                const botonEliminarLista = document.createElement('button');
                elemento.appendChild(botonEliminarLista);
                botonEliminarLista.addEventListener('click', (event) => {
                    event.stopPropagation();

                    const confirmar = confirm(
                        `¿Seguro que quieres eliminar la lista "${lista.nombre}" y todos sus productos?`
                    );

                    if (!confirmar) {
                        return;
                    }
                    fetch(`http://localhost:3000/listas/${lista.id}` , {
                        method: 'DELETE',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ confirmado: true })
                    })
                    .then(response => {
                        if(response.ok){
                            elemento.remove();
                            contenedorProductos.remove();
                        }
                    })
                });
                botonEliminarLista.textContent = 'Eliminar lista';
                const contenedorProductos = document.createElement('div');
                contenedorProductos.classList.add('productos-lista');
                const listaProductos = document.createElement('div');
                listaProductos.classList.add('lista-productos');
                const formularioProducto = document.createElement('form');
                formularioProducto.classList.add('formulario-producto');
                const campoNombre = document.createElement('input');
                campoNombre.type = 'text';
                campoNombre.placeholder = 'Nombre del producto';
                campoNombre.required = true;
                formularioProducto.appendChild(campoNombre);
                const campoCantidad = document.createElement('input');
                campoCantidad.type = 'number';
                campoCantidad.placeholder = 'Cantidad';
                campoCantidad.required = true;
                campoCantidad.min = 1;
                formularioProducto.appendChild(campoCantidad);
                const botonEnviar = document.createElement('button');
                botonEnviar.textContent = 'Añadir producto';
                formularioProducto.appendChild(botonEnviar);
                contenedorProductos.appendChild(formularioProducto);
                formularioProducto.addEventListener('submit', (event) => {
                    event.preventDefault();

                    const nombreProducto = campoNombre.value.trim();
                    const cantidad = Number(campoCantidad.value);

                    if (nombreProducto === '') {
                        alert('Escribe el nombre del producto');
                        return;
                    }

                    if (!Number.isFinite(cantidad) || cantidad <= 0) {
                        alert('La cantidad debe ser un número mayor que cero');
                        return;
                    }
                    fetch(`http://localhost:3000/listas/${lista.id}/productos`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            nombre: nombreProducto,
                            cantidad: cantidad
                        })
                    })
                    .then(async response => {
                        const productoCreado = await response.json();
                        if (response.ok) {
                            alert('Producto añadido correctamente');
                            lista.total_productos = Number(lista.total_productos) + 1;
                            contador.textContent = `${lista.total_productos} productos`;
                            campoNombre.value = '';
                            campoCantidad.value = '';
                            cargarProductos(true);
                        } else {
                            alert('Error al añadir el producto');
                        }
                    });

                });
                contenedorProductos.appendChild(listaProductos);
                let productosCargados = false;
                contenedorProductos.hidden = true;
                contenedor.appendChild(elemento);
                elemento.insertAdjacentElement('afterend', contenedorProductos);
                function cargarProductos(forzar = false){
                    if (productosCargados && !forzar) {
                        return;
                    }
                    fetch(`http://localhost:3000/listas/${lista.id}/productos`)
                            .then(response => {
                                return response.json();
                            })
                            .then(productos => {
                                console.log('Productos recibidos:', productos);
                                console.log('Contenedor creado:', contenedorProductos);
                                console.log('Contenedor añadido a la página');
                                listaProductos.innerHTML = '';
                                productos.forEach(producto => {
                                    const elementoProducto = document.createElement('p');
                                    const casillaComprado = document.createElement('input');
                                    
                                    const botonEliminar = document.createElement('button');
                                    botonEliminar.textContent = 'Eliminar';
                                   
                                    const botonEditar = document.createElement('button')
                                    botonEditar.textContent = 'Editar';
                                    
                                    
                                    casillaComprado.type = 'checkbox';
                                    if(producto.comprado){
                                        elementoProducto.classList.add('comprado');
                                    }
                                    casillaComprado.checked = producto.comprado;
                                    casillaComprado.addEventListener('change', () => {
                                        if (casillaComprado.checked) {
                                            elementoProducto.classList.add('comprado');
                                        } else {
                                            elementoProducto.classList.remove('comprado');
                                        }
                                        console.log('Nuevo estado:', casillaComprado.checked);
                                        fetch(`http://localhost:3000/productos/${producto.id}/comprado`, {
                                            method: 'PATCH',
                                            headers: {
                                                'Content-Type': 'application/json'
                                            },
                                            body: JSON.stringify({
                                                comprado: casillaComprado.checked
                                            })
                                        });
                                    });
                                    elementoProducto.classList.add('producto-item');
                                    elementoProducto.textContent = `${producto.producto} (${producto.cantidad})`;
                                    elementoProducto.prepend(casillaComprado);
                                    elementoProducto.appendChild(botonEliminar);
                                    elementoProducto.appendChild(botonEditar);
                                    botonEditar.addEventListener('click', () => {
                                        const nuevoNombre = prompt('Nuevo nombre', producto.producto);
                                        const nuevaCantidad = prompt('Nueva cantidad', producto.cantidad);
                                        alert(`Vas a editar: ${producto.producto}`);
                                        if(nuevoNombre === null || nuevaCantidad === null){
                                            return;
                                        }
                                        if(nuevoNombre.trim() === ''){
                                            alert('El nombre no puede estar vacio');
                                            return;
                                        }
                                        const cantidadConvertida = Number(nuevaCantidad);
                                        if(!Number.isFinite(cantidadConvertida) || cantidadConvertida <= 0){
                                            alert('La cantidad introducida no es válida');
                                            return;
                                        }
                                        fetch(`http://localhost:3000/productos/${producto.id}`, {
                                            method: 'PUT',
                                            headers: {
                                                'Content-Type': 'application/json'
                                            },
                                            body: JSON.stringify({
                                                nombre: nuevoNombre.trim(),
                                                cantidad: cantidadConvertida
                                            })
                                        })
                                        .then(response => {
                                            if(response.ok){
                                                alert('Producto actualizado correctamente');
                                                cargarProductos(true);
                                            }else{
                                                alert('Error al actualizar el producto')
                                            }
                                        })
                                    });
                                    botonEliminar.addEventListener('click', () => {
                                        const confirmar = confirm('¿Seguro que quieres eliminar este producto?');

                                        if (!confirmar) {
                                            return;
                                        }
                                        fetch(`http://localhost:3000/productos/${producto.id}` ,{
                                            method: 'DELETE'
                                        })
                                        .then(response => {
                                            if(response.ok){
                                                elementoProducto.remove();

                                                lista.total_productos = Number(lista.total_productos) - 1;
                                                contador.textContent = `${lista.total_productos} productos`;
                                            }else{
                                                alert('Error al eliminar el producto');
                                            }
                                        })
                                        .catch(error => {
                                            console.error('Error:', error);
                                            alert('No se pudo conectar con el servidor');
                                        });
                                    });
                                    listaProductos.appendChild(elementoProducto);
                                    console.log('Producto añadido:', elementoProducto.textContent);
                                
                                });   
                                    console.log('HTML del contenedor:', contenedorProductos.innerHTML);
                                    productosCargados = true;
                            });
                        }
                        elemento.addEventListener('click', () => {
                    contenedorProductos.hidden = !contenedorProductos.hidden;
                    if (contenedorProductos.hidden) {
                        flecha.textContent = '▶';
                    } else {
                        flecha.textContent = '▼';
                    }
                    if(productosCargados === false){
                        cargarProductos();
                    }
                
                })
        })
                });
            
        
    }
cargarListas();