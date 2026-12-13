import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { APIUrl, handleError, handleSuccess } from '../utils';
import { ToastContainer } from 'react-toastify';
import ExpensesTable from './ExpenseTable';
import ExpenseForm from './ExpenseForm';
import './Home.css';
import ExpenseDetails from './ExpenseDetails';
import ExpenseChart from './ExpenseChart';
import MessageDetector from './MessageDetector';

function Home() {
    const [loggedInUser, setLoggedInUser] = useState('');
    const [expenses, setExpenses] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        setLoggedInUser(localStorage.getItem('loggedInUser'));
    }, []);

    // Logout function
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('loggedInUser');

        handleSuccess('User Loggedout');

        setTimeout(() => {
            navigate('/login');
        }, 1000);
    };

    // Fetch expenses function
    const fetchExpenses = async () => {
        try {
            const url = `${APIUrl}/expenses`;

            const response = await fetch(url, {
                headers: {
                    'Authorization': localStorage.getItem('token')
                }
            });

            const result = await response.json();

            if (!response.ok) {
                handleError(result.message);
                return;
            }

            console.log(result.data);
            setExpenses(result.data || []);

        } catch (err) {
            handleError(err.message);
        }
    };

    useEffect(() => {
        fetchExpenses();
    }, []);

    // Delete expense function
    const deleteExpense = async (expenseId) => {
        try {
            const url = `${APIUrl}/expenses/${expenseId}`;

            const response = await fetch(url, {
                method: 'DELETE',
                headers: {
                    'Authorization': localStorage.getItem('token')
                }
            });

            const result = await response.json();

            if (response.ok) {
                handleSuccess(result.message);
                fetchExpenses();
            } else {
                handleError(result.message);
            }

        } catch (err) {
            handleError(err.message);
        }
    };

    // Add expense function
    const addExpense = async (expense) => {
        try {
            const url = `${APIUrl}/expenses`;

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': localStorage.getItem('token')
                },
                body: JSON.stringify(expense)
            });

            const result = await response.json();

            if (response.ok) {
                handleSuccess(result.message);
                fetchExpenses();
                return true;
            } else {
                handleError(result.message);
                return false;
            }

        } catch (err) {
            handleError(err.message);
            return false;
        }
    };

    return (
    <div className="dashboard">

        <aside className="sidebar">

            <h2>Expense Tracker</h2>

            <nav>
                <a href="#dashboard">Dashboard</a>
                <a href="#transactions">Transactions</a>
                <a href="#analytics">Analytics</a>

                <button onClick={handleLogout}>
                    Logout
                </button>
            </nav>

        </aside>

        <main className="dashboard-main" id="dashboard">

            <header className="dashboard-header">
                <h1>Financial Dashboard</h1>
                <p>Welcome, {loggedInUser}</p>
            </header>

            <ExpenseDetails expenses={expenses} />
            <MessageDetector addExpense={addExpense} />

            <div className="dashboard-grid">

                <div className="form-section">
                    <ExpenseForm addExpense={addExpense} />
                </div>

                <div className="analytics-section" id="analytics">
                    <ExpenseChart expenses={expenses} />
                </div>

            </div>

            <div className="transaction-section" id="transactions">

                <h2>Recent Transactions</h2>

                <ExpensesTable
                    expenses={expenses}
                    deleteExpense={deleteExpense}
                />

            </div>

            <ToastContainer />

        </main>

    </div>
);
}

export default Home;