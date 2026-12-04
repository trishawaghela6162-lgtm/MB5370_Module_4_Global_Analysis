// Import monthly climate data
var dataset = ee.ImageCollection('WORLDCLIM/V1/MONTHLY');
print(dataset);
// Get January and July climate images
var jan_climate = ee.Image('WORLDCLIM/V1/MONTHLY/01');
var july_climate = ee.Image('WORLDCLIM/V1/MONTHLY/07');

// Select average temperature and correct scaling
var jan_climate_avg = jan_climate.select('tavg').multiply(0.1);
var july_climate_avg = july_climate.select('tavg').multiply(0.1);

// Visualisation parameters
var meanTemperatureVis = {
  min: -40,
  max: 30,
  palette: ['blue', 'purple', 'cyan', 'green', 'yellow', 'red']
};

Map.addLayer(jan_climate_avg, meanTemperatureVis, 'janClimate');
Map.addLayer(july_climate_avg, meanTemperatureVis, 'julyClimate');
// Calculate mean annual temperature
var annualMeanTemperature = dataset
  .select('tavg')
  .mean()
  .multiply(0.1);

Map.setCenter(71.7, 52.4, 3);

Map.addLayer(annualMeanTemperature,
  meanTemperatureVis, 'Mean Annual Temperature');
  // Import Landsat images for 2017
var landsat = ee.ImageCollection('LANDSAT/LC08/C02/T1_TOA')
  .filterDate('2017-01-01', '2018-01-01');

var trueColour = landsat.select(['B4', 'B3', 'B2']);

var trueColourVis = {
  min: 0.0,
  max: 0.4
};

Map.setCenter(146.746, -19.529, 9);
Map.addLayer(trueColour, trueColourVis, 'True Colour Landsat');
// Create a median Landsat composite
var LandsatMedian = trueColour.median();

Map.addLayer(LandsatMedian, trueColourVis,
  'True Colour Median');
