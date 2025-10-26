// frontend/src/App.js

import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import PredictionForm from './components/PredictionForm';
import Dashboard from './components/Dashboard';
import './App.css';

// The URL for our Python backend's /history endpoint
const HISTORY_API_URL = 'http://localhost:5001/history';

function App() {
    // State to hold all the dashboard data
    const [historyData, setHistoryData] = useState([]);
    
    // Function to fetch history data from our Python server
    // 'useCallback' means it won't be recreated on every render
    const fetchHistory = useCallback(async () => {
        try {
            console.log("Fetching history...");
            const response = await axios.get(HISTORY_API_URL);
            setHistoryData(response.data);
            console.log("History fetched:", response.data);
        } catch (err) {
            console.error("Error fetching history:", err);
        }
    }, []);

    // This 'useEffect' runs ONCE when the page first loads
    // It fetches the initial data for the dashboard
    useEffect(() => {
        fetchHistory();
    }, [fetchHistory]);

    // This function will be passed to the Form component
    // The form will call this function AFTER a new prediction is made
    // This forces the dashboard to refresh
    const handleNewPrediction = () => {
        console.log("New prediction logged, refreshing dashboard...");
        fetchHistory();
    };

    return (
        <div className="App">
            <header className="App-header">
                <h1>Customer Purchase Prediction</h1>
                <p>(React Frontend + Python/Flask/Postgres Backend)</p>
            </header>
            <main>
                {/* The Form component */}
                <PredictionForm onNewPrediction={handleNewPrediction} />
                
                <hr className="divider" />
                
                {/* The Dashboard component */}
                <Dashboard historyData={historyData} />
            </main>
        </div>
    );
}

export default App;