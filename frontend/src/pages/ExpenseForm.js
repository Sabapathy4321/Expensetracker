import React, { useState } from 'react';

function ExpenseForm({ addExpense }) {

    const [text, setText] = useState('');
    const [amount, setAmount] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!text.trim() || !amount || Number(amount) === 0) {
            return;
        }

        const success = await addExpense({
            text: text,
            amount: Number(amount)
        });

        if (success) {
            setText('');
            setAmount('');
        }
    };

    return (
        <div className='expense-card'>

            <h1>Expense Tracker</h1>

            <form
                className='expense-form'
                onSubmit={handleSubmit}
            >

                <label>Expense Description</label>

                <input
                    type='text'
                    placeholder='Enter your Expense Description...'
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    required
                />

                <label>Amount</label>

                <input
                    type='number'
                    step='any'
                    placeholder='Expense (-ve), Income (+ve)'
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                />

                <button type='submit'>
                    Add Expense
                </button>

            </form>

        </div>
    );
}

export default ExpenseForm;