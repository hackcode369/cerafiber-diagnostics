from fastapi import FastAPI
import pandas as pd
import ml_model

app = FastAPI()

@app.get("/telemetry/latest")
def get_latest_data():
    try:
        df = pd.read_csv("data/sample_telemetry.csv")
        latest = df.iloc[-1].to_dict()

        # Safe debug log
        print("Latest telemetry:", latest)

        damage_report = ml_model.detect_damage(latest)
        joule_threshold = ml_model.predict_joule_threshold(latest["stress_MPa"])

        return {
            "telemetry": latest,
            "damage_status": damage_report,
            "joule_threshold": joule_threshold
        }

    except KeyError as e:
        return {"error": f"Missing field in telemetry data: {e}"}
    except Exception as e:
        return {"error": f"Internal Server Error: {str(e)}"}
