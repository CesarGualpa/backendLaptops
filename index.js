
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

// Iniciar el servidor
app.listen(PUERTO, () => {
    console.log("Servidor iniciado en el puerto " + PUERTO);
});
