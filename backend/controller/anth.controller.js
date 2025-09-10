const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model"); // Adjust the path as needed

// Extract user ID from JWT token in cookies
const getUserFromToken = (req) => {
  const token =
  req.cookies["__Secure-next-auth.session-token"] || req.cookies["next-auth.session-token"];

  if (!token) return null;

  try {
    return jwt.verify(token, process.env.JWT_SECRET_TOKEN);
  } catch (err) {
    console.error("JWT verification failed:", err.message);
    return null;
  }
};

// Get user details using Sequelize
const getMe = async (req, res) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ user: null, error: "Authorization token missing" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_TOKEN);

    const user = await userModel.findOne({
      where: { id: decoded.id },
      attributes: [
        "id",
        "name",
        "email",
        "phone",
        "bio",
        "role",
        "createdAt",
        "updatedAt",
      ],
    });

    if (!user) {
      return res.status(404).json({ user: null });
    }

    return res.status(200).json({ user });
  } catch (err) {
    console.error("JWT verification error:", err.message);
    return res.status(401).json({ user: null, error: "Invalid or expired token controller" });
  }
};

module.exports = { getMe };
