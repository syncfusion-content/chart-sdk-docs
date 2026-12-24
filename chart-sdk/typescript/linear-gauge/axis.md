---
layout: post
title: Axes in TypeScript Linear Gauge | Syncfusion
description: Configure axes, ticks, labels, and orientation in the TypeScript Linear Gauge for clear numeric scale rendering.
platform: chart-sdk
control: Linear Gauge 
documentation: ug
domainurl: https://help.syncfusion.com/chart-sdk
appliesto: UI Component Suite, Chart SDK
---

# Axis in TypeScript Linear Gauge

Axis is used to indicate the numeric values in the linear scale. The Linear Gauge component can have any number of axes. The sub-elements of an axis are line, ticks, labels, ranges, and pointers.

## Setting the start value and end value of the axis

The start value and end value for the Linear Gauge can be set using the [`minimum`](https://ej2.syncfusion.com/documentation/api/linear-gauge/axismodel#minimum) and [`maximum`](https://ej2.syncfusion.com/documentation/api/linear-gauge/axismodel#maximum) properties in the [`axes`](https://ej2.syncfusion.com/documentation/api/linear-gauge/axismodel) respectively. By default, the start value of the axis is **0** and the end value of the axis is **100**.

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs1/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs1/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/linear-gauge/axis-cs1" %}

## Line Customization

The following properties in the [`line`](https://ej2.syncfusion.com/documentation/api/linear-gauge/linemodel) can be used to customize the axis line in the Linear Gauge.

* [`height`](https://ej2.syncfusion.com/documentation/api/linear-gauge/linemodel#height) - To set the length of the axis line.
* [`width`](https://ej2.syncfusion.com/documentation/api/linear-gauge/linemodel#width) - To set the thickness of the axis line.
* [`color`](https://ej2.syncfusion.com/documentation/api/linear-gauge/linemodel#color) - To set the color of the axis line.
* [`offset`](https://ej2.syncfusion.com/documentation/api/linear-gauge/linemodel#offset) - To render the axis line with the specified distance from the Linear Gauge.

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs2/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs2/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/linear-gauge/axis-cs2" %}

## Ticks Customization

Ticks are used to specify the interval in the axis. Ticks are of two types, major ticks and minor ticks. The following properties in the [`majorTicks`](https://ej2.syncfusion.com/documentation/api/linear-gauge/axismodel#majorticks) and [`minorTicks`](https://ej2.syncfusion.com/documentation/api/linear-gauge/axismodel#minorticks) can be used to customize the major ticks and minor ticks respectively

* [`height`](https://ej2.syncfusion.com/documentation/api/linear-gauge/tickmodel#height) - To set the length of the major and minor ticks in pixel values.
* [`color`](https://ej2.syncfusion.com/documentation/api/linear-gauge/tickmodel#color) - To set the color of the major and minor ticks of the Linear Gauge.
* [`width`](https://ej2.syncfusion.com/documentation/api/linear-gauge/tickmodel#width) - To set the thickness of the major and minor ticks in pixel values.
* [`interval`](https://ej2.syncfusion.com/documentation/api/linear-gauge/tickmodel#interval) - To set the interval for the major ticks and minor ticks in the Linear Gauge.


 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs3/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs3/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/linear-gauge/axis-cs3" %}

### Positioning the ticks

The minor and major ticks can be positioned by using [`offset`](https://ej2.syncfusion.com/documentation/api/linear-gauge/tickmodel#offset) and [`position`](https://ej2.syncfusion.com/documentation/api/linear-gauge/tickmodel#position) properties. The [`offset`](https://ej2.syncfusion.com/documentation/api/linear-gauge/tickmodel#offset) is used to render the ticks with the specified distance from the axis. By default, the offset value is **0**. The possible values of the [`position`](https://ej2.syncfusion.com/documentation/api/linear-gauge/tickmodel#position) property are **Inside**, **Outside**, **Cross**, and **Auto**. By default, the ticks will be placed inside the axis.

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs4/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs4/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/linear-gauge/axis-cs4" %}

## Labels Customization

The style of the labels can be customized using the following properties in the [`font`](https://ej2.syncfusion.com/documentation/api/linear-gauge/labelmodel#font) property in [`labelStyle`](https://ej2.syncfusion.com/documentation/api/linear-gauge/labelmodel).

* [`color`](https://ej2.syncfusion.com/documentation/api/linear-gauge/font#color) - To set the color of the axis label.
* [`fontFamily`](https://ej2.syncfusion.com/documentation/api/linear-gauge/fontmodel#fontfamily) - To set the font family of the axis label.
* [`fontStyle`](https://ej2.syncfusion.com/documentation/api/linear-gauge/fontmodel#fontstyle) - To set the font style of the axis label.
* [`fontWeight`](https://ej2.syncfusion.com/documentation/api/linear-gauge/fontmodel#fontweight) - To set the font weight of the axis label.
* [`opacity`](https://ej2.syncfusion.com/documentation/api/linear-gauge/fontmodel#opacity) - To set the opacity of the axis label.
* [`size`](https://ej2.syncfusion.com/documentation/api/linear-gauge/fontmodel#size) - To set the size of the axis label.

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs5/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs5/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/linear-gauge/axis-cs5" %}

### Positioning the axis label

Labels can be positioned by using [`offset`](https://ej2.syncfusion.com/documentation/api/linear-gauge/labelmodel#offset) and [`position`](https://ej2.syncfusion.com/documentation/api/linear-gauge/labelmodel#position) properties in the [`labelStyle`](https://ej2.syncfusion.com/documentation/api/linear-gauge/labelmodel). The [`offset`](https://ej2.syncfusion.com/documentation/api/linear-gauge/labelmodel#offset) defines the distance between the labels and ticks. By default, the offset value is **0**. The possible values of the [`position`](https://ej2.syncfusion.com/documentation/api/linear-gauge/labelmodel#position) property are **Inside**, **Outside**, **Cross**, and **Auto**. By default, labels will be placed inside the axis.

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs6/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs6/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/linear-gauge/axis-cs6" %}

### Customizing the display of the last label

If the last label is not in the visible range, it will be hidden by default. The last label can be made visible by setting the [`showLastLabel`](https://ej2.syncfusion.com/documentation/api/linear-gauge/axis#showlastlabel) property as **true** in the [`axes`](https://ej2.syncfusion.com/documentation/api/linear-gauge/axismodel).

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs7/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs7/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/linear-gauge/axis-cs7" %}

### Label Format

Axis labels in the Linear Gauge control can be formatted using the [`format`](https://ej2.syncfusion.com/documentation/api/linear-gauge/labelmodel#format) property in the [`labelStyle`](https://ej2.syncfusion.com/documentation/api/linear-gauge/axis#labelstyle). It is used to render the axis labels in a certain format or to add a user-defined unit in the label. It works with the help of placeholder like **{value}°C**, where **value** represents the axis value. For example, 20°C.

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs8/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs8/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/linear-gauge/axis-cs8" %}

### Displaying numeric format in labels

The numeric formats such as currency, percentage, and so on can be displayed in the labels of the Linear Gauge using the [`format`](https://ej2.syncfusion.com/documentation/api/linear-gauge/lineargaugemodel#format) property in the Linear Gauge component. The following table describes the result of applying some commonly used label formats on numeric values.

<table>
<tr>
<td><b>Label Value</b></td>
<td><b>Label Format property value</b></td>
<td><b>Result </b></td>
<td><b>Description </b></td>
</tr>
<tr>
<td>1000</td>
<td>n1</td>
<td>1000.0</td>
<td>The number is rounded to 1 decimal place.</td>
</tr>
<tr>
<td>1000</td>
<td>n2</td>
<td>1000.00</td>
<td>The number is rounded to 2 decimal place.</td>
</tr>
<tr>
<td>1000</td>
<td>n3</td>
<td>1000.000</td>
<td>The Number is rounded to 3 decimal place.</td>
</tr>
<tr>
<td>0.01</td>
<td>p1</td>
<td>1.0%</td>
<td>The number is converted to percentage with 1 decimal place.</td>
</tr>
<tr>
<td>0.01</td>
<td>p2</td>
<td>1.00%</td>
<td>The Number is converted to percentage with 2 decimal place.</td>
</tr>
<tr>
<td>0.01</td>
<td>p3</td>
<td>1.000%</td>
<td>The number is converted to percentage with 3 decimal place.</td>
</tr>
<tr>
<td>1000</td>
<td>c1</td>
<td>$1,000.0</td>
<td>The currency symbol is appended to number and number is rounded to 1 decimal place.</td>
</tr>
<tr>
<td>1000</td>
<td>c2</td>
<td>$1,000.00</td>
<td>The currency symbol is appended to number and number is rounded to 2 decimal place.</td>
</tr>
</table>

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs9/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs9/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/linear-gauge/axis-cs9" %}

## Orientation

By default, the Linear Gauge is rendered vertically. To change its orientation, the [`orientation`](https://ej2.syncfusion.com/documentation/api/linear-gauge/lineargaugemodel#orientation) property must be set to **Horizontal**.

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs10/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs10/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/linear-gauge/axis-cs10" %}

## Inverted Axis

The axis of the Linear Gauge component can be inversed by setting the [`isInversed`](https://ej2.syncfusion.com/documentation/api/linear-gauge/axis#isinversed) property to **true** in the [`axes`](https://ej2.syncfusion.com/documentation/api/linear-gauge/axismodel).

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs11/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs11/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/linear-gauge/axis-cs11" %}

## Opposed Axis

To place an axis opposite from its original position, [`opposedPosition`](https://ej2.syncfusion.com/documentation/api/linear-gauge/axis#opposedposition) property in the [`axes`](https://ej2.syncfusion.com/documentation/api/linear-gauge/axismodel) must be set as **true**.

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs12/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs12/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/linear-gauge/axis-cs12" %}

## Multiple Axes

Multiple axes can be added to the Linear Gauge by adding multiple [`axis`](https://ej2.syncfusion.com/documentation/api/linear-gauge/axismodel) object in the [`axes`](https://ej2.syncfusion.com/documentation/api/linear-gauge/lineargaugemodel#axes) and customization can be done with the [`axis`](https://ej2.syncfusion.com/documentation/api/linear-gauge/axismodel). Each axis can be customized separately as shown in the following example.

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs13/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/linear-gauge/axis-cs13/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/linear-gauge/axis-cs13" %}