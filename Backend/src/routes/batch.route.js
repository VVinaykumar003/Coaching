const express = require("express");
const batchControllers = require("../controllers/batch.controller");
const router = express.Router();

router.post("/add-batch",batchControllers.addBatch);
router.get("/get-all-batch",batchControllers.getAllBatch);

module.exports = router;