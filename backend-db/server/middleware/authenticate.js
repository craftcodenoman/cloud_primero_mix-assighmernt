// import jwt from "jsonwebtoken";

// export const authenticateMiddleware = (req, res, next) => {
//   const authHeader = req.headers["authorization"];
//   const token = authHeader && authHeader.split(" ")[1];
//   if (!token) return res.status(401).json({ message: "Not authenticated" });

//   try {
//     const payload = jwt.verify(token, process.env.JWT_SECRET);
//     req.userId = payload.id;
//     next();
//   } catch (err) {
//     return res.status(401).json({ message: "Invalid token" });
//   }
// };
