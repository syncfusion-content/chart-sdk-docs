---
layout: post
title: Ranges in JavaScript Linear Gauge | Syncfusion
description: Add and customize ranges in the JavaScript Linear Gauge with start, end, color, position, and gradient support to highlight value intervals.
platform: chart-sdk
control: Linear Gauge 
documentation: ug
domainurl: https://help.syncfusion.com/chart-sdk
appliesto: UI Component Suite, Chart SDK
---

# Ranges in JavaScript Linear Gauge

Range is the set of values in the axis. The range can be defined using the [`start`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/rangemodel#start) and [`end`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/rangemodel#end) properties in the [`ranges`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/rangemodel). Any number of ranges can be added to the Linear Gauge using the [`ranges`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/axismodel#ranges).

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/linear-gauge/ranges-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/linear-gauge/ranges-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/linear-gauge/ranges-cs1" %}

## Customizing the range

Ranges can be customized using the following properties in [`ranges`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/rangemodel).

* [`startWidth`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/rangemodel#startwidth) - To set the thickness of the range at the start axis value.
* [`endWidth`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/rangemodel#endwidth) -  To set the thickness of the range at the end axis value.
* [`color`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/rangemodel#color) - Customize the range color.
* [`position`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/rangemodel#position) -  To place the range. By default, the range is placed outside of the axis. To change the position, this property can be set as "**Inside**", "**Outside**", "**Cross**", or "**Auto**".
* [`Offset`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/rangemodel#offset) - To place the range with specified distance from the axis.
* [`border`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/rangemodel#border) - Customize color and width of range border.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/linear-gauge/ranges-cs2/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/linear-gauge/ranges-cs2/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/linear-gauge/ranges-cs2" %}

## Setting the range color of the labels

To set the color of the labels like the range color, set the [`useRangeColor`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/labelmodel#userangecolor) property as **true** in the [`labelStyle`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/axismodel#labelstyle).

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/linear-gauge/ranges-cs3/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/linear-gauge/ranges-cs3/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/linear-gauge/ranges-cs3" %}

## Multiple ranges

Multiple ranges can be added to the Linear Gauge by adding collections of [`range`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/rangemodel) in the [`ranges`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/axismodel#ranges) and customization of ranges can be done with [`range`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/rangemodel).

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/linear-gauge/ranges-cs4/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/linear-gauge/ranges-cs4/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/linear-gauge/ranges-cs4" %}

## Gradient Color

Gradient support allows the addition of multiple colors in the range. The following gradient types are supported in the Linear Gauge.

* Linear Gradient
* Radial Gradient

### Linear Gradient

Using linear-gradient, colors will be applied in a linear progression. The start value of the linear gradient can be set using the [`startValue`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/lineargradient#startvalue) property. The end value of the linear gradient will be set using the [`endValue`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/lineargradient#endvalue) property. The color stop values such as [`color`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/colorstopmodel#color), [`opacity`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/colorstopmodel#opacity), and [`offset`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/colorstopmodel#offset) to be defined in [`colorStop`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/lineargradient#colorstop).

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/linear-gauge/ranges-cs5/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/linear-gauge/ranges-cs5/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/linear-gauge/ranges-cs5" %}

### Radial Gradient

Using radial gradient, colors will be applied in circular progression. The inner circle position of the radial gradient will be set using the [`innerPosition`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/radialgradient#innerposition) property. The outer circle position of the radial gradient can be set using the [`outerPosition`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/radialgradient#outerposition) property. The color stop values such as [`color`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/colorstopmodel#color), [`opacity`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/colorstopmodel#opacity), and [`offset`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/colorstopmodel#offset) to be defined in[`colorStop`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/radialgradient#colorstop).

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/linear-gauge/ranges-cs6/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/linear-gauge/ranges-cs6/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/linear-gauge/ranges-cs6" %}

>If we set both gradients for the range, only the linear gradient gets rendered. If we set the [`startValue`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/lineargradient#startvalue) and [`endValue`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/lineargradient#endvalue) of the [`linearGradient`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/lineargradient) as empty strings, then the radial gradient gets rendered in the pointer of the Linear Gauge.
