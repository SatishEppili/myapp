const express = require('express');
const mongoose = require('mongoose');
const app = express();

const port = 3000;
const mongoURL = process.env.MONGO_URL || "mongodb://mongo:27017/mydb";

mongoose.connect(mongoURL)
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.log("Mongo error", err));

app.get("/", (req, res) => res.send("Hello from Backend!"));

app.listen(port, () => console.log(`Server running on port ${port}`));
