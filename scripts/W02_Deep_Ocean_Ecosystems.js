// Import ETOPO1 global bathymetry
var bathymetry = ee.Image('NOAA/NGDC/ETOPO1')
  .select('bedrock');

// Mask terrestrial areas
var oceanDepth = bathymetry.updateMask(bathymetry.lt(0));

// Display global ocean depth
Map.setCenter(0, 0, 2);

Map.addLayer(oceanDepth, {
  min: -11000,
  max: 0,
  palette: ['081d58', '225ea8', '41b6c4', 'c7e9b4']
}, 'Global Ocean Bathymetry');
// Hadal trenches and troughs
var hadal = oceanDepth.lt(-6000).selfMask();

Map.addLayer(hadal, {
  palette: ['800080']
}, 'Hadal Trenches and Troughs');
// Abyssal plains
var abyssal = oceanDepth.gte(-6000)
  .and(oceanDepth.lt(-3000))
  .selfMask();

Map.addLayer(abyssal, {
  palette: ['2166AC']
}, 'Abyssal Plains');
// Continental and island slopes
var continentalSlopes = oceanDepth.gte(-3000)
  .and(oceanDepth.lte(-250))
  .selfMask();

Map.addLayer(continentalSlopes, {
  palette: ['FDAE61']
}, 'Continental and Island Slopes');
// Calculate seabed slope
var seabedSlope = ee.Terrain.slope(bathymetry);

// Identify potential submarine canyons
var canyons = oceanDepth.lt(-200)
  .and(seabedSlope.gt(6))
  .selfMask();

Map.addLayer(canyons, {
  palette: ['D73027']
}, 'Submarine Canyons');
// Import marine protected areas
var marinePA = ee.FeatureCollection(
  'WCMC/WDPA/current/polygons')
  .filter(ee.Filter.eq('REALM', 'Marine'));
// Display protected area boundaries
Map.addLayer(marinePA.style({
  color: '00FF00',
  fillColor: '00000000',
  width: 1
}), {}, 'Marine Protected Areas');
// Create map legend
var legend = ui.Panel({
  style: {
    position: 'bottom-left',
    padding: '12px'
  }
});

legend.add(ui.Label('Deep Ocean Ecosystems', {
  fontWeight: 'bold',
  fontSize: '18px'
}));

function addLegendRow(color, name) {
  var colorBox = ui.Label('', {
    backgroundColor: color,
    padding: '8px',
    margin: '0 8px 4px 0'
  });

  var description = ui.Label(name);

  legend.add(ui.Panel(
    [colorBox, description],
    ui.Panel.Layout.Flow('horizontal')
  ));
}

addLegendRow('#800080', 'Hadal trenches (>6000 m)');
addLegendRow('#2166AC', 'Abyssal plains (3000–6000 m)');
addLegendRow('#FDAE61', 'Continental slopes (250–3000 m)');
addLegendRow('#D73027', 'Potential submarine canyons');
addLegendRow('#00FF00', 'Marine protected areas');

Map.add(legend);
print('Marine protected area records:', marinePA.size());
var wdpa = ee.FeatureCollection('WCMC/WDPA/current/polygons');

print('WDPA attributes:', wdpa.first());
