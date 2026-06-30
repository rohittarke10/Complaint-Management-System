const workerService = require("../services/worker.service");

const getAllWorkers = async (req, res) => {

    try {

        const workers = await workerService.getAllWorkers();

        res.json({
            success: true,
            workers
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    getAllWorkers
};