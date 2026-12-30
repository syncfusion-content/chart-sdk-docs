---
layout: post
title: Appearance in JavaScript Linear Gauge | Syncfusion
description: Customize the appearance of the Syncfusion JavaScript Linear Gauge area, title, and container with background, border, margin, and container type options.
platform: chart-sdk
control: Linear Gauge
documentation: ug
domainurl: https://help.syncfusion.com/chart-sdk
appliesto: UI Component Suite, Chart SDK
---

# Appearance in JavaScript Linear Gauge

## Customizing the Linear Gauge area

The following properties are available in the [`LinearGauge`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge) to customize the Linear Gauge area.

* [`background`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge#background) - Applies the background color for the Linear Gauge.
* [`border`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge#border) - To customize the color and width of the border in Linear Gauge.
* [`margin`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge#margin) - To customize the margins of the Linear Gauge.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/linear-gauge/lineargauge-appearance-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/linear-gauge/lineargauge-appearance-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/linear-gauge/lineargauge-appearance-cs1" %}

## Setting up the Linear Gauge title

The title for the Linear Gauge can be set using [`title`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge#title) property in Linear Gauge. Its appearance can be customized using the [`titleStyle`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge#titlestyle) with the below properties.

* [`color`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/fontmodel#color) - Specifies the text color of the title.
* [`fontFamily`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/fontmodel#fontfamily) - Specifies the font family of the title.
* [`fontStyle`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/fontmodel#fontstyle) - Specifies the font style of the title.
* [`fontWeight`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/fontmodel#fontweight) - Specifies the font weight of the title.
* [`opacity`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/fontmodel#opacity) - Specifies the opacity of the title.
* [`size`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/fontmodel#size) - Specifies the font size of the title.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/linear-gauge/lineargauge-appearance-cs2/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/linear-gauge/lineargauge-appearance-cs2/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/linear-gauge/lineargauge-appearance-cs2" %}

## Customizing the Linear Gauge container

The area used to render the ranges and pointers at the center position of the gauge is called container. The following types of container to be applicable for Linear Gauge.

* Normal
* Rounded Rectangle
* Thermometer

The type of the container can be modified by using the [`type`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/containermodel#type) property in [`container`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge#container). The container can be customized by using the following properties in [`container`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge#container).

* [`offset`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/containermodel#offset) - To place the container with the specified distance from the axis of the Linear Gauge.
* [`width`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/containermodel#width) - To set the thickness of the container.
* [`height`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/containermodel#height) - To set the length of the container.
* [`backgroundColor`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/containermodel#backgroundcolor) - To set the background color of the container.
* [`border`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/containermodel#border) - To set the color and width for the border of the container.

### Normal

The **Normal** type will render the container as a rectangle and this is the default container type.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/linear-gauge/lineargauge-appearance-cs3/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/linear-gauge/lineargauge-appearance-cs3/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/linear-gauge/lineargauge-appearance-cs3" %}

### Rounded Rectangle

The **RoundedRectangle** type will render the container as a rectangle with rounded corner radius. The rounded corner radius of the container can be customized using the [`roundedCornerRadius`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge/containermodel#roundedcornerradius) property in [`container`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge#container).

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/linear-gauge/lineargauge-appearance-cs4/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/linear-gauge/lineargauge-appearance-cs4/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/linear-gauge/lineargauge-appearance-cs4" %}

### Thermometer

The **Thermometer** type will render the container similar to the appearance of thermometer.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/linear-gauge/lineargauge-appearance-cs5/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/linear-gauge/lineargauge-appearance-cs5/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/linear-gauge/lineargauge-appearance-cs5" %}

## Fitting the Linear Gauge to the control

The Linear Gauge component is rendered with margin by default. To remove the margin around the Linear Gauge, the [`allowMargin`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge#allowmargin) property in [`LinearGauge`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge) is set as **false**.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/linear-gauge/lineargauge-appearance-cs6/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/linear-gauge/lineargauge-appearance-cs6/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/linear-gauge/lineargauge-appearance-cs6" %}

>To use this feature, set the [`allowMargin`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge#allowmargin) property to **false**, the [`width`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge#width) property to **100%** and the properties of [`margin`](https://ej2.syncfusion.com/javascript/documentation/api/linear-gauge#margin) to **0**.