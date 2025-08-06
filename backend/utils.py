# backend/utils.py

import pandas as pd

def load_telemetry(filepath="data/sample_telemetry.csv"):
    try:
        df = pd.read_csv(filepath)
        return df
    except Exception as e:
        print(f"Error loading telemetry: {e}")
        return pd.DataFrame()

def get_latest_entry(df):
    if not df.empty:
        return df.iloc[-1].to_dict()
    return {}
