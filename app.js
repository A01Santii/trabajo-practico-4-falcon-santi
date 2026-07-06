import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("API de películas funcionando");
});

app.listen(3000, () => {
    console.log("Servidor ejecutándose en http://localhost:3000");
});