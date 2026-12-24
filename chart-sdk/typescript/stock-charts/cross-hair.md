---
layout: post
title: Cross hair in TypeScript Stock Chart | Syncfusion
description: Learn here all about Cross hair in Syncfusion TypeScript Stock Chart of Syncfusion Essential JS 2 and more.
platform: chart-sdk
control: Stock Chart
documentation: ug
domainurl: https://help.syncfusion.com/chart-sdk
appliesto: UI Component Suite, Chart SDK
---

# Cross hair in TypeScript Stock Chart

Crosshair has a vertical and horizontal line to view the value of the axis at mouse or touch position.

Crosshair lines can be enabled by using [`enable`](https://ej2.syncfusion.com/documentation/api/chart/crosshairsettingsmodel#enable) property in the `crosshair`.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/stock-chart/getting-started-cs12/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/stock-chart/getting-started-cs12/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/stock-chart/getting-started-cs12" %}

## Tooltip for axis

Tooltip label for an axis can be enabled by using [`enable`](https://ej2.syncfusion.com/documentation/api/chart/crosshairtooltipmodel#enable) property of `crosshairTooltip` in the corresponding axis.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/stock-chart/getting-started-cs13/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/stock-chart/getting-started-cs13/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/stock-chart/getting-started-cs13" %}

## Customization

The [`fill`](https://ej2.syncfusion.com/documentation/api/chart/crosshairtooltipmodel#fill) and [`textStyle`](https://ej2.syncfusion.com/documentation/api/chart/crosshairtooltipmodel#textstyle) property of the `crosshairTooltip` is used to customize the background color and font style of the crosshair label respectively. Color and width of the crosshair line can be customized by using the [`line`](https://ej2.syncfusion.com/documentation/api/chart/crosshairsettingsmodel#line) property in the crosshair.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/stock-chart/getting-started-cs14/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/stock-chart/getting-started-cs14/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/stock-chart/getting-started-cs14" %}

**Snap to data**

Enabling the [`snapToData`](https://ej2.syncfusion.com/documentation/api/chart/crosshairsettingsmodel#snaptodata) property in the crosshair aligns it with the nearest data point instead of following the exact mouse position.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/stock-chart/getting-started-cs39/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/stock-chart/getting-started-cs39/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/stock-chart/getting-started-cs39" %}

>Note: To use crosshair feature, we need to inject `Crosshair` module `StockChart.Inject(Crosshair)` method.

## Crosshair label customization

The [`crosshairLabelRender`](https://ej2.syncfusion.com/documentation/api/stock-chart/stockchartmodel#crosshairlabelrender) event is triggered before each crosshair axis label is rendered in the stock chart. This event provides the ability to customize the appearance and content of crosshair labels, or to conditionally prevent specific labels from being displayed.

The event arguments include:

* `text` – The default text for the crosshair label. You can modify this value to display custom content.
* `value` – The actual data value at the crosshair position.
* `axisName` – The name of the axis associated with the label.
* `axisOrientation` – The orientation of the axis, either `Horizontal` or `Vertical`.
* `textStyle` – Font properties for the label text, allowing customization of font family, size, weight, and color.
* `fill` – The background color of the crosshair label.
* `cancel` – Set this to **true** to prevent the label from being rendered.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/stock-chart/crosshair-label-render/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/stock-chart/crosshair-label-render/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/stock-chart/crosshair-label-render" %}
