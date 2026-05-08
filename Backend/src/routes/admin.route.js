const express = require("express");
const adminControllers = require("../controllers/admin.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const router = express.Router();

router.post("/admin-login",adminControllers.adminLogin);
router.post("/update-password",authMiddleware,adminControllers.updatePassword);

module.exports = router;