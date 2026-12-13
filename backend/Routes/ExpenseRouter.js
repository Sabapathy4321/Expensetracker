const router = require('express').Router();

const { fetchExpenses, addExpenses, deleteExpenses } = require('../Controllers/ExpenseController');

// Fetch all the expenses of user based on user_id
router.get('/', fetchExpenses);

router.post('/', addExpenses);

router.delete('/:expenseId', deleteExpenses);

module.exports = router;
