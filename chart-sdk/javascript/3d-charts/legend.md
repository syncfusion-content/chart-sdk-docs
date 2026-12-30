---
layout: post
title: Legend in JavaScript 3D Chart | Syncfusion
description: Learn how to add and customize the legend in the Syncfusion JavaScript 3D Chart, including position, alignment, and title.
platform: chart-sdk
control: 3D Chart
documentation: ug
domainurl: https://help.syncfusion.com/chart-sdk
appliesto: UI Component Suite, Chart SDK
---
<!-- markdownlint-disable MD036 -->

# Legend in JavaScript 3D Chart

<!-- markdownlint-disable MD036 -->

Legend provides information about the series rendered in the 3D chart.

## Position and alignment

By using the [`position`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dlegendsettings#position) property, the legend can be positioned at left, right, top or bottom of the 3D chart. The legend is positioned at the bottom of the 3D chart, by default.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/legend-cs1" %}

The custom position helps you to position the legend anywhere in the 3D chart using x and y coordinates.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs2/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs2/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/legend-cs2" %}

### Legend reverse

The order of the legend items can be reversed by using the [`reverse`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dlegendsettings#reverse) property. By default, legend for the first series in the collection will be placed first.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs3/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs3/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/legend-cs3" %}

### Legend alignment

The legend can be aligned at near, far or center to the 3D chart using the [`alignment`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dlegendsettings#alignment) property.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs4/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs4/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/legend-cs4" %}

## Legend customization

To change the legend icon shape, [`legendShape`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dseries#legendshape) property in the [`series`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dseries) can be used. By default, the legend icon shape is `seriesType`.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs5/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs5/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/legend-cs5" %}

### Legend size

By default, legend takes 20% - 25% of the 3D chart's height horizontally, when it is placed on top or bottom position and 20% - 25% of the 3D chart's width vertically, when it is placed on left or right position. You can change this default legend size by using the [`height`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dlegendsettings#height) and [`width`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dlegendsettings#width) properties of the `legendSettings`.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs6/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs6/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/legend-cs6" %}

### Legend item size

The size of the legend items can be customized by using the [`shapeHeight`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dlegendsettings#shapeheight) and [`shapeWidth`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dlegendsettings#shapewidth) properties.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs7/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs7/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/legend-cs7" %}

### Paging for legend

Paging will be enabled by default, when the legend items exceeds the legend bounds. Each legend items can be viewed by navigating between the pages using navigation buttons.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs8/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs8/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/legend-cs8" %}

### Legend text wrap

When the legend text exceeds the container, the text can be wrapped by using the [`textWrap`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dlegendsettings#textwrap) property. End user can also wrap the legend text based on the [`maximumLabelWidth`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dlegendsettings#maximumlabelwidth) property.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs9/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs9/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/legend-cs9" %}

## Series selection through legend

By default, you can collapse the series visibility by clicking the legend. On the other hand, turn off the [`toggleVisibility`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dlegendsettings#togglevisibility) property if you must use a legend click to choose a series.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs10/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs10/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/legend-cs10" %}

## Collapsing legend item

By default, series name will be displayed as legend. To skip the legend for a particular series, you can give empty string to the series name.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs11/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs11/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/legend-cs11" %}

## Legend title

You can set title for legend using [`title`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dlegendsettings#title) property in [`legendSettings`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dlegendsettings). The [`size`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/fontmodel#size), [`color`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/fontmodel#color), [`opacity`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/fontmodel#opacity),[`fontStyle`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/fontmodel#fontstyle),  [`fontWeight`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/fontmodel#fontweight), [`fontFamily`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/fontmodel#fontfamily), [`textAlignment`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/fontmodel#textalignment), and [`textOverflow`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/fontmodel#textoverflow) of legend title can be customized by using the [`titleStyle`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dlegendsettings#titlestyle) property in [`legendSettings`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dlegendsettings). The [`titlePosition`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dlegendsettings#titleposition) is used to set the legend position in `Top`, `Left` and `Right` position. The [`maximumTitleWidth`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dlegendsettings#maximumtitlewidth) is used to set the width of the legend title. By default, it will be `100px`.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs12/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs12/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/legend-cs12" %}

## Arrow page navigation

The page number will always be visible while using legend paging. It is now possible to disable the page number and enable page navigation with the left and right arrows. The [`enablePages`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dlegendsettings#enablepages) property needs to be set to **false** in order to render the arrow page navigation.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs13/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs13/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/legend-cs13" %}

## Legend item padding

The [`itemPadding`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dlegendsettings#itempadding) property can be used to adjust the space between the legend items.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs14/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/legend-cs14/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/legend-cs14" %}

>Note: To use the legend feature, we need to inject the `Legend3D` module using `Chart3D.Inject(Legend3D)` method.
