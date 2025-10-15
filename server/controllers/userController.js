// controllers/userController.js
import db from "../config/db.js";

export const getUsers = (req, res) => {
  db.query("SELECT * FROM users", (err, results) => {
    if (err) return res.status(500).json({ message: "DB Error", error: err });
    res.json(results);
  });
};
