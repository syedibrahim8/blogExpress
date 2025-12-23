import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

function authMiddleware(req, res, next) {
  try {
    let token = req.headers.authorization?.split(" ")[1];
    if (!token)
      return res.status(400).json({ msg: "Invalid token or Login again" });
    let decode = jwt.verify(token, process.env.SEC_KEY);
    req.user = decode;
    next();
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: error });
  }
}

export default authMiddleware;
