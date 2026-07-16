const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        project: "VALBOTIA SCOUT",
        version: "0.1.0",
        status: "ONLINE",
        message: "API funcionando correctamente 🚀"
    });
});

const PORT = 3001;

app.listen(PORT, () => {
    console.log(`🚀 Scout API escuchando en http://localhost:${PORT}`);
});