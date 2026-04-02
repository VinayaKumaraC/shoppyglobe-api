/**
 * Protect routes using JWT
 */
const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {
    let token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    // ✅ Handle both formats
    if (token.startsWith("Bearer ")) {
      token = token.replace("Bearer ", "");
    }

    const decoded = jwt.verify(token.trim(), process.env.JWT_SECRET);

    req.user = decoded.id;

    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
};