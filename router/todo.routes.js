const { Router
} = require("express");
const authorization = require("../middleware/authorization");
const { getAllTodos, addTodo, updateTodo, deleteTodo
} = require("../controller/todo.controller");

const todoRouter = Router();

todoRouter.get("/todos", authorization, getAllTodos);
todoRouter.post("/todos", authorization, addTodo);
todoRouter.put("/todos/:id", authorization, updateTodo);
todoRouter.delete("/todos/:id", authorization, deleteTodo);

module.exports = todoRouter;
