const prisma = require("../config/prisma");

const getAllWorkers = async () => {

    return await prisma.user.findMany({

        where: {
            role: "WORKER"
        },

        select: {
            id: true,
            name: true,
            email: true
        }

    });

};

module.exports = {
    getAllWorkers
};