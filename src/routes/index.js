import express from "express";
import tableRoutes from "./table.js"
const router = express.Router();

router.get("/", (req, res) => {
  res.send(`<h1>Welcome to React Table</h1>`);
});

router.use("/table", tableRoutes);

export default router;
