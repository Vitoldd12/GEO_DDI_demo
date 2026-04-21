import ee


def _to_geometry(aoi_input):
    """
    Accepts:
      - GeoJSON geometry dict: {"type":"Polygon", ...}
      - GeoJSON Feature: {"type":"Feature", "geometry": {...}}
      - bbox list/tuple: [xmin, ymin, xmax, ymax]
    Returns:
      ee.Geometry
    """
    if isinstance(aoi_input, (list, tuple)) and len(aoi_input) == 4:
        xmin, ymin, xmax, ymax = aoi_input
        return ee.Geometry.Rectangle([xmin, ymin, xmax, ymax])

    if isinstance(aoi_input, dict):
        if aoi_input.get("type") == "Feature":
            return ee.Geometry(aoi_input["geometry"])
        if "type" in aoi_input and "coordinates" in aoi_input:
            return ee.Geometry(aoi_input)

    raise ValueError(
        "aoi must be a GeoJSON geometry, GeoJSON Feature, or bbox [xmin, ymin, xmax, ymax]"
    )


def _mask_s2_clouds(image):
    """
    Basic QA60 mask for Sentinel-2 SR Harmonized.
    Scales reflectance to 0..1.
    """
    qa = image.select("QA60")
    cloud_bit_mask = 1 << 10
    cirrus_bit_mask = 1 << 11

    mask = (
        qa.bitwiseAnd(cloud_bit_mask).eq(0)
        .And(qa.bitwiseAnd(cirrus_bit_mask).eq(0))
    )

    return (
        image.updateMask(mask)
        .divide(10000)
        .copyProperties(image, image.propertyNames())
    )


def _clean_stats(raw_stats):
    """
    Normalizes Earth Engine reducer output to stable keys.
    """
    raw_stats = raw_stats or {}

    mean_value = raw_stats.get("NDVI")
    if mean_value is None:
        mean_value = raw_stats.get("NDVI_mean")

    return {
        "NDVI_mean": mean_value,
        "NDVI_stdDev": raw_stats.get("NDVI_stdDev"),
        "NDVI_p10": raw_stats.get("NDVI_p10"),
        "NDVI_p50": raw_stats.get("NDVI_p50"),
        "NDVI_p90": raw_stats.get("NDVI_p90"),
    }


def ndvi_composite(aoi_geojson, start, end, cloud_pct=20):
    """
    Returns a Lambda-friendly dictionary:
    {
      ok: bool,
      tile_url: str | None,
      stats: dict,
      viz: dict,
      legend: list,
      image_count: int,
      error: str | None
    }
    """
    aoi = _to_geometry(aoi_geojson)

    viz = {
        "min": -0.1,
        "max": 0.85,
        "palette": ["#a50026", "#fdae61", "#ffffbf", "#a6d96a", "#006837"],
    }

    legend = [
        {"c": "#a50026", "l": "Very low"},
        {"c": "#fdae61", "l": "Low"},
        {"c": "#ffffbf", "l": "Moderate"},
        {"c": "#a6d96a", "l": "High"},
        {"c": "#006837", "l": "Very high"},
    ]

    collection = (
        ee.ImageCollection("COPERNICUS/S2_SR_HARMONIZED")
        .filterBounds(aoi)
        .filterDate(start, end)
        .filter(ee.Filter.lt("CLOUDY_PIXEL_PERCENTAGE", cloud_pct))
        .map(_mask_s2_clouds)
    )

    image_count = collection.size().getInfo()

    if image_count == 0:
        return {
            "ok": False,
            "tile_url": None,
            "stats": {},
            "viz": viz,
            "legend": legend,
            "image_count": 0,
            "error": f"No Sentinel-2 images found for start={start}, end={end}, cloud_pct<{cloud_pct}",
        }

    composite = collection.median().clip(aoi)
    ndvi = composite.normalizedDifference(["B8", "B4"]).rename("NDVI")

    map_info = ndvi.getMapId(viz)
    tile_url = map_info["tile_fetcher"].url_format

    raw_stats = ndvi.reduceRegion(
        reducer=(
            ee.Reducer.mean()
            .combine(ee.Reducer.stdDev(), "", True)
            .combine(ee.Reducer.percentile([10, 50, 90]), "", True)
        ),
        geometry=aoi,
        scale=10,
        maxPixels=1e9,
        bestEffort=True,
    ).getInfo()

    stats = _clean_stats(raw_stats)

    return {
        "ok": True,
        "tile_url": tile_url,
        "stats": stats,
        "viz": viz,
        "legend": legend,
        "image_count": image_count,
        "error": None,
    }