import axios from 'axios';

const API_URL = 'http://localhost:5001';

export interface PredictionRequest {
    pageValues: string;
    productDuration: string;
    visitorType: string;
    month: string;
}

export interface PredictionResponse {
    prediction: boolean; // true = will buy, false = won't buy
    prediction_label: string;
    probability: string; // "0.85"
}

// Interface for the history items returned by the backend (assuming it returns similar structure)
export interface HistoryItem {
    id?: number; // Backend might not send ID, but let's assume or add it
    page_values: number;
    product_duration: number;
    visitor_type: string;
    month: string;
    prediction: boolean;
    prediction_label: string;
    probability: string;
    created_at?: string; // If backend has it
}

export const api = {
    predict: async (data: PredictionRequest): Promise<PredictionResponse> => {
        const response = await axios.post(`${API_URL}/predict`, data);
        return response.data;
    },

    getHistory: async (): Promise<HistoryItem[]> => {
        const response = await axios.get(`${API_URL}/history`);
        return response.data;
    }
};
