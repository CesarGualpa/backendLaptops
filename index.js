
const express = require("express");

const app = express();

const PUERTO = 3000;

app.listen(PUERTO, () => {
    console.log("Servidor iniciado en el puerto " + PUERTO);
});
