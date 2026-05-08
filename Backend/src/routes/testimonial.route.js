const express = require("express");
const testimonialControllers = require("../controllers/testimonial.controller");
const router = express.Router();
const upload = require("../config/multer");
const authMiddleware = require("../middlewares/auth.middleware")

router.post("/add-testimonial",upload.single("image"),testimonialControllers.addTestimonial);
router.get("/all-testimonials",testimonialControllers.getTestimonial);
router.delete("/delete-testimonial/:id",testimonialControllers.deleteTestimonial);
// ✅ FIX: Added upload.single("image") middleware here
router.patch("/update-testimonial/:id", authMiddleware, upload.single("image"), testimonialControllers.updateTestimonial);

module.exports = router