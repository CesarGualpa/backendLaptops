
const express = require("express");

const app = express();

const PUERTO = 3000;

// Permitir recibir datos en formato JSON
app.use(express.json());

// Servicio POST: Crear una laptop
app.post("/laptops", (req, res) => {

    // Recuperar los datos enviados desde Postman
    const laptop = req.body;

    // Mostrar los datos recibidos en la terminal
    console.log("Laptop recibida:", laptop);

    // Agregar un identificador fijo
    const laptopCreada = {
        id: 100,
        ...laptop
    };

    // Devolver la laptop en formato JSON
    res.json(laptopCreada);
});

 // Servicio GET: Recuperar una laptop por ID
app.get("/laptops/:id", (req, res) => {

    // Recuperar el ID recibido en la URL
    const id = parseInt(req.params.id);

    // Crear una laptop con información fija
    const laptop = {
        id: id,
        marca: "HP",
        procesador: "Intel Core i7",
        memoria: "16 GB",
        disco: "512 GB SSD"
    };

    // Devolver el objeto en formato JSON
    res.json(laptop);
});

// Servicio GET: Recuperar todas las laptops
app.get("/laptops", (req, res) => {

    // Arreglo con cinco laptops
    const laptops = [
        {
            id: 100,
            marca: "Lenovo",
            procesador: "Intel Core i5",
            memoria: "16 GB",
            disco: "1 TB"
        },
        {
            id: 101,
            marca: "HP",
            procesador: "Intel Core i7",
            memoria: "8 GB",
            disco: "512 GB SSD"
        },
        {
            id: 102,
            marca: "Dell",
            procesador: "Intel Core i3",
            memoria: "8 GB",
            disco: "256 GB SSD"
        },
        {
            id: 103,
            marca: "Asus",
            procesador: "AMD Ryzen 5",
            memoria: "16 GB",
            disco: "512 GB SSD"
        },
        {
            id: 104,
            marca: "Acer",
            procesador: "AMD Ryzen 7",
            memoria: "32 GB",
            disco: "1 TB SSD"
        }
    ];

    // Devolver el arreglo en formato JSON
    res.json(laptops);
});

// Servicio PUT: Actualizar una laptop
app.put("/laptops/:id", (req, res) => {

    // Recuperar el ID recibido desde la URL
    const id = parseInt(req.params.id);

    // Mostrar el ID en la consola
    console.log("ID de laptop a actualizar:", id);

    // Recuperar el objeto JSON enviado en el Body
    const laptop = req.body;

    // Devolver el mismo objeto recibido
    res.json(laptop);
});

// Servicio DELETE: Eliminar una laptop
app.delete("/laptops/:id", (req, res) => {

    // Recuperar el ID recibido desde la URL
    const id = parseInt(req.params.id);

    // Mostrar el ID en la consola
    console.log("ID de laptop a eliminar:", id);

    // Responder HTTP 200 sin contenido
    res.status(200).end();
});

// Iniciar el servidor
app.listen(PUERTO, () => {
    console.log("Servidor iniciado en el puerto " + PUERTO);
});
