import ee


def phenology_summary(aoi_geojson, start, end):
    aoi = ee.Geometry(aoi_geojson)

    col = (
        ee.ImageCollection('MODIS/061/MOD13Q1')
        .filterBounds(aoi)
        .filterDate(start, end)
        .select('NDVI')
    )

    scaled = col.map(lambda img: img.multiply(0.0001).copyProperties(img, img.propertyNames()))

    ndvi_min = scaled.min().clip(aoi).rename('NDVI_MIN')
    ndvi_max = scaled.max().clip(aoi).rename('NDVI_MAX')
    amplitude = ndvi_max.subtract(ndvi_min).rename('PHENO_AMPLITUDE')

    viz = {
        'min': 0.0,
        'max': 0.8,
        'palette': ['#ffffcc', '#a1dab4', '#41b6c4', '#225ea8']
    }

    mid = amplitude.getMapId(viz)

    stats = amplitude.reduceRegion(
        reducer=(
            ee.Reducer.mean()
            .combine(ee.Reducer.stdDev(), '', True)
            .combine(ee.Reducer.percentile([10, 50, 90]), '', True)
        ),
        geometry=aoi,
        scale=250,
        maxPixels=1e9,
        bestEffort=True
    ).getInfo()

    return {
        'tile_url': mid['tile_fetcher'].url_format,
        'stats': stats,
        'viz': viz,
        'legend': [
            {'c': '#225ea8', 'l': 'High amplitude'},
            {'c': '#ffffcc', 'l': 'Low amplitude'}
        ]
    }