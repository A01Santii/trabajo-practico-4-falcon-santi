import express from "express";
import sequelize from "./src/config/database.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("API de películas funcionando");
});

sequelize.authenticate()
    .then(() => {
        console.log("Conexión a la base de datos establecida correctamente.");

        app.listen(3000, () => {
            console.log("Servidor ejecutándose en el puerto 3000");
        });
    })
    .catch((error) => {
        console.error("Error al conectar con la base de datos:", error);
    });