const authService = require("../services/auth.service");

const register = async (req, res) => {

    try {

        const user = await authService.register(req.body);

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            user
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};

const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        const data = await authService.login(email, password);

        res.status(200).json(data);

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    register,
    login
};