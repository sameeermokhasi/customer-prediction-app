// frontend/src/components/PredictionForm.js

import React, { useState } from 'react';
import axios from 'axios';
import './Form.css'; // We will create this CSS file next

// Our ONE and ONLY backend API URL
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001';

function PredictionForm({ onNewPrediction }) {
    // State to hold all the form data
    const [formData, setFormData] = useState({
        pageValues: '0.0',
        productDuration: '0.0',
        visitorType: 'Returning_Visitor',
        month: 'May',
    });
    
    // State to hold the result from the API
    const [result, setResult] = useState(null);
    // State to hold any errors
    const [error, setError] = useState(null);
    // State to show a "loading" message
    const [isLoading, setIsLoading] = useState(false);

    // This function runs every time you type in a box
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // This function runs when you click the "Predict" button
    const handleSubmit = async (e) => {
        e.preventDefault(); // Stop the page from reloading
        setIsLoading(true);
        setResult(null);
        setError(null);

        try {
            // 1. Call our Python API's /predict endpoint
            const response = await axios.post(`${API_URL}/predict`, formData);
            
            // 2. Put the prediction result into our state
            setResult(response.data);
            
            // 3. Tell the parent (App.js) to refresh the dashboard
            onNewPrediction(); 

        } catch (err) {
            console.error('Error during prediction:', err);
            setError('Failed to get prediction. Check console for details.');
        } finally {
            setIsLoading(false); // Stop loading, show result
        }
    };

    return (
        <div className="form-container">
            <h2>🔮 New Customer Prediction</h2>
            <form onSubmit={handleSubmit}>
                
                {/* Page Values Input */}
                <div className="form-group">
                    <label>Page Values</label>
                    <input type="number" step="0.01" name="pageValues" value={formData.pageValues} onChange={handleChange} />
                    <small>Average value of pages visited by the user.</small>
                </div>

                {/* Product Duration Input */}
                <div className="form-group">
                    <label>Product Page Duration (seconds)</label>
                    <input type="number" step="0.1" name="productDuration" value={formData.productDuration} onChange={handleChange} />
                </div>

                {/* Visitor Type Dropdown */}
                <div className="form-group">
                    <label>Visitor Type</label>
                    <select name="visitorType" value={formData.visitorType} onChange={handleChange}>
                        <option value="Returning_Visitor">Returning Visitor</option>
                        <option value="New_Visitor">New Visitor</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
                
                {/* Month Dropdown */}
                <div className="form-group">
                    <label>Month</label>
                    <select name="month" value={formData.month} onChange={handleChange}>
                        <option value="Jan">January</option>
                        <option value="Feb">February</option>
                        <option value="Mar">March</option>
                        <option value="May">May</option>
                        <option value="June">June</option>
                        <option value="Jul">July</option>
                        <option value="Aug">August</option>
                        <option value="Sep">September</option>
                        <option value="Oct">October</option>
                        <option value="Nov">November</option>
                        <option value="Dec">December</option>
                    </select>
                </div>
                
                <button type="submit" disabled={isLoading}>
                    {isLoading ? 'Predicting...' : 'Predict Purchase'}
                </button>
            </form>

            {/* This section shows the API result */}
            {result && (
                <div className={`result-box ${result.prediction ? 'buy' : 'no-buy'}`}>
                    <strong>Prediction: {result.prediction_label}</strong>
                    <p>Probability: {result.probability}</p>
                </div>
            )}
            {/* This section shows an error if one happens */}
            {error && <div className="result-box error">{error}</div>}
        </div>
    );
}

export default PredictionForm;