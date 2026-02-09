const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRouter = require("./router/auth.routes");
const todoRouter = require("./router/todo.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("index");
});

app.use(authRouter);
app.use(todoRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server is running at: http://localhost:" + PORT);
});
