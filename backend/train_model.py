# backend/train_model.py

import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.tree import DecisionTreeClassifier
import joblib
import os

print("Script started...")

# --- 1. Load Data ---
print("Loading data...")
try:
    data = pd.read_csv('data/online_shoppers_intention.csv')
    print("Data loaded successfully.")
except FileNotFoundError:
    print("Error: 'online_shoppers_intention.csv' not found.")
    print("Please download it from Kaggle and place it in the 'backend/data/' folder.")
    exit()

# --- 2. Feature Engineering & Preprocessing ---
print("Preparing data...")
# We select the features our React form will send
features = ['PageValues', 'ProductRelated_Duration', 'VisitorType', 'Month']
target = 'Revenue'  # This is what we want to predict (True/False)

X = data[features]
y = data[target]

# Define which columns are numbers and which are categories
numeric_features = ['PageValues', 'ProductRelated_Duration']
categorical_features = ['VisitorType', 'Month']

# Create a "preprocessor" to handle the data
# Numeric features will be scaled (made standard)
# Categorical features will be "one-hot encoded" (turned into numbers)
preprocessor = ColumnTransformer(
    transformers=[
        ('num', StandardScaler(), numeric_features),
        ('cat', OneHotEncoder(handle_unknown='ignore'), categorical_features)
    ])

# --- 3. Create and Train the Model ---
print("Training model...")
# We create a "Pipeline" that first preprocesses the data,
# then runs the Decision Tree classifier
model_pipeline = Pipeline(steps=[('preprocessor', preprocessor),
                               ('classifier', DecisionTreeClassifier(max_depth=5, random_state=42))])

# Split data into training and testing sets
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train the model!
model_pipeline.fit(X_train, y_train)

# (Optional) Check accuracy
accuracy = model_pipeline.score(X_test, y_test)
print(f"Model Accuracy: {accuracy * 100:.2f}%")

# --- 4. Save the Model ---
print("Saving model...")
# This is the crucial step
# It saves the trained model_pipeline into a file
os.makedirs('model', exist_ok=True)
model_path = 'model/purchase_model.joblib'
joblib.dump(model_pipeline, model_path)

print(f"✅ Model saved successfully to {model_path}")
print("Script finished.")