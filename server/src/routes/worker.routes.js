const express = require("express");

const router = express.Router();

const authenticate = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");

const workerController = require("../controllers/worker.controller");

router.get(
    "/",
    authenticate,
    authorize("ADMIN"),
    workerController.getAllWorkers
);

module.exports = router;