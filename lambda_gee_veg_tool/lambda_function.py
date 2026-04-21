import json
import os
import tempfile

import boto3
import ee

from gee_modules.vegetation import ndvi_composite

_sm = boto3.client("secretsmanager")
_ee_ready = False


def _init_ee():
    global _ee_ready

    if _ee_ready:
        return

    secret_name = os.environ["GEE_SECRET"]
    secret_value = _sm.get_secret_value(SecretId=secret_name)["SecretString"]
    key = json.loads(secret_value)

    with tempfile.NamedTemporaryFile(mode="w", suffix=".json", delete=False) as f:
        f.write(secret_value)
        key_path = f.name

    creds = ee.ServiceAccountCredentials(key["client_email"], key_path)
    ee.Initialize(creds, project="geovatutina")
    _ee_ready = True


def _extract_body(event):
    """
    Підтримує 2 варіанти:
    1) Bedrock Action Group event
    2) Простий тестовий Lambda event з полем body або raw JSON
    """
    if "requestBody" in event:
        body_str = event["requestBody"]["content"]["application/json"]["body"]
        if isinstance(body_str, str):
            return json.loads(body_str)
        return body_str

    if "body" in event:
        if isinstance(event["body"], str):
            return json.loads(event["body"])
        return event["body"]

    return event


def _build_bedrock_response(event, result, status_code=200):
    return {
        "messageVersion": "1.0",
        "response": {
            "actionGroup": event.get("actionGroup", "vegetation-tools"),
            "apiPath": event.get("apiPath", "/ndvi_composite"),
            "httpMethod": event.get("httpMethod", "POST"),
            "httpStatusCode": status_code,
            "responseBody": {
                "application/json": {
                    "body": json.dumps(result)
                }
            }
        }
    }


def handler(event, _ctx):
    try:
        _init_ee()

        api_path = event.get("apiPath", "/ndvi_composite")
        body = _extract_body(event)

        if api_path == "/ndvi_composite":
            result = ndvi_composite(
                aoi_geojson=body["aoi"],
                start=body["start"],
                end=body["end"],
                cloud_pct=body.get("cloud_pct", 20)
            )
            return _build_bedrock_response(event, result, 200)

        result = {
            "ok": False,
            "error": f"unknown tool: {api_path}"
        }
        return _build_bedrock_response(event, result, 400)

    except KeyError as e:
        result = {
            "ok": False,
            "error": f"missing required field: {str(e)}"
        }
        return _build_bedrock_response(event, result, 400)

    except Exception as e:
        result = {
            "ok": False,
            "error": str(e)
        }
        return _build_bedrock_response(event, result, 500)