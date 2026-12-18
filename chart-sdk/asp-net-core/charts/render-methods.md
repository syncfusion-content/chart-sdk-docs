---
layout: post
title: Render Methods in ASP.NET Core Charts | Syncfusion
description: Learn here all about Render Methods in Syncfusion ASP.NET Core Charts component of Syncfusion Essential JS 2 and more.
platform: chart-sdk
control: Render Methods
documentation: ug
appliesto: UI Component Suite, Chart SDK
---

<!-- markdownlint-disable MD036 -->

# Render Methods in ASP.NET Core Charts

The chart supports the following rendering methods:

* SVG
* Canvas
* WebGL

## SVG

SVG is used to render the chart by default for all browsers except IE8 and older versions.

## Canvas

You can switch between SVG and canvas rendering by setting the `enableCanvas` property. The canvas rendering mode is used in the following scenarios:

* Plotting large number of data points.
* Performing high frequency live updates.

**Limitations**

* Animation is not supported.

The canvas mode has limited accessibility support compared to the SVG mode. The available features and rendered output may differ slightly between the two rendering modes.

## WebGL

WebGL rendering draws large Cartesian chart series on the GPU using a WebGL canvas layered above the SVG elements, while axes, grid lines, legends, titles, and tooltips remain in SVG.

To use WebGL rendering, configure the [boost settings tag helper](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartBoostSettings.html) with `enable="true"`.

```cshtml
<ejs-chart id="container" title="WebGL Rendering">
    <e-chart-boostsettings enable="true"></e-chart-boostsettings>
    <e-chart-primaryxaxis valueType="@Syncfusion.EJ2.Charts.ValueType.Double"></e-chart-primaryxaxis>
    <e-chart-primaryyaxis valueType="@Syncfusion.EJ2.Charts.ValueType.Double"></e-chart-primaryyaxis>
    <e-series-collection>
        <e-series dataSource="ViewBag.dataSource" xName="x" yName="y"
                  type="@Syncfusion.EJ2.Charts.ChartSeriesType.Line"></e-series>
    </e-series-collection>
</ejs-chart>
```

For full configuration options, see [WebGL Boost in ASP.NET Core Charts](./webgl-boost).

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

- [WebGL Boost in ASP.NET Core Charts](./webgl-boost)
- [Getting started with ASP.NET Core Charts](./getting-started)
- [Appearance in ASP.NET Core Charts](./appearance)
- [Print and export in ASP.NET Core Charts](./chart-print)