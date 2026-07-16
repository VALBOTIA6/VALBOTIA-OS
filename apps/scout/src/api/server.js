const express = require("express");
const analyzeWebsite = require("../services/webAnalyzer");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        project: "VALBOTIA SCOUT",
        version: "0.2.0",
        status: "ONLINE"
    });
});

app.post("/analyze", async (req, res) => {

    const { url } = req.body;

    if (!url) {
        return res.status(400).json({
            error: "Debe indicar una URL."
        });
    }

    const result = await analyzeWebsite(url);

    res.json(result);

});

app.listen(3001, () => {
    console.log("🚀 Scout API ejecutándose en puerto 3001");
});