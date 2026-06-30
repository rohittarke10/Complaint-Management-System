const prisma = require("../config/prisma");

// Create Complaint
const createComplaint = async (data, userId) => {
    const complaint = await prisma.complaint.create({
        data: {
            title: data.title,
            description: data.description,
            category: data.category,
            priority: data.priority,
            location: data.location,
            createdById: userId
        }
    });

    return complaint;
};

// Get All Complaints
const getAllComplaints = async (user) => {

    if (user.role === "ADMIN") {

        return await prisma.complaint.findMany({
            include: {
                createdBy: true,
                assignedTo: true
            },
            orderBy: {
                createdAt: "desc"
            }
        });

    }

    return await prisma.complaint.findMany({
        where: {
            assignedToId: user.id
        },
        include: {
            createdBy: true,
            assignedTo: true
        },
        orderBy: {
            createdAt: "desc"
        }
    });

};

// Get Complaint By ID
const getComplaintById = async (id) => {

    return await prisma.complaint.findUnique({
        where: {
            id: Number(id)
        },
        include: {
            createdBy: true,
            assignedTo: true
        }
    });

};

// Assign Complaint
const assignComplaint = async (complaintId, workerId) => {

    return await prisma.complaint.update({
        where: {
            id: Number(complaintId)
        },
        data: {
            assignedToId: workerId
        }
    });

};

// Delete Complaint
const deleteComplaint = async (complaintId) => {

    const complaint = await prisma.complaint.findUnique({
        where: {
            id: Number(complaintId)
        }
    });

    if (!complaint) {
        throw new Error("Complaint not found");
    }

    await prisma.complaint.delete({
        where: {
            id: Number(complaintId)
        }
    });

    return true;

};

// Update Status
// Update Status
const updateStatus = async (complaintId, status, remarks) => {

    return await prisma.complaint.update({
        where: {
            id: Number(complaintId)
        },
        data: {
            status,
            remarks
        }
    });

};

const getDashboardStats = async () => {

    const total = await prisma.complaint.count();

    const pending = await prisma.complaint.count({
        where: {
            status: "PENDING"
        }
    });

    const inProgress = await prisma.complaint.count({
        where: {
            status: "IN_PROGRESS"
        }
    });

    const completed = await prisma.complaint.count({
        where: {
            status: "COMPLETED"
        }
    });

    const recentComplaints = await prisma.complaint.findMany({

        take: 5,

        orderBy: {
            createdAt: "desc"
        },

        include: {
            assignedTo: true
        }

    });

    return {
        stats: {
            total,
            pending,
            inProgress,
            completed
        },
        recentComplaints
    };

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