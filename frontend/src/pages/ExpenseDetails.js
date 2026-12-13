import React from 'react';

function ExpenseDetails({ expenses }) {

    const income = expenses
        .filter(item => Number(item.amount) > 0)
        .reduce((total, item) =>
            total + Number(item.amount), 0);

    const expense = expenses
        .filter(item => Number(item.amount) < 0)
        .reduce((total, item) =>
            total + Math.abs(Number(item.amount)), 0);

    const balance = income - expense;

    return (
        <div className="summary-cards">

            <div className="summary-card balance-card">
                <p>Total Balance</p>
                <h2>₹{balance.toLocaleString('en-IN')}</h2>
            </div>

            <div className="summary-card income-card">
                <p>Total Income</p>
                <h2>₹{income.toLocaleString('en-IN')}</h2>
            </div>

            <div className="summary-card spending-card">
                <p>Total Expense</p>
                <h2>₹{expense.toLocaleString('en-IN')}</h2>
            </div>

        </div>
    );
}

export default ExpenseDetails;