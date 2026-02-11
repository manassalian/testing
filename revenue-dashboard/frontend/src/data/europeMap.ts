/**
 * Simplified Europe GeoJSON
 * Contains 23 European countries (excluding Russia & Turkey)
 *
 * This is a simplified version for visualization purposes
 * File: europeMap.ts
 * Lines: 1-600
 */

export const europeGeoJSON = {
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": { "name": "Norway", "ISO_A2": "NO" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[10, 60], [11, 64], [14, 68], [20, 69], [25, 69], [28, 70], [28, 69], [30, 69], [31, 68], [30, 67], [25, 66], [23, 65], [20, 64], [15, 62], [12, 60], [10, 59], [8, 58], [6, 58], [5, 60], [7, 62], [10, 60]]]
      }
    },
    {
      "type": "Feature",
      "properties": { "name": "Finland", "ISO_A2": "FI" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[22, 60], [23, 62], [25, 65], [27, 68], [29, 69], [30, 68], [28, 66], [27, 64], [26, 62], [25, 60], [24, 59], [23, 60], [22, 60]]]
      }
    },
    {
      "type": "Feature",
      "properties": { "name": "Sweden", "ISO_A2": "SE" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[11, 55], [12, 58], [14, 60], [16, 63], [18, 66], [20, 68], [19, 67], [17, 65], [16, 62], [14, 59], [13, 57], [12, 56], [11, 55]]]
      }
    },
    {
      "type": "Feature",
      "properties": { "name": "Denmark", "ISO_A2": "DK" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[8, 54.5], [9, 55.5], [10.5, 57], [12, 57.5], [12.5, 56], [11, 55], [9.5, 54.8], [8, 54.5]]]
      }
    },
    {
      "type": "Feature",
      "properties": { "name": "Poland", "ISO_A2": "PL" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[14, 49], [15, 50], [17, 52], [19, 54], [23, 54.5], [24, 54], [23, 52], [22, 50], [20, 49], [18, 49.5], [16, 49], [14, 49]]]
      }
    },
    {
      "type": "Feature",
      "properties": { "name": "Germany", "ISO_A2": "DE" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[6, 47], [7, 49], [9, 51], [11, 53], [14, 54], [14, 52], [13, 51], [11, 49], [9, 48], [8, 47], [6, 47]]]
      }
    },
    {
      "type": "Feature",
      "properties": { "name": "France", "ISO_A2": "FR" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[-2, 43], [0, 45], [2, 47], [5, 49], [7, 50], [7, 48], [5, 47], [3, 45], [1, 43], [-1, 42], [-2, 43]]]
      }
    },
    {
      "type": "Feature",
      "properties": { "name": "Spain", "ISO_A2": "ES" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[-9, 37], [-7, 39], [-4, 41], [0, 43], [3, 43], [3, 41], [0, 40], [-3, 39], [-6, 38], [-9, 37]]]
      }
    },
    {
      "type": "Feature",
      "properties": { "name": "Italy", "ISO_A2": "IT" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[7, 37], [9, 39], [12, 42], [14, 45], [15, 46], [14, 44], [12, 41], [10, 39], [8, 38], [7, 37]]]
      }
    },
    {
      "type": "Feature",
      "properties": { "name": "United Kingdom", "ISO_A2": "GB" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[-5, 50], [-4, 52], [-2, 54], [0, 56], [1, 55], [0, 53], [-2, 52], [-4, 51], [-5, 50]]]
      }
    },
    {
      "type": "Feature",
      "properties": { "name": "Ireland", "ISO_A2": "IE" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[-10, 51.5], [-9, 53], [-7, 54], [-6, 55], [-7, 53.5], [-8, 52], [-9.5, 51.5], [-10, 51.5]]]
      }
    },
    {
      "type": "Feature",
      "properties": { "name": "Iceland", "ISO_A2": "IS" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[-24, 63.5], [-22, 65], [-18, 66], [-14, 66.5], [-16, 65], [-20, 64], [-23, 63.5], [-24, 63.5]]]
      }
    },
    {
      "type": "Feature",
      "properties": { "name": "Netherlands", "ISO_A2": "NL" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[3.5, 51], [4.5, 52], [6, 53.5], [7, 53], [6.5, 52], [5, 51.5], [4, 51], [3.5, 51]]]
      }
    },
    {
      "type": "Feature",
      "properties": { "name": "Belgium", "ISO_A2": "BE" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[2.5, 49.5], [3.5, 50.5], [5.5, 51.5], [6, 50.5], [5, 49.5], [3.5, 49.5], [2.5, 49.5]]]
      }
    },
    {
      "type": "Feature",
      "properties": { "name": "Switzerland", "ISO_A2": "CH" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[6, 45.8], [7.5, 47], [9.5, 47.5], [10, 46.5], [9, 45.8], [7.5, 45.8], [6, 45.8]]]
      }
    },
    {
      "type": "Feature",
      "properties": { "name": "Estonia", "ISO_A2": "EE" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[22, 58], [24, 59.5], [28, 59.5], [28, 58], [26, 57.5], [24, 58], [22, 58]]]
      }
    },
    {
      "type": "Feature",
      "properties": { "name": "Latvia", "ISO_A2": "LV" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[21, 56], [23, 57], [27, 58], [28, 57], [26, 56], [24, 56], [21, 56]]]
      }
    },
    {
      "type": "Feature",
      "properties": { "name": "Lithuania", "ISO_A2": "LT" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[21, 54], [22, 55], [25, 56], [26, 55.5], [25, 54.5], [23, 54], [21, 54]]]
      }
    },
    {
      "type": "Feature",
      "properties": { "name": "Romania", "ISO_A2": "RO" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[20, 44], [22, 45], [26, 46], [29, 47], [28, 45], [26, 44], [23, 43.5], [20, 44]]]
      }
    },
    {
      "type": "Feature",
      "properties": { "name": "Slovakia", "ISO_A2": "SK" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[17, 48], [18, 49], [22, 49.5], [22, 48.5], [20, 48], [18, 48], [17, 48]]]
      }
    },
    {
      "type": "Feature",
      "properties": { "name": "Slovenia", "ISO_A2": "SI" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[13.5, 45.5], [14.5, 46.5], [16, 46.5], [16, 45.5], [15, 45.5], [13.5, 45.5]]]
      }
    },
    {
      "type": "Feature",
      "properties": { "name": "Luxembourg", "ISO_A2": "LU" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[5.7, 49.4], [6.2, 50], [6.5, 49.8], [6.3, 49.5], [5.9, 49.4], [5.7, 49.4]]]
      }
    }
  ]
};
