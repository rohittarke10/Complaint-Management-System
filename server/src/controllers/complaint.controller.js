const complaintService = require("../services/complaint.service");

// Create Complaint
const createComplaint = async (req, res) => {

    try {

        const complaint = await complaintService.createComplaint(
            req.body,
            req.user.id
        );

        res.status(201).json({
            success: true,
            message: "Complaint created successfully",
            complaint
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};

// Get All Complaints
const getAllComplaints = async (req, res) => {

    try {

        const complaints = await complaintService.getAllComplaints(req.user);

        res.status(200).json({
            success: true,
            complaints
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Get Complaint By ID
const getComplaintById = async (req, res) => {

    try {

        const complaint = await complaintService.getComplaintById(req.params.id);

        if (!complaint) {

            return res.status(404).json({
                success: false,
                message: "Complaint not found"
            });

        }

        res.status(200).json({
            success: true,
            complaint
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Assign Complaint
const assignComplaint = async (req, res) => {

    try {

        const complaint = await complaintService.assignComplaint(
            req.params.id,
            req.body.workerId
        );

        res.status(200).json({
            success: true,
            complaint
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};

// Update Status
// Update Status
const updateStatus = async (req, res) => {

    try {

        const complaint = await complaintService.updateStatus(
            req.params.id,
            req.body.status,
            req.body.remarks
        );

        res.status(200).json({
            success: true,
            complaint
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};

const getDashboardStats = async (req, res) => {

    try {

        const dashboard = await complaintService.getDashboardStats();

        res.status(200).json({
            success: true,
            ...dashboard
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Delete Complaint
const deleteComplaint = async (req, res) => {

    try {

        await complaintService.deleteComplaint(req.params.id);

        res.status(200).json({
            success: true,
            message: "Complaint deleted successfully"
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    createComplaint,
    getAllComplaints,
    getComplaintById,
    assignComplaint,
    updateStatus,
    getDashboardStats,
    deleteComplaint
};