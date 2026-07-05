import jwt from "jsonwebtoken";

const verifyToken = (req, res, next) => {
  try {
    console.log("Headers:", req.headers);

    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "No Authorization Header",
      });
    }

    const token = authHeader.split(" ")[1];

    console.log("Authorization Header:", authHeader);
    console.log("Token:", JSON.stringify(token));
    console.log("Secret:", process.env.JWT_SECRET);

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("Decoded:", decoded);

    req.user = decoded;

    next();
  } catch (err) {
    console.log("========== JWT ERROR ==========");
    console.log(err);
    console.log("Error Name:", err.name);
    console.log("Error Message:", err.message);
    console.log("===============================");

    return res.status(401).json({
      success: false,
      message: err.message,
    });
  }
};

export default verifyToken;