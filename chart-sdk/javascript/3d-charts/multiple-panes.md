---
layout: post
title: Multiple Panes in JavaScript 3D Chart | Syncfusion
description: Learn how to split the Syncfusion JavaScript 3D Chart area into multiple rows and columns to create multiple panes.
platform: chart-sdk
control: 3D Chart 
documentation: ug
domainurl: https://help.syncfusion.com/chart-sdk
appliesto: UI Component Suite, Chart SDK
---

# Multiple Panes in JavaScript 3D Chart

The chart area can be divided into multiple panes using [`rows`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dmodel#rows) and [`columns`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dmodel#columns).

## Rows

To split the chart area vertically into number of rows, use [`rows`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dmodel#rows) property of the 3D chart.

* The space for each row can be allocated by using the [`height`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3drowmodel#height) property. The value can be either in percentage or in pixel.
* To associate a vertical axis to a particular row, specify its index to [`rowIndex`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3daxismodel#rowindex) property of the axis.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/multi-pane-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/multi-pane-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/multi-pane-cs1" %}

For spanning the vertical axis along multiple rows, use [`span`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3daxismodel#span)  property of an axis.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/multi-pane-cs2/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/multi-pane-cs2/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/multi-pane-cs2" %}

## Columns

To split the chart area horizontally into number of columns, use [`columns`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dmodel#columns) property of the 3D chart.

* The space for each column can be allocated by using the [`width`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dcolumnmodel#width) property. The given width can be either in percentage or in pixel.
* To associate a horizontal axis to a particular column, specify its index to [`columnIndex`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3daxismodel#columnindex) property of the axis.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/multi-pane-cs3/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/multi-pane-cs3/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/multi-pane-cs3" %}

For spanning the vertical axis along multiple column, you can use [`span`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3daxismodel#span) property of an axis.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/multi-pane-cs4/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/multi-pane-cs4/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/multi-pane-cs4" %}
