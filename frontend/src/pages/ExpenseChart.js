import React from 'react';

import {
    PieChart,
    Pie,
    Cell,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts';

function ExpenseChart({ expenses }) {

    const income = expenses
        .filter(item => Number(item.amount) > 0)
        .reduce((total, item) =>
            total + Number(item.amount), 0);

    const expense = expenses
        .filter(item => Number(item.amount) < 0)
        .reduce((total, item) =>
            total + Math.abs(Number(item.amount)), 0);

    const data = [
        { name: 'Income', value: income },
        { name: 'Expense', value: expense }
    ];

    const COLORS = ['#16a34a', '#dc2626'];

    return (
        <div className='chart-container'>

            <h2>Financial Overview</h2>

            <h3>Income vs Expense</h3>

            {income === 0 && expense === 0 ? (
                <p>No transactions available</p>
            ) : (
                <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                        <Pie
                            data={data}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            innerRadius={50}
                            outerRadius={85}
                        >
                            {data.map((entry, index) => (
                                <Cell
                                    key={entry.name}
                                    fill={COLORS[index]}
                                />
                            ))}
                        </Pie>

                        <Tooltip />
                        <Legend />

                    </PieChart>
                </ResponsiveContainer>
            )}

            <h3>Income and Expense Comparison</h3>

            <ResponsiveContainer width="100%" height={250}>

                <BarChart data={data}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="name" />

                    <YAxis />

                    <Tooltip />

                    <Bar dataKey="value" name="Amount">
                        {data.map((entry, index) => (
                            <Cell
                                key={entry.name}
                                fill={COLORS[index]}
                            />
                        ))}
                    </Bar>

                </BarChart>

            </ResponsiveContainer>

        </div>
    );
}

export default ExpenseChart;