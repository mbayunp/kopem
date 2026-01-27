import db from "../config/db.js";
import Program from "../models/Program.js";

const programs = [
  { name: "Program A", description: "Deskripsi A" },
  { name: "Program B", description: "Deskripsi B" },
];

const seedPrograms = async () => {
  try {
    await db.sync({ force: true }); // opsional, sesuaikan
    await Program.bulkCreate(programs);
    console.log("Programs seeded!");
    process.exit(0);
  } catch (err) {
    console.error("Error seeding programs:", err);
    process.exit(1);
  }
};

seedPrograms();
