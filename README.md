
# 🌍 MB5370 — Global Scale Analysis

**James Cook University | Master of Marine Biology**

## Project Overview

This repository documents my development of global-scale spatial analysis workflows using Google Earth Engine (GEE), integrating remote sensing, ecological datasets and cloud-based geospatial computing to investigate marine ecosystems.

## Research Objectives

- Explore global marine and terrestrial spatial datasets.
- Classify deep ocean environments using bathymetry and seabed slope.
- Investigate coastal population and nighttime light changes.
- Quantify coral/algae habitat surrounding marine research stations.
- Develop reproducible geospatial workflows and interactive visualisations.

## Repository Structure

| Script | Purpose |
|---|---|
| W01_JavaScript_Basics | JavaScript programming fundamentals |
| W01_Visualising_Spatial_Data | Elevation and protected area mapping |
| W01_Marine_Spatial_Data | Bathymetry and marine spatial analysis |
| W02_Image_Reducers | Raster statistics and image reducers |
| W02_Deep_Ocean_Ecosystems | Global deep ocean ecosystem classification |
| W03_Global_Coastal_Nightlights | Coastal population and nighttime light change |
| W04_Coral_Reef_Habitat_Analysis | Coral/algae habitat quantification |

The above represents the planned repository structure based on the scripts developed in Google Earth Engine.

## Datasets and Provenance

| Dataset | Application |
|---|---|
| CGIAR SRTM | Elevation and terrain analysis |
| NOAA ETOPO1 | Global bathymetry |
| World Database on Protected Areas | Protected area distribution |
| GPWv4 Population Count | Population change, 2000–2015 |
| NOAA DMSP-OLS | Nighttime light change, 2000–2013 |
| Allen Coral Atlas v2.0 | Benthic habitat classification |
| Natural Earth Coastline | Coastal spatial filtering |

## Methodology

1. Import and inspect spatial datasets.
2. Filter vector features using spatial and attribute queries.
3. Perform raster calculations and habitat classification.
4. Apply spatial buffers and regional reducers.
5. Generate maps, charts and ecological interpretations.
6. Export analytical outputs for further investigation.

## Key Outputs

### Deep Ocean Ecosystems

An interactive application displaying bathymetric ecosystem classes and marine protected areas.

[Explore the interactive application](https://mb5370-module-4.projects.earthengine.app/view/global-deep-ocean-ecosystems)

### Coastal Environmental Change

Population and nighttime light datasets were compared to investigate spatial changes across coastal environments.

Global asset exports remain pending verification. Coastal grid cells are used as spatial analysis units rather than ecological ecoregions.

### Coral Reef Habitat Analysis

Allen Coral Atlas data were used to quantify mapped coral/algae habitat within 800 m buffers surrounding ten marine research stations.

The resulting habitat areas were ranked, visualised and exported as a CSV table.

## Technical Challenges and Solutions

- Large feature collections exceeded console display limits; collection sizes were inspected instead.
- Global raster and vector processing encountered memory limitations.
- Local test regions were used to evaluate workflows before global processing.
- Benthic classification codes were inspected and corrected before habitat area calculations.

## Scientific Limitations

- Bathymetric thresholds provide approximate ecosystem classifications.
- Nighttime lights represent an indirect indicator of human activity.
- Coral/algae habitat classification does not directly measure live coral cover.
- Spatial resolution and dataset coverage influence analytical accuracy.

## Reproducibility

The workflows require:

- Google Earth Engine access
- A registered Google Cloud project
- Access to the referenced spatial datasets
- JavaScript scripts executed in the Earth Engine Code Editor

[Google Earth Engine Code Editor](https://code.earthengine.google.com/)

## Professional Development

This module strengthened my skills in spatial programming, remote sensing, cloud computing, ecological interpretation and reproducible marine science research.

## Marine Science ePortfolio

[View my professional ePortfolio](https://sites.google.com/view/trishawaghelamarinescienceepor/home)

---

**Trisha Waghela**  
Master of Marine Biology  
James Cook University, Australia
