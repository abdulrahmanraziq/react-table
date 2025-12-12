import express from "express";
import tableController from "../controller/table.js"
const router = express.Router();

router.get("/getTableData", tableController.getTableData);

export default router;
