import jwt from "jsonwebtoken";
import User from "../models/User.js";

const auth = async (req, res, next) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "");
    if (!token) {
      return res
        .status(401)
        .json({ pesan: "Token tidak ditemukan, akses ditolak!" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(404).json({ pesan: "Pengguna tidak ditemukan!" });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ pesan: "Token tidak valid atau sudah kadaluarsa!" });
  }
};

export default auth;
