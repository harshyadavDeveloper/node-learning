const express = require('express');
require("dotenv").config();

const app = express();
const PORT = process.env.PORT;

app.get("/", (req, res) => {
    res.send("Helloo world from expres!!");
})


app.listen(PORT, () => {
    console.log("Server listening to port", PORT);
});