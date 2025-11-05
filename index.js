// const calculator=require('./calculator');

// console.log('Calculator Module Loaded');
// console.log(calculator);

// const addResult=calculator.add(5,10);
// const subtractResult=calculator.subtract(10,3);

// console.log('Addition Result:', addResult);
// console.log('Subtraction Result:', subtractResult);

const express = require("express");
const app = express();
const config = require("./src/Config/config");
const db = require("./src/Config/db");

// use cors
const cors = require("cors");
app.use(cors());

// middleware to parse JSON request bodies
app.use(express.json());

// database connection
db.connect();

// routes
const authRoutes = require("./src/Routes/authRoutes");
const postRoutes = require("./src/Routes/postRoutes");

app.use("/api/auth/v1", authRoutes);
// app.use("/api/posts/v1", postRoutes);

const port = config.PORT;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});