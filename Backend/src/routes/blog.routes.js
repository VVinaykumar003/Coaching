const express = require("express");
const blogController = require("../controllers/blog.controller");
const router = express.Router();
const upload = require("../config/multer");
const authMiddleware = require("../middlewares/auth.middleware");

router.post("/add-blog",authMiddleware,upload.single("coverImage"),blogController.addBlog);
router.get("/get-all-blogs",blogController.getAllBlogs)
router.delete("/delete-blog/:id",blogController.deleteBlogs);
router.patch("/update-blog/:id",blogController.updateBlog); 

module.exports = router;