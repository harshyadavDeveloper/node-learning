const express = require('express');
const userRoute = require('./routes/userRoutes');
require("dotenv").config();

const app = express();
const PORT = process.env.PORT;

app.use(express.json());

// define routes
app.use('/users', userRoute);

// localhost:3000/users




app.listen(PORT, () => {
    console.log("Server listening to port", PORT);
});