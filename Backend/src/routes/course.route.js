const express = require("express");
const courseController = require("../controllers/course.controller");
const router = express.Router();
const upload = require("../config/multer");
const authMiddleware = require("../middlewares/auth.middleware");


router.post("/add-course",authMiddleware,upload.single("thumbnail"),courseController.addCourse);
router.get("/get-all-courses",courseController.getAllCourses);
router.delete("/delete-course/:id", authMiddleware, courseController.deleteCourse);
router.patch("/update-course/:id", authMiddleware, upload.single("thumbnail"), courseController.updateCourse);


module.exports = router;