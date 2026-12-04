// MB5370 - Module 4
// Workshop 1 - Visualising spatial data
// Configuring the satellite basemap

Map.setOptions('SATELLITE');
// Centre the map on Mount Taranaki
Map.setCenter(174.0638, -39.298, 11);
// Import SRTM elevation data
var dataset = ee.Image("CGIAR/SRTM90_V4");
print(dataset);

// Display elevation on the map
Map.addLayer(dataset);
// Custom elevation visualisation
Map.addLayer(dataset, {min: 0, max: 2500}, 'Custom elevation');
// Elevation colour palette
Map.addLayer(dataset, {
    min: 0,
    max: 2500,
    palette: ['blue', 'green', 'red']
}, 'Custom palette');
// Set up visualisation parameters
var elevationVis = {
    min: 0,
    max: 2500,
    palette: ['0000ff', '00ffff', 'ffff00', 'ff0000', 'ffffff']
};

// Add elevation layer
Map.addLayer(dataset, elevationVis, 'Elevation', true, 0.6);
// Import global protected areas
var protected_areas = ee.FeatureCollection("WCMC/WDPA/current/polygons");

// Display protected areas
Map.addLayer(protected_areas, {color: 'darkgreen'}, 'Protected Areas');
// Workshop 2 - Filtering collections
print('No of protected areas:', protected_areas.size());
// Inspect protected area attributes
print(protected_areas.first());
print(protected_areas.first());
// Filter IUCN Category II protected areas
var iucn_pa = protected_areas.filter(
    ee.Filter.eq('IUCN_CAT', 'II')
);

Map.addLayer(iucn_pa, {color: 'yellow'}, 'National Parks');
// Protected areas designated by 1980
var iucn_pre1980 = protected_areas.filter(
    ee.Filter.lte('STATUS_YR', 1980)
);

Map.addLayer(iucn_pre1980, {color: 'white'}, 'PAs in 1980');
// Import country boundaries
var countries = ee.FeatureCollection("USDOS/LSIB_SIMPLE/2017");

print(countries);
Map.addLayer(countries);
// Select New Zealand only
var nz = countries.filter(
    ee.Filter.equals('country_na', 'New Zealand')
);

print(nz);
Map.addLayer(nz, {color: 'red'}, 'New Zealand');
print('NZ boundary count:', nz.size());
var nz_pas = protected_areas.filter(ee.Filter.bounds(nz));

print('NZ protected areas:', nz_pas.size());

Map.addLayer(nz_pas, {color: 'yellow'}, 'NZ PAs only');
// Filter Category II protected areas in New Zealand
var nz_national_parks = protected_areas
    .filter(ee.Filter.eq('IUCN_CAT', 'II'))
    .filter(ee.Filter.bounds(nz));

print('Number of National Parks in NZ:', nz_national_parks.size());
// Raster computation
var srtm_fixed = dataset.add(100);
Map.addLayer(srtm_fixed, elevationVis, 'Fixed SRTM');
// Identify elevations above 1500 m
var elevGt1500 = dataset.gt(1500);

Map.addLayer(elevGt1500, {}, 'Above 1500m');
// Mask pixels at or below 1500 m
Map.addLayer(elevGt1500.selfMask(), {
    palette: 'fuchsia'
}, 'gt 1500m', true, 0.7);
// Calculate terrain characteristics
var terrain = ee.Terrain.products(dataset);
print('Terrain', terrain);

var slope = terrain.select('slope');
var hillshade = terrain.select('hillshade');

Map.addLayer(hillshade, {}, 'Hillshade');

Map.addLayer(slope, {
    palette: ['white', 'darkred', 'black'],
    min: 0,
    max: 45
}, 'Slope');
// Select Egmont National Park
var taranaki = protected_areas.filter(
    ee.Filter.eq('NAME', 'Egmont National Park')
);

Map.addLayer(taranaki, {color: 'orange'}, 'Mt Taranaki');
// Calculate average slope of Egmont National Park
var slopeOutput = slope.reduceRegion({
  reducer: ee.Reducer.mean(),
  geometry: taranaki,
  scale: 90
});

print('slopeOutput', slopeOutput);
// Clip slope to the national park
var taranakiSlope = slope.clip(taranaki);

Map.addLayer(taranakiSlope, {
  palette: ['white', 'darkred', 'black'],
  min: 0,
  max: 45
}, 'taranaki slope');

var slopeOutput2 = taranakiSlope.reduceRegion({
  reducer: ee.Reducer.mean(),
  geometry: taranaki,
  scale: 90
});

print('slopeOutput2', slopeOutput2);
// Calculate maximum elevation
var elevOutput_Max = dataset.reduceRegion({
  reducer: ee.Reducer.max(),
  geometry: taranaki,
  scale: 90
});

print('elevOutput_Max', elevOutput_Max);
// Calculate minimum elevation
var elevOutput_Min = dataset.reduceRegion({
  reducer: ee.Reducer.min(),
  geometry: taranaki,
  scale: 90
});

print('elevOutput_Min', elevOutput_Min);
// Calculate minimum and maximum elevation together
var elevOutput_MinMax = dataset.reduceRegion({
  reducer: ee.Reducer.minMax(),
  geometry: taranaki,
  scale: 90
});

print('elevOutput_MinMax', elevOutput_MinMax);
// Calculate national park area above 1500 m
var areaGt1500m = elevGt1500
  .multiply(ee.Image.pixelArea())
  .reduceRegion({
    reducer: ee.Reducer.sum(),
    geometry: taranaki,
    scale: 90
  });

print('Area above 1500m (m2)', areaGt1500m);

print('Area above 1500m (km2)',
  ee.Number(areaGt1500m.get('elevation')).divide(1000000));
