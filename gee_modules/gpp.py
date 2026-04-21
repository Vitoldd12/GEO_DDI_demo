import ee


def gpp_summary(aoi_geojson, start, end):
    aoi = ee.Geometry(aoi_geojson)

    col = (
        ee.ImageCollection('MODIS/061/MOD17A2H')
        .filterBounds(aoi)
        .filterDate(start, end)
        .select('Gpp')
    )

    gpp_sum = col.sum().clip(aoi).rename('GPP_SUM')

    viz = {
        'min': 0,
        'max': 300,
        'palette': ['#ffffe5', '#78c679', '#238443', '#004529']
    }

    mid = gpp_sum.getMapId(viz)

    stats = gpp_sum.reduceRegion(
        reducer=(
            ee.Reducer.mean()
            .combine(ee.Reducer.stdDev(), '', True)
            .combine(ee.Reducer.percentile([10, 50, 90]), '', True)
        ),
        geometry=aoi,
        scale=500,
        maxPixels=1e9,
        bestEffort=True
    ).getInfo()

    return {
        'tile_url': mid['tile_fetcher'].url_format,
        'stats': stats,
        'viz': viz,
        'legend': [
            {'c': '#004529', 'l': 'High GPP'},
            {'c': '#ffffe5', 'l': 'Low GPP'}
        ]
    }