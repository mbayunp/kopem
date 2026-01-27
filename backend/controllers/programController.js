import Program from "../models/Program.js";

export const getProgramsCount = async (req, res) => {
  try {
    const count = await Program.count();
    res.json({ count });
  } catch (err) {
    res.status(500).json({ message: "DB Error", error: err });
  }
};
