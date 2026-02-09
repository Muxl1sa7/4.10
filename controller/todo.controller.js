const { v4 } = require("uuid");
const { read_file, write_file } = require("../API/file-system");

const getAllTodos = (req, res) => {
  try {
    const todos = read_file("todos.json");

    const myTodos = todos.filter((t) => t.userId === req.user.id);

    res.status(200).json(myTodos);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const addTodo = (req, res) => {
  try {
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({
        message: "title is required",
      });
    }

    const todos = read_file("todos.json");

    todos.push({
      id: v4(),
      userId: req.user.id,
      username: req.user.username,
      title,
      status: "active",
      createdAt: new Date().toISOString(),
    });

    write_file("todos.json", todos);

    res.status(201).json({
      message: "Todo added",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateTodo = (req, res) => {
  try {
    const { id } = req.params;
    const { title, status } = req.body;

    const todos = read_file("todos.json");

    const founded = todos.find((t) => t.id === id && t.userId === req.user.id);

    if (!founded) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }

    todos.forEach((t) => {
      if (t.id === id && t.userId === req.user.id) {
        t.title = title ? title : t.title;
        t.status = status ? status : t.status;
      }
    });

    write_file("todos.json", todos);

    res.status(200).json({
      message: "Todo updated",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteTodo = (req, res) => {
  try {
    const { id } = req.params;

    const todos = read_file("todos.json");

    const founded = todos.find((t) => t.id === id && t.userId === req.user.id);

    if (!founded) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }

    const filtered = todos.filter((t) => !(t.id === id && t.userId === req.user.id));

    write_file("todos.json", filtered);

    res.status(200).json({
      message: "Todo deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getAllTodos,
  addTodo,
  updateTodo,
  deleteTodo,
};
