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
- WebGL Boost

SVG is the default rendering method. Use Canvas when the application needs to plot a large number of data points or perform high-frequency live updates. Use WebGL Boost to render large Cartesian series on the GPU while keeping axes, grid lines, legends, titles, and tooltips in SVG.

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

## WebGL Boost

WebGL Boost renders large Cartesian chart series on the GPU on a single WebGL canvas placed above the SVG layer. Axes, grid lines, legends, titles, tooltips, and labels remain in SVG.

To enable WebGL Boost, inject the `Boost` module with `Chart.Inject(Boost)` and set `boostSettings.enable` to `true`.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/charts/render-methods-cs1/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/charts/render-methods-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/charts/render-methods-cs1" %}

### BoostSettings properties

Configure WebGL Boost on the chart using `boostSettings`:

| Property | Type | Default | Description |
|---|---|---|---|
| `enable` | `boolean` | `false` | Enables or disables WebGL Boost for the chart. |
| `seriesThreshold` | `number` | `50` | Number of boostable series at which all of them render with WebGL regardless of point count. |
| `useGPUTranslation` | `boolean` | `true` | Converts values to pixels in the vertex shader for Line and Scatter series on linear axes without empty points or markers. |
| `chunkSize` | `number` | `3000` | Number of points indexed per frame while building the hover index. |
| `pixelRatio` | `number` | `null` | Device pixel ratio for the WebGL canvas. `null` uses `window.devicePixelRatio`. |

### Series boostThreshold

Set `boostThreshold` (default `5000`) on a series to control the point count at which that series switches to WebGL. Set `boostThreshold` to `0` to disable WebGL Boost for that series.

### Limitations

- `enableCanvas: true`, Stock Chart, Polar/Radar, Pie/Accumulation, 3D, Sparkline, and Range Navigator charts are not boosted.
- Supported X-axis types are `Double` and `DateTime` (`Category`, `DateTimeCategory`, and `Logarithmic` stay on SVG).
- Y-axis `valueType` must be `Double`.
- Series with `pointColorMapping`, `marker.dataLabel.visible: true`, `errorBarColorMapping`, or `showNormalDistribution: true` (Histogram) stay on SVG.
- If WebGL context creation fails or is lost, the chart falls back to SVG and raises `boostFallback`.

## SVG, Canvas, and WebGL Boost comparison

| Feature | SVG | Canvas | WebGL Boost |
|---|---|---|---|
| Default rendering method | Yes | No | No |
| Series animation | Supported | Not supported | Not supported |
| Large dataset performance | Moderate | High | Very high (GPU) |
| High-frequency updates | Moderate | High | High |
| Print and export quality | High | Moderate for very large canvases | High (SVG + WebGL snapshot) |
| Accessibility | Full | Limited | Full for SVG elements |

## See also

- [Getting started with JavaScript Charts](./getting-started)
- [Appearance in JavaScript Charts](./appearance)
- [Print and export in JavaScript Charts](./chart-print)
- [Feature modules in JavaScript Charts](./feature-modules)