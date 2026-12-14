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

WebGL Boost improves the rendering performance of large Cartesian chart datasets by using GPU-based rendering. Supported chart series are rendered on a WebGL canvas layered above the SVG elements, while axes, grid lines, legends, titles, tooltips, and data labels remain in SVG.

To enable WebGL Boost, inject the `Boost` module using `Chart.Inject(Boost)` and set [`boostSettings.enable`](https://ej2.syncfusion.com/documentation/api/chart/boostsettingsmodel#enable) to `true`.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/charts/render-methods-cs1/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/charts/render-methods-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/charts/render-methods-cs1" %}

### WebGL Boost Settings

The [`boostSettings`](https://ej2.syncfusion.com/documentation/api/chart/chartmodel#boostsettings) property allows you to configure WebGL Boost rendering behavior in the Chart component.

| Property | Type | Default | Description |
|---|---|---|---|
| [`enable`](https://ej2.syncfusion.com/documentation/api/chart/boostsettingsmodel#enable) | `boolean` | `false` | Enables or disables WebGL Boost rendering. |
| [`seriesThreshold`](https://ej2.syncfusion.com/documentation/api/chart/boostsettingsmodel#seriesthreshold) | `number` | `50` | Specifies the minimum number of boostable series required to enable WebGL rendering for all boostable series, regardless of their point count. |
| [`useGPUTranslation`](https://ej2.syncfusion.com/documentation/api/chart/boostsettingsmodel#usegputranslation) | `boolean` | `true` | Enables GPU-based coordinate translation for Line and Scatter series on linear axes without empty points or markers. |
| [`chunkSize`](https://ej2.syncfusion.com/documentation/api/chart/boostsettingsmodel#chunksize) | `number` | `3000` | Specifies the number of data points processed per frame when building the hover index. |
| [`pixelRatio`](https://ej2.syncfusion.com/documentation/api/chart/boostsettingsmodel#pixelratio) | `number` | `null` | Specifies the device pixel ratio for the WebGL canvas. When set to `null`, `window.devicePixelRatio` is used. |

### Series boostThreshold

Set [`boostThreshold`](https://ej2.syncfusion.com/documentation/api/chart/seriesmodel#boostthreshold) (default `5000`) on a series to control the point count at which that series switches to WebGL rendering. Set `boostThreshold` to `0` to disable WebGL Boost for that series.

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