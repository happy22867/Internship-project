const express = require("express");
const router = express.Router();


const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
} = require("../controller/taskController");

router.post("/", createTask);       
router.get("/", getTasks);          
router.put("/:id", updateTask);     
router.delete("/:id", deleteTask); 
router.get("/:id", getTaskById); 

module.exports = router;
