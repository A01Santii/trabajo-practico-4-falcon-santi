import express from "express";
import sequelize from "./src/config/database.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("API de películas funcionando");
});

sequelize.authenticate()
    .then(async () => {

        console.log("Conexión a la base de datos establecida correctamente.");

        await sequelize.sync();

        console.log("Tabla creada correctamente.");

        app.listen(3000, () => {
            console.log("Servidor ejecutándose en el puerto 3000");
        });

    })