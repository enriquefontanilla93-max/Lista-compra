# Lista de la compra

Aplicación web para gestionar listas de la compra y los productos asociados a cada lista.

## Tecnologías utilizadas

* Node.js
* Express
* PostgreSQL
* Docker
* Git
* GitHub

## Instalación

### 1. Clonar el repositorio

Clonar el repositorio de GitHub:

```bash
git clone https://github.com/enriquefontanilla93-max/Lista-compra.git
```

Entrar en la carpeta del proyecto:

```bash
cd Lista-compra
```

### 2. Configurar las variables de entorno de Docker

Crear un archivo `.env` en la carpeta raíz del proyecto:

```text
POSTGRES_USER=admin
POSTGRES_PASSWORD=TU_CONTRASEÑA
POSTGRES_DB=lista_compra
```

Este archivo `.env` no se encuentra en GitHub porque contiene información que no debe compartirse.

### 3. Crear y arrancar PostgreSQL con Docker

Ejecutar:

```bash
docker compose -f postgres-compose.yml up -d
```

Comprobar que el contenedor está funcionando:

```bash
docker ps
```

El contenedor debe aparecer con el nombre:

```text
lista-compra-db
```

### 4. Restaurar la base de datos

El proyecto incluye una copia de seguridad de PostgreSQL:

```text
lista_compra_backup.sql
```

Para restaurarla en el contenedor:

```powershell
Get-Content .\lista_compra_backup.sql | docker exec -i lista-compra-db psql -U admin -d lista_compra
```

La copia contiene las tablas y los datos de la base de datos del proyecto.

### 5. Configurar las variables de entorno del backend

Crear un archivo `.env` dentro de la carpeta `backend`:

```text
DB_USER=admin
DB_PASSWORD=TU_CONTRASEÑA
DB_HOST=localhost
DB_PORT=5432
DB_NAME=lista_compra
```

La contraseña debe coincidir con la utilizada para PostgreSQL.

### 6. Instalar las dependencias del backend

Entrar en la carpeta `backend`:

```bash
cd backend
```

Instalar las dependencias:

```bash
npm install
```

### 7. Arrancar el servidor

Ejecutar:

```bash
node index.js
```

El servidor estará disponible en:

```text
http://localhost:3000
```

### 8. Probar la API

Algunas de las rutas disponibles son:

```text
GET    /listas
GET    /listas/:id
GET    /listas/:id/productos
POST   /listas/:id/productos
PUT    /productos/:id
DELETE /productos/:id
```

Las peticiones `POST` y `PUT` utilizan datos enviados en formato JSON.

## Base de datos

La aplicación utiliza PostgreSQL.

Las principales tablas son:

### listas

Contiene las listas de la compra.

### productos

Contiene los productos asociados a cada lista.

Cada producto pertenece a una lista mediante `lista_id`.

## Backup de la base de datos

El archivo `lista_compra_backup.sql` contiene una copia de la base de datos utilizada durante el desarrollo.
Hemos hecho una copia de el archivo anterior y la hemos llamado `lista_compra_backup_uft8.sql`ya que en algun momento se convirtio en uft16 y no era compatible para nuestro sistema, asi que, lo hemos convertido de nuevo en uft8.

Si se necesita volver a crear la base de datos en otro ordenador, primero se debe iniciar PostgreSQL mediante Docker y posteriormente restaurar este archivo.

## Git

Para guardar nuevos cambios:

```bash
git add .
git commit -m "Descripción de los cambios"
git push
```

Para obtener los últimos cambios desde GitHub:

```bash
git pull
```
