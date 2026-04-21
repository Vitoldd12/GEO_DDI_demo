import sys
from pathlib import Path
import ee

# Додаємо кореневу папку проєкту в sys.path,
# щоб можна було імпортувати gee_modules,
# який лежить поряд з gee_local_test
PROJECT_ROOT = Path(__file__).resolve().parent.parent
if str(PROJECT_ROOT) not in sys.path:
    sys.path.append(str(PROJECT_ROOT))

from gee_modules.vegetation import ndvi_composite

service_account = 'bdi-gee-sa@geovatutina.iam.gserviceaccount.com'
credentials = ee.ServiceAccountCredentials(service_account, 'gee-sa-key.json')
ee.Initialize(credentials, project='geovatutina')

# Простий полігон для тесту
aoi_geojson = {
    "type": "Polygon",
    "coordinates": [[
        [19.90, 50.03],
        [19.99, 50.03],
        [19.99, 50.08],
        [19.90, 50.08],
        [19.90, 50.03]
    ]]
}

result = ndvi_composite(
    aoi_geojson=aoi_geojson,
    start='2024-06-01',
    end='2024-08-31',
    cloud_pct=20
)

print("=== NDVI RESULT ===")
print("Tile URL:")
print(result['tile_url'])
print()
print("Stats:")
print(result['stats'])
print()
print("Legend:")
print(result['legend'])