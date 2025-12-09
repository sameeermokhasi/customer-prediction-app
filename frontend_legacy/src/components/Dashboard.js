// frontend/src/components/Dashboard.js

import React, { useMemo } from 'react';
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts';

function Dashboard({ historyData }) {

    // This function reformats our data for the pie chart
    // It only re-runs if the historyData changes
    const chartData = useMemo(() => {
        const buyCount = historyData.filter(item => item.prediction === true).length;
        const noBuyCount = historyData.filter(item => item.prediction === false).length;
        
        return [
            { name: 'Will Buy', value: buyCount },
            { name: 'Will Not Buy', value: noBuyCount },
        ];
    }, [historyData]);

    const COLORS = ['#00C49F', '#FF8042']; // Green for Buy, Orange for No Buy

    return (
        <div className="dashboard-container">
            <h2>📊 Prediction History Dashboard</h2>
            
            {/* This is the conditional part: */}
            {historyData.length === 0 ? (
                
                // 1. If history is empty, show this:
                <p>No prediction history yet. Submit the form to see data!</p>

            ) : (

                // 2. If history has data, show this:
                // We must set width and height on the container
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie
                            data={chartData}
                            dataKey="value"
                            cx="50%"
                            cy="50%"
                            outerRadius={100}
                            fill="#8884d8"
                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        >
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
                
            )} 
            {/* The conditional part ends here */}

        </div>
    );
}

export default Dashboard;