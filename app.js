const http = require("http");
const express = require("express");
const mongodb = require("mongoose");
const dbconnection = require("./config/db.json");
const userRout = require("./routes/userRoutes");

try {
  mongodb.connect(dbconnection.url, console.log("database connected"));
} catch (err) {
  console.log(err);
}

const app = express();
app.use(express.json());
app.use("/user", userRout);
const server = http.createServer(app, console.log("server is run"));
server.listen(3000);
