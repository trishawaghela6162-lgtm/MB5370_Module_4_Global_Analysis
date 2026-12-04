// MB5370 - Workshop 1
// Marine spatial data visualisation

var bathymetry = ee.Image('NOAA/NGDC/ETOPO1');

Map.setCenter(147.5, -18.5, 7);

Map.addLayer(bathymetry.select('bedrock'), {
    min: -6000,
    max: 0,
    palette: ['000033', '0000ff', '00ffff']
}, 'Bathymetry');
// Mask terrestrial elevations
var oceanDepth = bathymetry.select('bedrock');
oceanDepth = oceanDepth.updateMask(oceanDepth.lt(0));

Map.addLayer(oceanDepth, {
    min: -6000,
    max: 0,
    palette: ['000033', '0000ff', '00ffff']
}, 'Ocean depth only');
// Import protected areas
var marinePark = ee.FeatureCollection('WCMC/WDPA/current/polygons')
    .filter(ee.Filter.eq('NAME', 'Great Barrier Reef Marine Park'));

// Display a single protected area feature
Map.addLayer(ee.Feature(marinePark.first()), {
    color: 'yellow'
}, 'Great Barrier Reef Marine Park');

print(marinePark);
// Find Great Barrier Reef protected areas
var marinePark = ee.FeatureCollection('WCMC/WDPA/current/polygons')
    .filter(ee.Filter.eq('ISO3', 'AUS'))
    .filter(ee.Filter.stringContains('NAME', 'Great Barrier Reef'));

print('Matching areas:', marinePark.size());
print('Names:', marinePark.aggregate_array('NAME'));
// Select a single protected area feature
var reef = ee.Feature(marinePark
    .filter(ee.Filter.eq('NAME', 'Great Barrier Reef'))
    .first());

// Display the protected area
Map.addLayer(reef, {color: 'yellow'}, 'Great Barrier Reef');

// Inspect feature attributes
print(reef);
