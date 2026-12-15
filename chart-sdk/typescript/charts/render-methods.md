---
layout: post
title: Rendering methods in TypeScript Charts | Syncfusion
description: Learn here all about Render methods in Syncfusion TypeScript Charts control of Syncfusion Essential JS 2 and more.
platform: chart-sdk
control: Charts
documentation: ug
domainurl: https://help.syncfusion.com/chart-sdk
appliesto: UI Component Suite, Chart SDK
---

# Rendering methods in TypeScript Charts

The Chart supports the following rendering methods:

- SVG
- Canvas
- WebGL

SVG is the default rendering method. Use Canvas when the application needs to plot a large number of data points or perform high-frequency live updates. Use WebGL to render large Cartesian datasets on the GPU for high-performance rendering.

## SVG

SVG is used to render the Chart by default in modern browsers. It provides full support for Chart features such as animation, accessibility, interactivity, printing, and exporting.

No additional configuration is required to use SVG rendering.

## Canvas

Set the [`enableCanvas`](https://ej2.syncfusion.com/javascript/documentation/api/chart/chartmodel#enablecanvas) property to `true` to render the Chart using Canvas. The property accepts a Boolean value and defaults to `false`.

Canvas rendering is useful in the following scenarios:

- Plotting a large number of data points.
- Performing high-frequency live updates.

```javascript
var chartData = [
    { x: 1, y: 10 },
    { x: 2, y: 15 },
    { x: 3, y: 12 },
    { x: 4, y: 18 },
    { x: 5, y: 16 }
];
var chart = new ej.charts.Chart({
    enableCanvas: true,
    primaryXAxis: {
        valueType: 'Double',
        title: 'Index'
    },
    primaryYAxis: {
        title: 'Value'
    },
    series: [{
        dataSource: chartData,
        xName: 'x',
        yName: 'y',
        type: 'Line'
    }],
    title: 'Canvas Rendering'
}, '#element');
```

### Limitations

- Series animation is not supported in Canvas mode.
- Print and export quality can be lower than SVG when the Canvas is very large.
- Some SVG-specific accessibility hooks and events might not be available in Canvas mode.

> **Note:** Canvas rendering can improve performance for large datasets and frequent updates, but it can limit features that depend on individual SVG elements.

## WebGL

WebGL rendering draws large Cartesian chart series on the GPU using a WebGL canvas layered above the SVG elements, while axes, grid lines, legends, titles, and tooltips remain in SVG.

To use WebGL rendering, inject the `Boost` module and set [`boostSettings.enable`](https://ej2.syncfusion.com/documentation/api/chart/boostsettingsmodel#enable) to `true`.

```ts
import { Chart, LineSeries, Boost } from '@syncfusion/ej2-charts';

Chart.Inject(LineSeries, Boost);

let chartData: { x: number; y: number }[] = [];
for (let i = 0; i < 100000; i++) {
    chartData.push({ x: i, y: Math.random() * 100 });
}

let chart: Chart = new Chart({
    boostSettings: {
        enable: true
    },
    primaryXAxis: {
        valueType: 'Double'
    },
    primaryYAxis: {
        valueType: 'Double'
    },
    series: [{
        dataSource: chartData,
        xName: 'x',
        yName: 'y',
        type: 'Line'
    }],
    title: 'WebGL Rendering'
}, '#element');
```

For full configuration options, see [WebGL Boost in TypeScript Charts](./webgl-boost).

## SVG, Canvas, and WebGL comparison

| Feature | SVG | Canvas | WebGL |
|---|---|---|---|
| Default rendering method | Yes | No | No |
| Series animation | Supported | Not supported | Not supported |
| Large dataset performance | Moderate | High | Very high (GPU) |
| High-frequency updates | Moderate | High | High |
| Print and export quality | High | Moderate for very large canvases | High (WebGL content is captured as an image) |
| Accessibility | Full | Limited | Full for SVG elements |

## See also

- [WebGL Boost in TypeScript Charts](./webgl-boost)
- [Getting started with TypeScript Charts](./getting-started)
- [Appearance in TypeScript Charts](./appearance)
- [Print and export in TypeScript Charts](./chart-print)
- [Feature modules in TypeScript Charts](./feature-modules)
