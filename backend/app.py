# backend/app.py
import os
from dotenv import load_dotenv
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
import psycopg2  # For PostgreSQL
import os
import traceback

load_dotenv()

# --- 1. INITIALIZE FLASK APP ---
app = Flask(__name__)
# This allows our React app (on port 3000) to talk to this server (on port 5001)
CORS(app) 

# --- 2. LOAD THE ML MODEL ---
print("Loading model...")
try:
    model_path = 'model/purchase_model.joblib'
    model = joblib.load(model_path)
    print("✅ Model loaded successfully.")
except FileNotFoundError:
    print("❌ Error: Model file not found. Please run train_model.py first.")
    model = None
except Exception as e:
    print(f"❌ Error loading model: {e}")
    model = None

# --- 3. CONFIGURE DATABASE CONNECTION ---
# ‼️‼️‼️
# ‼️‼️‼️  REPLACE 'your_password' with YOUR PostgreSQL password
# ‼️‼️‼️
DB_CONFIG = {
    'dbname': 'customer_db',
    'user': 'postgres',
    'password': os.getenv("DB_PASSWORD"), # <-- **** THIS IS THE FIX ****
    'host': 'localhost',
    'port': '5432'
}

# We already have `import os` and `from dotenv import load_dotenv`
load_dotenv() # Loads .env file for local development

# This ONE variable will be used locally and by Render
DATABASE_URL = os.getenv("DATABASE_URL")

def get_db_connection():
    """Establishes a connection to the database."""
    try:
        conn = psycopg2.connect(DATABASE_URL)
        return conn
    except Exception as e:
        print(f"❌ Database connection error: {e}")
        return None

# --- 4. DEFINE API ENDPOINTS ---

@app.route('/')
def home():
    return "Python Full-Stack ML API is running!"

@app.route('/predict', methods=['POST'])
def predict_and_log():
    """
    1. Receives data from React.
    2. Makes a prediction.
    3. Logs the data + prediction to Postgres.
    4. Returns the prediction to React.
    """
    if not model:
        return jsonify({'error': 'Model is not loaded.'}), 500

    conn = None
    try:
        # --- Step A: Get Data & Make Prediction ---
        data = request.json
        
        # Create a DataFrame from the incoming JSON data
        # This MUST match the features the model was trained on
        features_df = pd.DataFrame({
            'PageValues': [float(data['pageValues'])],
            'ProductRelated_Duration': [float(data['productDuration'])],
            'VisitorType': [data['visitorType']],
            'Month': [data['month']]
        })

        # Use the model to predict
        prediction_result = model.predict(features_df)
        probability_result = model.predict_proba(features_df)
        
        # Format the results
        will_buy = bool(prediction_result[0])
        # Get the probability of "True" (which is the second item)
        buy_probability_percent = f"{float(probability_result[0][1]) * 100:.2f}%"

        # --- Step B: Log to Database ---
        print("Logging prediction to database...")
        conn = get_db_connection()
        if conn:
            cursor = conn.cursor()
            query = """
                INSERT INTO prediction_logs 
                (page_values, product_duration, visitor_type, month, prediction, probability)
                VALUES (%s, %s, %s, %s, %s, %s);
            """
            values = (
                float(data['pageValues']),
                float(data['productDuration']),
                data['visitorType'],
                data['month'],
                will_buy,
                buy_probability_percent
            )
            cursor.execute(query, values)
            conn.commit() # Save the changes to the DB
            cursor.close()
            print("✅ Log successful.")
        else:
            print("❌ Error: Could not log to DB. Connection failed.")

        # --- Step C: Return Response to React ---
        response = {
            'prediction': will_buy,
            'prediction_label': 'Will Buy' if will_buy else 'Will Not Buy',
            'probability': buy_probability_percent
        }
        return jsonify(response)

    except Exception as e:
        print(traceback.format_exc()) # Print detailed error
        return jsonify({'error': str(e)}), 400
    finally:
        if conn:
            conn.close() # Always close the connection

@app.route('/history', methods=['GET'])
def get_history():
    """
    Retrieves all prediction logs from the database for the dashboard.
    """
    conn = None
    try:
        conn = get_db_connection()
        if not conn:
            return jsonify({'error': 'Database connection failed'}), 500
            
        cursor = conn.cursor()
        # Get all logs, newest first
        cursor.execute("SELECT * FROM prediction_logs ORDER BY created_at DESC;")
        rows = cursor.fetchall()
        
        # Convert the data into a list of dictionaries
        columns = [desc[0] for desc in cursor.description]
        history_list = [dict(zip(columns, row)) for row in rows]
        
        cursor.close()
        return jsonify(history_list)
        
    except Exception as e:
        print(traceback.format_exc())
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

# --- 5. RUN THE APP ---
if __name__ == '__main__':
    # Run on port 5001 (React will be on 3000)
    app.run(host='0.0.0.0', port=5001, debug=True) # <-- ADD THIS HOST