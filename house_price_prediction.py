import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_squared_error, r2_score
import os

# Create output directory for plots
output_dir = 'output_plots'
os.makedirs(output_dir, exist_ok=True)

print("--- ShadowFox House Price Prediction Project ---")

# 1. Load the Dataset
try:
    # Using your filename: HousingData.csv
    df = pd.read_csv('HousingData.csv')
    print("Status: Dataset loaded successfully!")
except FileNotFoundError:
    print("Error: HousingData.csv not found! Please ensure the file is in the same folder.")
    exit()

# 2. Data Preprocessing
# Identifying the target column (MEDV)
target = 'MEDV' if 'MEDV' in df.columns else 'medv'
X = df.drop(target, axis=1)
y = df[target]

# Splitting data into Training (80%) and Testing (20%) sets
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 3. Model Training
print("Status: Training Random Forest Regressor model...")
model = RandomForestRegressor(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# 4. Model Evaluation
y_pred = model.predict(X_test)
print("\n--- Model Evaluation Results ---")
print(f"R2 Score (Accuracy): {r2_score(y_test, y_pred):.4f}")
print(f"Mean Squared Error: {mean_squared_error(y_test, y_pred):.4f}")
print(f"Root Mean Squared Error: {np.sqrt(mean_squared_error(y_test, y_pred)):.4f}")

# 5. Data Visualization
print("\nStatus: Generating and saving visualization plots...")
plt.figure(figsize=(12, 8))
sns.heatmap(df.corr(), annot=True, cmap='coolwarm', fmt='.2f')
plt.title('Feature Correlation Heatmap')
plt.savefig(os.path.join(output_dir, 'correlation_heatmap.png'))
plt.close()

print(f"Success: Plots have been saved in the '{output_dir}' directory.")
print("--- Project Execution Completed Successfully ---")
