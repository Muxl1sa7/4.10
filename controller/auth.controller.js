const { v4 } = require("uuid");
const { read_file, write_file } = require("../API/file-system");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        message: "username, email, password are required",
      });
    }

    const users = read_file("users.json");

    const foundedUser = users.find((u) => u.email === email);
    if (foundedUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hash = await bcrypt.hash(password, 12);

    users.push({
      id: v4(),
      username,
      email,
      password: hash,
    });

    write_file("users.json", users);

    res.status(201).json({
      message: "Registered",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "email, password are required",
      });
    }

    const users = read_file("users.json");

    const foundedUser = users.find((u) => u.email === email);
    if (!foundedUser) {
      return res.status(400).json({
        message: "User not found",
      });
    }

    const check = await bcrypt.compare(password, foundedUser.password);

    if (!check) {
      return res.status(401).json({
        message: "Wrong password",
      });
    }

    const payload = {
      id: foundedUser.id,
      username: foundedUser.username,
      email: foundedUser.email,
    };

    const token = jwt.sign(payload, process.env.SECRET_KEY, { expiresIn: "3h" });

    res.status(200).json({
      message: "Success",
      token,
      user: payload,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  register,
  login,
};
