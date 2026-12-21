import express from "express";

import {
    registerStudent,
    loginStudent,
    getStudents,
    getStudent,
    addStudent,
    updateStudent,
    patchStudent,
    deleteStudent
} from "../controllers/sControlers.js";

import myMiddleware from "../middleware/myMiddleware.js";

const router = express.Router();


router.post("/register", myMiddleware, registerStudent);
router.post("/login", loginStudent);


router.get("/students", getStudents);
router.get("/students/:id", getStudent);
router.post("/students", addStudent);
router.put("/students/:id", updateStudent);
router.patch("/students/:id", patchStudent);
router.delete("/students/:id", deleteStudent);

export default router;