# backend/ml_model.py

def detect_damage(telemetry):
    """
    Detects potential damage based on temperature, stress, and radiation flux.

    Args:
        telemetry (dict): A dictionary with keys 'temp_C', 'stress_MPa', and 'rad_flux'.

    Returns:
        dict: Damage status, confidence score, and affected zone.
    """
    temp = telemetry.get('temp_C', 0)
    stress = telemetry.get('stress_MPa', 0)
    rad_flux = telemetry.get('rad_flux', 0)

    if temp > 130 and stress > 250 and rad_flux > 0.6:
        return {
            "status": "HEALING ADVISED",
            "confidence": 0.87,
            "zone": "Panel A - Port Side"
        }
    elif temp > 100 and stress > 200:
        return {
            "status": "MONITOR CLOSELY",
            "confidence": 0.70,
            "zone": "Panel B - Starboard"
        }
    else:
        return {
            "status": "NO ACTION",
            "confidence": 0.55,
            "zone": "Nominal"
        }

def predict_joule_threshold(stress):
    """
    Predicts a safe joule threshold based on stress input.

    Args:
        stress (float): Stress in MPa.

    Returns:
        float: Recommended joule threshold.
    """
    base_threshold = 50.0
    return base_threshold + (0.2 * stress)
