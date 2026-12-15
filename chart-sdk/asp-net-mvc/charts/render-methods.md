---
layout: post
title: Render Methods in ASP.NET MVC Charts | Syncfusion
description: Learn here all about Render Methods in Syncfusion ASP.NET MVC Charts component of Syncfusion Essential JS 2 and more.
platform: chart-sdk
control: Render Methods
documentation: ug
appliesto: UI Component Suite, Chart SDK
---

<!-- markdownlint-disable MD036 -->

# Render Methods in ASP.NET MVC Chart

Chart uses following rendering methods.

* SVG
* Canvas
* WebGL

SVG is the default rendering method. Use Canvas when the application needs to plot a large number of data points or perform high-frequency live updates. Use WebGL to render large Cartesian datasets on the GPU for high-performance rendering.

## SVG

SVG is used to render Chart by default for all browsers expect IE8 and old versions.

## Canvas

You can switch between SVG and Canvas rendering by using the `EnableCanvas` option. The canvas mode rendering is used in the following scenarios,

* Plotting large number of data points.
* Performing high frequency live updates.

**Limitations**

* Animation is not supported.

## WebGL

WebGL rendering draws large Cartesian chart series on the GPU using a WebGL canvas layered above the SVG elements, while axes, grid lines, legends, titles, and tooltips remain in SVG.

To use WebGL rendering, set [`BoostSettings.Enable`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Charts.ChartBoostSettings.html#Syncfusion_EJ2_Charts_ChartBoostSettings_Enable) to `true`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-mvc/charts/render-methods-cs1/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Render-methods.cs" %}
{% include code-snippet/chart-sdk/asp-net-mvc/charts/render-methods-cs1/render-methods.cs %}
{% endhighlight %}
{% endtabs %}

For full configuration options, see [WebGL Boost in ASP.NET MVC Charts](./webgl-boost).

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

- [WebGL Boost in ASP.NET MVC Charts](./webgl-boost)
- [Getting started with ASP.NET MVC Charts](./getting-started)
- [Appearance in ASP.NET MVC Charts](./appearance)
- [Print and export in ASP.NET MVC Charts](./chart-print)