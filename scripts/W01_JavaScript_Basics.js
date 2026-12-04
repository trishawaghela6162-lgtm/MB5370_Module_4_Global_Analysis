
// MB5370 - Module 4
// Workshop 1 - Introduction to Earth Engine

print('Hello, World!');
// Variables: strings and numbers
var the_answer = 42;
var city = 'San Francisco';
var population = 873965;

print(the_answer);
print(city);
print(population);
// Lists
var cities = ['San Francisco', 'Los Angeles', 'New York', 'Atlanta'];
print(cities);
// Objects: storing structured data
var cityData = {
    'city': 'San Francisco',
    'coordinates': [-122.4194, 37.7749],
    'population': 873965
};

print(cityData);
// Functions
var my_hello_function = function(string) {
    return 'Hello ' + string + '!';
};
print(my_hello_function('world'));

var greet = function(name) {
    return 'Hello ' + name;
};
print(greet('World'));
print(greet('Readers'));
// Basic JavaScript computation
var a = 1;
var b = 2;

print(a);
var result = a + b;
print(result, 'javascript way');
// Earth Engine server-side computation
var eeResult = ee.Number(a).add(b);
print(eeResult, 'Earth Engine way');
// Generate a sequence of years
var yearList = ee.List.sequence(1980, 2020, 5);
print(yearList);
