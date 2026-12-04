// Import global population dataset
var population = ee.ImageCollection(
  'CIESIN/GPWv411/GPW_Population_Count'
);

print('Population dataset', population);
print('Number of images', population.size());
var population_2000 = population
  .filterDate('2000-01-01', '2001-01-01')
  .first();

var population_2015 = population
  .filterDate('2015-01-01', '2016-01-01')
  .first();

print('Population 2000', population_2000);
print('Population 2015', population_2015);
var population_vis = {
  max: 1000,
  min: 0,
  palette: [
    'ffffe7',
    '86a192',
    '509791',
    '307296',
    '2c4484',
    '000066'
  ]
};

Map.addLayer(population_2000, population_vis,
  'population_count_2000');

Map.addLayer(population_2015, population_vis,
  'population_count_2015');
  // Import nighttime lights
var nl = ee.ImageCollection(
  'NOAA/DMSP-OLS/NIGHTTIME_LIGHTS'
);

print('Nightlights dataset', nl);
// Extract nighttime lights images
var nl_2000 = ee.Image(
  'NOAA/DMSP-OLS/NIGHTTIME_LIGHTS/F142000'
);

var nl_2013 = ee.Image(
  'NOAA/DMSP-OLS/NIGHTTIME_LIGHTS/F182013'
);

print('Nightlights 2000', nl_2000);
print('Nightlights 2013', nl_2013);
// Select and rename the nightlight band
nl_2000 = nl_2000.select(['avg_vis'], ['nightlight']);
nl_2013 = nl_2013.select(['avg_vis'], ['nightlight']);

// Visualisation parameters
var nighttimeLightsVis = {
  min: 0,
  max: 63,
  palette: ['black', 'purple', 'red', 'yellow', 'white']
};

Map.addLayer(nl_2000, nighttimeLightsVis,
  'Nighttime Lights 2000');

Map.addLayer(nl_2013, nighttimeLightsVis,
  'Nighttime Lights 2013');
  // Import global 2-degree grid
var grid = ee.FeatureCollection(
  'users/murrnick/mb5370/worldgrid_2deg'
);

print('Global grid count', grid.size());

Map.addLayer(grid.style({
  color: 'white',
  fillColor: '00000000',
  width: 1
}), {}, 'Global 2-degree Grid');
// Import global coastline
var coast = ee.FeatureCollection(
  'projects/UQ_intertidal/dataMasks/naturalEarthCoastline_v1'
);

Map.addLayer(coast, {color: 'yellow'}, 'Coastline');
// Select grid cells intersecting the coastline
var coastalGrid = grid.filterBounds(coast);

Map.addLayer(coastalGrid.style({
  color: 'red',
  fillColor: '00000000',
  width: 2
}), {}, 'Coastal Grid', false);
var testRegion = ee.Geometry.Rectangle([
  146.65, -19.45,
  147.05, -19.15
]);

Map.addLayer(testRegion, {color: 'cyan'}, 'Townsville Test Region');

Map.centerObject(testRegion, 10);
var testCoastalGrid = coastalGrid;

Map.addLayer(testCoastalGrid, 
  {color: 'orange'}, 'Test Coastal Grid');

Map.addLayer(testCoastalGrid, 
  {color: 'orange'}, 'Test Coastal Grid', false);
Map.setCenter(146.82, -19.26, 9);
var pop_change = population_2015
  .subtract(population_2000)
  .clipToCollection(testCoastalGrid);

Map.addLayer(pop_change, {
  palette: ['red', 'black', 'lime'],
  min: -500,
  max: 500
}, 'Population Change', true, 0.9);
var nl_change = nl_2013
  .subtract(nl_2000)
  .clipToCollection(testCoastalGrid);

Map.addLayer(nl_change, {
  palette: ['red', 'black', 'lime'],
  min: -50,
  max: 50
}, 'Nightlight Change', true, 0.9);
var nl_changePerEcoregion = nl_change.reduceRegions({
  collection: testCoastalGrid,
  reducer: ee.Reducer.mean(),
  scale: 1000
});

print('Mean nightlight change',
  nl_changePerEcoregion.first());
  print('Global grid count', grid.size());
  // Export global population change
  
 var pop_changePerEcoregion = pop_change.reduceRegions({
  collection: testCoastalGrid,
  reducer: ee.Reducer.mean(),
  scale: 1000,
  tileScale: 4
});
Export.table.toAsset({
  collection: pop_changePerEcoregion,
  description: 'export_pop_toAsset',
  assetId: 'projects/mb5370-module-4/assets/pop_changePerEcoregion'
});

// Export global nighttime light change
Export.table.toAsset({
  collection: nl_changePerEcoregion,
  description: 'export_nl_toAsset',
  assetId: 'projects/mb5370-module-4/assets/nl_changePerEcoregion'
});
