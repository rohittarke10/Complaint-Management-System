const express = require("express");

const router = express.Router();

const complaintController = require("../controllers/complaint.controller");

const authenticate = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");

// Create Complaint
router.post(
    "/",
    authenticate,
    authorize("ADMIN"),
    complaintController.createComplaint
);

// Get All Complaints
router.get(
    "/",
    authenticate,
    authorize("ADMIN", "WORKER"),
    complaintController.getAllComplaints
);

// Get Complaint By ID
router.get(
    "/:id",
    authenticate,
    authorize("ADMIN", "WORKER"),
    complaintController.getComplaintById
);

// Assign Complaint
router.patch(
    "/:id/assign",
    authenticate,
    authorize("ADMIN"),
    complaintController.assignComplaint
);

// Update Complaint Status
router.patch(
    "/:id/status",
    authenticate,
    authorize("WORKER"),
    complaintController.updateStatus
);


router.get(
    "/dashboard/stats",
    authenticate,
    authorize("ADMIN"),
    complaintController.getDashboardStats
);

// Delete Complaint
router.delete(
    "/:id",
    authenticate,
    authorize("ADMIN"),
    complaintController.deleteComplaint
);

module.exports = router;