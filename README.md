
# backendLaptops

Taller de Servicios Web REST con Node.js y Express.

## Objetivo

Implementar servicios REST para crear, recuperar, listar,
actualizar y eliminar laptops de manera simulada.

## Tecnologías utilizadas

- Node.js
- Express
- JavaScript
- Postman

## Modelo de datos

Cada laptop contiene los atributos:

- id: número entero
- marca: cadena de texto
- procesador: cadena de texto
- memoria: cadena de texto
- disco: cadena de texto

## Endpoints

| Método | Endpoint | Descripción |
|---|---|---|
| POST | /laptops | Recibe una laptop y agrega un ID fijo |
| GET | /laptops/:id | Recupera una laptop por ID |
| GET | /laptops | Lista cinco laptops |
| PUT | /laptops/:id | Recibe y devuelve los datos de una laptop |
| DELETE | /laptops/:id | Responde HTTP 200 sin contenido |

## Ejecución

1. Instalar las dependencias:

   npm install

2. Iniciar el servidor:

   node index.js

3. Acceder a los endpoints desde Postman:

   http://localhost:3000

## Notas

Los servicios trabajan con datos simulados y no utilizan
una base de datos. El proyecto fue desarrollado como
práctica de servicios web REST.
