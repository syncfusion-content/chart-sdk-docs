---
layout: post
title: Rendering Methods in Vue Charts | Syncfusion
description: Learn how to use chart render methods in Syncfusion Vue Charts to customize rendering behavior, improve visuals, and control chart elements.
control: Render methods 
platform: chart-sdk
documentation: ug
domainurl: https://help.syncfusion.com/chart-sdk
appliesto: UI Component Suite, Chart SDK
---
<!-- markdownlint-disable MD036 -->

# Rendering Methods in Vue Charts

Chart uses following three rendering methods.

* SVG
* Canvas
* WebGL

SVG is the default rendering method. Use Canvas when the application needs to plot a large number of data points or perform high-frequency live updates. Use WebGL to render large Cartesian datasets on the GPU for high-performance rendering.

## SVG

SVG is used to render the Chart by default for all browsers except IE8 and older versions.

## Canvas

Switch between SVG and Canvas rendering by using the `enableCanvas` option. The canvas mode is useful in the following scenarios:

* Plotting large number of data points.
* Performing high frequency live updates.

**Limitations**

- Animation is not supported in canvas mode.

Note: Canvas rendering improves performance for very large datasets or high-frequency updates but may limit certain SVG-specific features.

## WebGL

WebGL rendering draws large Cartesian chart series on the GPU using a WebGL canvas layered above the SVG elements, while axes, grid lines, legends, titles, and tooltips remain in SVG.

To use WebGL rendering, provide the `Boost` module in `provide` (`chart: [Boost]`) and set [`boostSettings.enable`](https://ej2.syncfusion.com/vue/documentation/api/chart/boostsettingsmodel#enable) to `true`.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/chart-sdk/vue/charts/render-methods-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/chart-sdk/vue/charts/render-methods-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/vue/charts/render-methods-cs1" %}

For full configuration options, see [WebGL Boost in Vue Charts](./webgl-boost).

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

- [WebGL Boost in Vue Charts](./webgl-boost)
- [Getting started with Vue Charts](./getting-started)
- [Appearance in Vue Charts](./appearance)
- [Print and export in Vue Charts](./chart-print)
- [Feature modules in Vue Charts](./feature-modules)