const UserModel = require("../Models/User");

const addExpenses = async (req, res) => {
    const body = req.body;

    try {
        const { _id } = req.user;
        console.log(body, _id);

        const userData = await UserModel.findByIdAndUpdate(
            _id,
            {
                $push: { expenses: body }
            },
            { new: true, runValidators: true }
        );

        if (!userData) {
            return res.status(404).json({
                message: "User not found",
                success: false
            });
        }

        return res.status(200).json({
            message: "Expense added successfully",
            success: true,
            data: userData.expenses
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Something went wrong",
            success: false
        });
    }
};

const fetchExpenses = async (req, res) => {
    try {
        const { _id } = req.user;

        const userData = await UserModel.findById(_id)
            .select("expenses");

        if (!userData) {
            return res.status(404).json({
                message: "User not found",
                success: false
            });
        }

        return res.status(200).json({
            message: "Expenses fetched successfully",
            success: true,
            data: userData.expenses
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Something went wrong",
            success: false
        });
    }
};

const deleteExpenses = async (req, res) => {
    try {
        const { _id } = req.user;
        const { expenseId } = req.params;

        const userData = await UserModel.findOneAndUpdate(
            { _id, "expenses._id": expenseId },
            {
                $pull: {
                    expenses: { _id: expenseId }
                }
            },
            { new: true }
        );

        if (!userData) {
            return res.status(404).json({
                message: "Expense not found",
                success: false
            });
        }

        return res.status(200).json({
            message: "Expense deleted successfully",
            success: true,
            data: userData.expenses
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Something went wrong",
            success: false
        });
    }
};

module.exports = {
    addExpenses,
    fetchExpenses,
    deleteExpenses
};