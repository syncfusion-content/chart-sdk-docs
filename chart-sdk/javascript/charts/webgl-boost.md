---
layout: post
title: WebGL Boost in JavaScript Charts | Syncfusion
description: Learn how to use WebGL Boost in Syncfusion JavaScript Charts to render large Cartesian datasets using GPU acceleration.
platform: chart-sdk
control: Chart
documentation: ug
domainurl: https://help.syncfusion.com/chart-sdk
appliesto: UI Component Suite, Chart SDK
---

# WebGL Boost in JavaScript Charts

WebGL Boost improves the rendering performance of large Cartesian chart datasets by using GPU-based rendering. Supported chart series are rendered on a WebGL canvas layered above the SVG elements, while axes, grid lines, legends, titles, and tooltips remain in SVG.

To use WebGL Boost, inject the `Boost` module using `Chart.Inject(Boost)` (or ensure it is available in the `ej.charts` namespace when using the CDN bundle) and configure [`boostSettings`](https://ej2.syncfusion.com/javascript/documentation/api/chart/chartmodel#boostsettings).

## WebGL Boost Settings

The [`boostSettings`](https://ej2.syncfusion.com/javascript/documentation/api/chart/chartmodel#boostsettings) property configures WebGL Boost rendering behavior at the chart level.

### Enabling WebGL Boost

Use [`boostSettings.enable`](https://ej2.syncfusion.com/javascript/documentation/api/chart/boostsettingsmodel#enable) to turn WebGL Boost on or off for the chart. It accepts a boolean value and defaults to `false`. When set to `true`, a series switches to WebGL rendering when its number of data points reaches its [`boostThreshold`](#series-level-boost-threshold), or when the number of series reaches [`seriesThreshold`](#series-count-threshold).

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/charts/render-methods-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/charts/render-methods-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/charts/render-methods-cs1" %}

### Series Count Threshold

Use [`boostSettings.seriesThreshold`](https://ej2.syncfusion.com/javascript/documentation/api/chart/boostsettingsmodel#seriesthreshold) to specify the minimum number of boostable series required to enable WebGL rendering for all boostable series, regardless of their individual point counts. The default value is `50`.

In the following example, the chart has 4 series with 100 data points each, and `seriesThreshold` is set to `3`. Because the number of series meets or exceeds the configured threshold, WebGL Boost is enabled for all 4 series even though each series has fewer points than the default `boostThreshold`.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/charts/webgl-boost-series-threshold-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/charts/webgl-boost-series-threshold-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/charts/webgl-boost-series-threshold-cs1" %}

### GPU Coordinate Translation

Use [`boostSettings.useGPUTranslation`](https://ej2.syncfusion.com/javascript/documentation/api/chart/boostsettingsmodel#usegputranslation) to convert data values to screen coordinates directly in the vertex shader. It defaults to `true` and applies to Line and Scatter series on linear axes without empty points or markers, making pan and zoom operations faster. Set it to `false` to translate the coordinates on the CPU instead.

### Hover Index Chunk Size

Use [`boostSettings.chunkSize`](https://ej2.syncfusion.com/javascript/documentation/api/chart/boostsettingsmodel#chunksize) to control how many data points are processed per frame while building the spatial hover index for tooltips, crosshairs, and selection. The default value is `3000`. Increase the value to finish building the index sooner, or decrease it to keep the page responsive while a very large dataset loads.

### Canvas Pixel Ratio

Use [`boostSettings.pixelRatio`](https://ej2.syncfusion.com/javascript/documentation/api/chart/boostsettingsmodel#pixelratio) to set the device pixel ratio for the WebGL canvas. It defaults to `null`, which uses `window.devicePixelRatio` for crisp rendering on high-DPI displays. Set a lower value, such as `1`, to reduce GPU memory use on high-DPI screens at the cost of sharpness.

## Series-Level Boost Threshold

Use [`boostThreshold`](https://ej2.syncfusion.com/javascript/documentation/api/chart/seriesmodel#boostthreshold) on an individual series to control the minimum number of data points required for that series to switch to WebGL rendering. The default value is `5000`. Setting `boostThreshold` to `0` disables WebGL Boost for that specific series.

In the following example, `boostThreshold` is set to `1000` on the series, so the 100,000-point series renders with WebGL.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/charts/webgl-boost-threshold-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/charts/webgl-boost-threshold-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/charts/webgl-boost-threshold-cs1" %}

## Limitations

- `enableCanvas: true`, Stock Chart, Polar/Radar, Pie/Accumulation, 3D, Sparkline, and Range Navigator charts are not boosted.
- Supported X-axis types are `Double` and `DateTime` (`Category`, `DateTimeCategory`, and `Logarithmic` stay on SVG).
- Y-axis `valueType` must be `Double`.
- Series with `pointColorMapping`, `marker.dataLabel.visible: true`, `errorBarColorMapping`, or `showNormalDistribution: true` (Histogram) stay on SVG.
- If WebGL context creation fails or is lost, the chart falls back to SVG and raises `boostFallback`.
