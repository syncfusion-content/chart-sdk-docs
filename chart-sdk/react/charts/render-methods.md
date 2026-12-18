---
layout: post
title: Render methods in React Charts | Syncfusion
description: Learn how to use the render and refresh methods on Syncfusion React Charts to re-render the chart manually after data or option changes.
control: Render methods 
platform: chart-sdk
documentation: ug
domainurl: https://help.syncfusion.com/chart-sdk
appliesto: UI Component Suite, Chart SDK
---
<!-- markdownlint-disable MD036 -->

# Render methods in React Charts

The Chart component uses one of the following rendering methods. Choose the method that best matches your performance and feature requirements.

* SVG
* Canvas
* WebGL

SVG is the default rendering method. Use Canvas when the application needs to plot a large number of data points or perform high-frequency live updates. Use WebGL to render large Cartesian datasets on the GPU for high-performance rendering.

## SVG

SVG is used to render the Chart by default in all modern browsers. It provides high-fidelity visuals and full support for Chart features such as animation, accessibility, and interactivity.

## Canvas

Switch between SVG and Canvas rendering by setting the `enableCanvas` property to `true`. The canvas mode is useful in the following scenarios:

* Plotting a large number of data points.
* Performing high-frequency live updates.

The `enableCanvas` property accepts a boolean value (`true` or `false`) and defaults to `false`.

```ts
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, LineSeries } from '@syncfusion/ej2-react-charts';

<ChartComponent id="charts" enableCanvas={true} title="Sales Analysis">
  <Inject services={[LineSeries]} />
  <SeriesCollectionDirective>
    <SeriesDirective dataSource={data} xName="month" yName="sales" type="Line" />
  </SeriesCollectionDirective>
</ChartComponent>
```

**Limitations**

- Animation is not supported in canvas mode.
- Print and export quality may be lower than SVG for very large canvases.
- Some SVG-specific events and accessibility hooks may not be available in canvas mode.

> Note: Canvas rendering improves performance for very large datasets or high-frequency updates but may limit certain SVG-specific features.

## WebGL

WebGL rendering draws large Cartesian chart series on the GPU using a WebGL canvas layered above the SVG elements, while axes, grid lines, legends, titles, and tooltips remain in SVG.

To use WebGL rendering, inject the `Boost` module and set [`boostSettings.enable`](https://ej2.syncfusion.com/react/documentation/api/chart/chartmodel#boostsettings) to `true`.

{% raw %}
```ts
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, LineSeries, Boost } from '@syncfusion/ej2-react-charts';

const chartData: { x: number; y: number }[] = [];
for (let i = 0; i < 100000; i++) {
  chartData.push({ x: i, y: Math.random() * 100 });
}

<ChartComponent
  id="charts"
  boostSettings={{ enable: true }}
  primaryXAxis={{ valueType: 'Double' }}
  primaryYAxis={{ valueType: 'Double' }}
  title="WebGL Rendering"
>
  <Inject services={[LineSeries, Boost]} />
  <SeriesCollectionDirective>
    <SeriesDirective dataSource={chartData} xName="x" yName="y" type="Line" />
  </SeriesCollectionDirective>
</ChartComponent>
```
{% endraw %}

For full configuration options, see [WebGL Boost in React Charts](./webgl-boost).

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

* [WebGL Boost in React Charts](./webgl-boost)
* [Getting started with React Chart](getting-started)
* [Chart appearance](chart-appearance)
* [Chart dimensions](chart-dimensions)