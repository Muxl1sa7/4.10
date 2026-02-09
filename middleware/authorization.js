const jwt = require("jsonwebtoken");

module.exports = async function (req, res, next) {
  try {
    const authorization = req.headers.authorization;

    if (!authorization) {
      return res.status(401).json({
        message: "Token not found",
      });
    }

    const changeToken = authorization.split(" ");
    const bearer = changeToken[0];
    const token = changeToken[1];

    if (bearer !== "Bearer" || !token) {
      return res.status(401).json({
        message: "Invalid token",
      });
    }

    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    req.user = decoded;

    next();
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
