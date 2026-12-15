---
layout: post
title: WebGL Boost in ASP.NET Core Charts | Syncfusion
description: Learn how to use WebGL Boost in Syncfusion ASP.NET Core Charts to render large Cartesian datasets using GPU acceleration.
platform: chart-sdk
control: Charts
documentation: ug
appliesto: UI Component Suite, Chart SDK
---

<!-- markdownlint-disable MD036 -->

# WebGL Boost in ASP.NET Core Charts

WebGL Boost improves the rendering performance of large Cartesian chart datasets by using GPU-based rendering. Supported chart series are rendered on a WebGL canvas layered above the SVG elements, while axes, grid lines, legends, titles, and tooltips remain in SVG.

To use WebGL Boost, configure [`e-chart-boostsettings`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartBoostSettings.html) on the `<ejs-chart>` tag helper.

## WebGL Boost Settings

The [`e-chart-boostsettings`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartBoostSettings.html) tag helper configures WebGL Boost rendering behavior at the chart level.

### Enabling WebGL Boost

Use [`enable`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartBoostSettings.html#Syncfusion_EJ2_Charts_ChartBoostSettings_Enable) to turn WebGL Boost on or off for the chart. It accepts a boolean value and defaults to `false`. When set to `true`, a series switches to WebGL rendering when its number of data points reaches its [`boostThreshold`](#series-level-boost-threshold), or when the number of series reaches [`seriesThreshold`](#series-count-threshold).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/render-methods-cs1/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Render-methods.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/render-methods-cs1/render-methods.cs %}
{% endhighlight %}
{% endtabs %}

### Series Count Threshold

Use [`seriesThreshold`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartBoostSettings.html#Syncfusion_EJ2_Charts_ChartBoostSettings_SeriesThreshold) to specify the minimum number of boostable series required to enable WebGL rendering for all boostable series, regardless of their individual point counts. The default value is `50`.

In the following example, the chart has 4 series with 100 data points each, and `seriesThreshold` is set to `3`. Because the number of series meets or exceeds the configured threshold, WebGL Boost is enabled for all 4 series even though each series has fewer points than the default `boostThreshold`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/webgl-boost-series-threshold-cs1/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Webgl-boost-series-threshold.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/webgl-boost-series-threshold-cs1/webgl-boost-series-threshold.cs %}
{% endhighlight %}
{% endtabs %}

### GPU Coordinate Translation

Use [`useGPUTranslation`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartBoostSettings.html#Syncfusion_EJ2_Charts_ChartBoostSettings_UseGPUTranslation) to convert data values to screen coordinates directly in the vertex shader. It defaults to `true` and applies to Line and Scatter series on linear axes without empty points or markers, making pan and zoom operations faster. Set it to `false` to translate the coordinates on the CPU instead.

### Hover Index Chunk Size

Use [`chunkSize`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartBoostSettings.html#Syncfusion_EJ2_Charts_ChartBoostSettings_ChunkSize) to control how many data points are processed per frame while building the spatial hover index for tooltips, crosshairs, and selection. The default value is `3000`. Increase the value to finish building the index sooner, or decrease it to keep the page responsive while a very large dataset loads.

### Canvas Pixel Ratio

Use [`pixelRatio`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartBoostSettings.html#Syncfusion_EJ2_Charts_ChartBoostSettings_PixelRatio) to set the device pixel ratio for the WebGL canvas. It defaults to `null`, which uses `window.devicePixelRatio` for crisp rendering on high-DPI displays. Set a lower value, such as `1`, to reduce GPU memory use on high-DPI screens at the cost of sharpness.

## Series-Level Boost Threshold

Use [`boostThreshold`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartSeries.html#Syncfusion_EJ2_Charts_ChartSeries_BoostThreshold) on an individual series to control the minimum number of data points required for that series to switch to WebGL rendering. The default value is `5000`. Setting `boostThreshold` to `0` disables WebGL Boost for that specific series.

In the following example, `boostThreshold` is set to `1000` on the series, so the 100,000-point series renders with WebGL.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/webgl-boost-threshold-cs1/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Webgl-boost-threshold.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/webgl-boost-threshold-cs1/webgl-boost-threshold.cs %}
{% endhighlight %}
{% endtabs %}

## Limitations

- `enableCanvas: true`, Stock Chart, Polar/Radar, Pie/Accumulation, 3D, Sparkline, and Range Navigator charts are not boosted.
- Supported X-axis types are `Double` and `DateTime` (`Category`, `DateTimeCategory`, and `Logarithmic` stay on SVG).
- Y-axis `valueType` must be `Double`.
- Series with `pointColorMapping`, `marker.dataLabel.visible: true`, `errorBarColorMapping`, or `showNormalDistribution: true` (Histogram) stay on SVG.
- If WebGL context creation fails or is lost, the chart falls back to SVG and raises `boostFallback`.
