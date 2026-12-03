# Before You Sign
A one-page NYC winter atlas for Willy Ko’s *Undercurrents* exhibition. Open **index.html** in a modern browser, or serve the directory with `python3 -m http.server 8000`. Static hosting needs no build step, tokens, tile service or backend.

## Explore
Search a neighborhood, ZIP, street or building. Tap the five-borough map to open a neighborhood, or zoom in until individual address dots appear. Search works at any scale. Drag, pinch, scroll, or use the zoom buttons. Keyboard: slash for search, arrows to navigate suggestions, Enter to select, Escape to dismiss. The map supports arrow-key panning and +/- zoom.

## What the colors mean
The source is the [Behind the Walls frozen NYC 311 snapshot](https://github.com/willyko1/behindthewalls/tree/main/data) of HEAT/HOT WATER requests from Oct 1, 2025 through May 31, 2026. Address-level snapshot retrieved October 21, 2026. 341,824 requests, 41,102 reporting addresses, 41,091 geocoded. DCP 2020 NTA shapes and neighborhood assignments also come from that project. Official sources: [NYC 311](https://data.cityofnewyork.us/d/erm2-nwe9) and [2020 NTAs](https://www.nyc.gov/site/planning/data-maps/open-data/census-download-metadata.page).

The thermal layer is a Gaussian-smoothed average of citywide address report-count percentile ranks (10 raster pixels, about 400 m standard deviation), clipped to NYC land. Gray indicates insufficient nearby geocoded observations. Blue means relatively frequent reporting, coral less frequent. Percentiles count half the ties. Borough and NTA comparisons recalculate the rank in the selected group; map colors always use the citywide scale. Neighborhood rankings compare median counts per reporting address across NTAs with reports. Units, population and building size are not denominators. This measures reporting, not indoor temperature, verified outages or repair time.

The snapshot includes only reporting addresses. Optional address-directory search sends the visitor's requested text to [NYC GeoSearch](https://geosearch.planninglabs.nyc/docs/). Unmatched directory addresses get no score. Geographic aliases or spelling variations may prevent a match. All other features work offline. No analytics or visitor data collection.

## Source assets
The two compact JS datasets and rendered WebP in data/ are distributed with the site. scripts/map.py documents the raster generation and imports the original midterm JSON with --source (directory containing buildings.json and neighborhoods.geojson). Requires Python, NumPy, SciPy and Pillow.
