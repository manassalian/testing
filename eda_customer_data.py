import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
from plotly.subplots import make_subplots
import numpy as np

# Load the data
print("Loading Customer Data...")
df = pd.read_excel("Customer Data_02February2026.xlsx")

# Display basic information
print("\n" + "="*50)
print("DATASET OVERVIEW")
print("="*50)
print(f"\nDataset Shape: {df.shape[0]} rows × {df.shape[1]} columns")
print(f"\nColumn Names and Types:")
print(df.dtypes)

print("\n" + "="*50)
print("FIRST FEW ROWS")
print("="*50)
print(df.head(10))

print("\n" + "="*50)
print("STATISTICAL SUMMARY")
print("="*50)
print(df.describe())

print("\n" + "="*50)
print("MISSING VALUES")
print("="*50)
missing_values = df.isnull().sum()
missing_percent = (df.isnull().sum() / len(df)) * 100
missing_df = pd.DataFrame({
    'Missing Count': missing_values,
    'Percentage': missing_percent
})
print(missing_df[missing_df['Missing Count'] > 0])

print("\n" + "="*50)
print("DATA TYPES AND UNIQUE VALUES")
print("="*50)
for col in df.columns:
    print(f"\n{col}:")
    print(f"  Type: {df[col].dtype}")
    print(f"  Unique Values: {df[col].nunique()}")
    if df[col].nunique() < 20:
        print(f"  Values: {df[col].unique()}")

print("\n" + "="*50)
print("DUPLICATE ROWS")
print("="*50)
duplicates = df.duplicated().sum()
print(f"Number of duplicate rows: {duplicates}")

print("\nEDA Complete! Data loaded successfully.")
print(f"\nDataFrame shape: {df.shape}")
print(f"Columns: {list(df.columns)}")
