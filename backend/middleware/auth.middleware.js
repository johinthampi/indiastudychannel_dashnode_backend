const { verifyToken } = require("../utils/verifyToken");
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const adminModel = require("../models/admin.model");

// const userAuth = async (req, res, next) => {
//   try {
//     if (req?.headers?.authorization) {
//       const token = req?.headers?.authorization?.split(" ")?.pop();

//       if (token == null || token == undefined || token == "") {
//         return res.status(401).json({ err: "UnAuthorized Acess" });
//       } else {
//         const id = jwt.verify(token, process.env.JWT_SECRET_TOKEN);
//         const findUser = await userModel.findByPk(id, {
//           attributes: ["name", "email", "id", "bio"],
//         });
//         if (!findUser) {
//           return res.status(401).json({ err: "UnAuthorized Acess" });
//         }
//         req.user = findUser.dataValues;
//         next();
//       }
//     } else {
//       return res.status(401).json({ err: "UnAuthorized Acess" });
//     }
//   } catch (error) {
//     res.status(500).json({ err: error });
//   }
// };

const userAuth = async (req, res, next) => {
console.log(req);

  try {
    // Check for Authorization header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ err: "Authorization token required" });
    }

    // Extract token
    const token = authHeader.split(" ")[1];
    console.log("token:",token);
    
    if (!token) {
      return res.status(401).json({ err: "Invalid token format" });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET_TOKEN);
    console.log("Decoded JWT payload1:", decoded);
    if (!decoded || !decoded.id) {
      return res.status(401).json({ err: "Invalid or expired token" });
    }
    //console.log("Decoded JWT payload2:", decoded);

    // Find user
    const findUser = await userModel.findByPk(decoded.id, {
      attributes: ["name", "email", "id", "bio"],
    });
    
    if (!findUser) {
      return res.status(401).json({ err: "User not found" });
    }

    // Attach user to request
    req.user = findUser.dataValues;
    next();

  } catch (error) {
    console.error("Authentication error:", error.message);
    
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({ err: "Invalid token" });
    }
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ err: "Token expired" });
    }
    
    res.status(500).json({ err: "Authentication failed" });
  }
};


// const adminAuth = async (req, res, next) => {
//   try {
//     if (req?.cookies?.admin) {
//       const id = jwt.verify(req?.cookies?.admin, process.env.JWT_SECRET_TOKEN);
//       const findAdmin = await userModel.findOne({
//         where: {
//           id: id,
//           role: "admin",
//         },

//         attributes: ["name", "email", "id"],
//       });
//       if (!findAdmin) {
//         // return res.status(401).json({ err: "UnAuthorized Acess" });
//         res.redirect("/admin/login");
//       }
//       req.user = findAdmin.dataValues;
//       console.log(req.user);
//       next();
//       // }
//     } else {
//       console.log("Cookies:", req.cookies);

//       // return res.status(401).json({ err: "UnAuthorized Acess" });
//       console.log("working");
//       return res.redirect("/admin/login");
//     }
//   } catch (error) {
//     res.status(500).json({ err: error.message });
//   }
// };

const adminAuth = async (req, res, next) => {
  try {
    // Get token from Authorization header (e.g., "Bearer <token>")
    const authHeader = req.headers.authorization;
    const tokenFromHeader =
      authHeader && authHeader.startsWith("Bearer ")
        ? authHeader.split(" ")[1]
        : null;

    // Get token from admin cookie (optional fallback)
    const tokenFromCookie = req.cookies?.admin;

    // Use header token if available, otherwise fallback to cookie
    const token = tokenFromHeader || tokenFromCookie;

    if (!token) {
      console.log(
        "No token provided - Headers:",
        req.headers,
        "Cookies:",
        req.cookies
      );
      return res.status(401).json({ err: "Unauthorized: No token provided" });
    }

    // Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET_TOKEN);
    const adminId = decoded; // Assuming the token payload is just the user ID (adjust if it includes more)

    // Fetch admin user from database
    const findAdmin = await userModel.findOne({
      where: {
        id: adminId,
        role: "admin",
      },
      attributes: ["id", "name", "email"],
    });

    if (!findAdmin) {
      console.log("Admin not found for token:", token);
      return res.status(401).json({ err: "Unauthorized: Invalid token" });
    }

    // Attach user data to request
    req.user = findAdmin.dataValues;
    console.log("Authenticated User:", req.user);

    next(); // Proceed to the route handler
  } catch (error) {
    console.error("Token Verification Error:", error.message);
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({ err: "Unauthorized: Invalid token" });
    } else if (error.name === "TokenExpiredError") {
      return res.status(401).json({ err: "Unauthorized: Token expired" });
    }
    return res.status(500).json({ err: "Server error during authentication" });
  }
};

module.exports = { userAuth, adminAuth };
