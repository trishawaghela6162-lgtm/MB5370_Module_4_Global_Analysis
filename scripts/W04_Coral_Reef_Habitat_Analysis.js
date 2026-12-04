var field_stations = ee.FeatureCollection([
  ee.Feature(ee.Geometry.Point([151.91400746, -23.44100605]), {Station: 'Heron Island'}),
  ee.Feature(ee.Geometry.Point([148.95757924, -20.34639327]), {Station: 'Hamilton Island'}),
  ee.Feature(ee.Geometry.Point([145.44647541, -14.66767257]), {Station: 'Lizard Island'}),
  ee.Feature(ee.Geometry.Point([148.81555647, -20.25161732]), {Station: 'Daydream Island'}),
  ee.Feature(ee.Geometry.Point([146.49992691, -18.63411616]), {Station: 'Orpheus Island'}),
  ee.Feature(ee.Geometry.Point([145.97, -16.93]), {Station: 'Fitzroy Island'}),
  ee.Feature(ee.Geometry.Point([152.10, -23.50]), {Station: 'One Tree Island'}),
  ee.Feature(ee.Geometry.Point([-149.83, -17.49]), {Station: 'Moorea'}),
  ee.Feature(ee.Geometry.Point([-64.66, 32.37]), {Station: 'Bermuda'}),
  ee.Feature(ee.Geometry.Point([34.95, 29.50]), {Station: 'Eilat'})
]);

Map.setOptions('SATELLITE');
Map.setCenter(0, 0, 2);

Map.addLayer(field_stations, {color: 'red'}, 'Research Stations');

print('Research stations', field_stations);
print('Station count', field_stations.size());
// Import Allen Coral Atlas
var aca = ee.Image('ACA/reef_habitat/v2_0');

print('Allen Coral Atlas', aca);

Map.addLayer(aca.select('benthic'), {},
  'Allen Coral Atlas - Benthic', false);
Map.setCenter(146.49992691, -18.63411616, 12);
var benthic = aca.select('benthic');

var coral = benthic.eq(15).selfMask();

Map.addLayer(coral.clip(
  ee.Geometry.Point([146.49992691, -18.63411616])
    .buffer(10000)
), {palette: ['ff00ff']}, 'Coral and Algae Habitat');

Map.setCenter(146.49992691, -18.63411616, 14);
print('Benthic class values',
  aca.get('benthic_class_values'));

print('Benthic class names',
  aca.get('benthic_class_names'));
  var buffered = ee.Feature(field_stations.first())
  .buffer(1000);

Map.addLayer(buffered, {color: 'cyan'},
  'Test Buffer - 1 km');

Map.centerObject(buffered, 13);
var bufferer = function(feature) {
  return feature.buffer(800);
};

var buffered_stations = field_stations.map(bufferer);

Map.addLayer(buffered_stations, {
  color: 'cyan'
}, 'All Station Buffers - 800m');

print('Buffered stations', buffered_stations);
var coral_area = coral
  .multiply(ee.Image.pixelArea())
  .reduceRegions({
    collection: buffered_stations,
    reducer: ee.Reducer.sum(),
    scale: 5
  });

print('Coral habitat area (m2)', coral_area);

print('Ranked stations', coral_area.sort('sum', false));
var ranked = coral_area
  .filter(ee.Filter.notNull(['sum']))
  .sort('sum', false);

print('Stations with valid results', ranked.size());

print(ui.Chart.feature.byFeature(
  ranked, 'Station', ['sum']
).setChartType('ColumnChart').setOptions({
  title: 'Coral/Algae Habitat within 800 m of Research Stations',
  hAxis: {title: 'Research Station'},
  vAxis: {title: 'Habitat Area (m²)'},
  colors: ['#008080'],
  legend: {position: 'none'}
}));
print('Station names', ranked.aggregate_array('Station'));
print('Habitat areas (m2)', ranked.aggregate_array('sum'));
Export.table.toDrive({
  collection: coral_area,
  description: 'Coral_Habitat_Research_Stations',
  fileNamePrefix: 'research_stations',
  fileFormat: 'CSV',
  selectors: ['Station', 'sum']
});
