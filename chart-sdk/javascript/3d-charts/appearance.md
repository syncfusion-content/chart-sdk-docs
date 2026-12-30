---
layout: post
title: Appearance in JavaScript 3D Chart | Syncfusion
description: Learn how to customize the appearance of the Syncfusion JavaScript 3D Chart using palettes, background, border, animation, and title.
platform: chart-sdk
control: 3D Chart
documentation: ug
domainurl: https://help.syncfusion.com/chart-sdk
appliesto: UI Component Suite, Chart SDK
---

# Appearance in JavaScript 3D Chart

## Custom color palette

The default color of series or points can be customized by providing a custom color palette of your choice by using the [`palettes`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dmodel#palettes) property.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/appearance-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/appearance-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/appearance-cs1" %}

## Data point customization

The color of an individual data point can be customized using the below options.

### Point color mapping

The color for the points can be bound from the [`dataSource`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dseries#datasource) for the series by utilizing the [`pointColorMapping`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dseries#pointcolormapping) property.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/appearance-cs2/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/appearance-cs2/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/appearance-cs2" %}

## Point level customization

The data label and fill color of each data point can be customized using the [`pointRender`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dpointrendereventargs) and [`textRender`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dtextrendereventargs) events.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/appearance-cs3/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/appearance-cs3/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/appearance-cs3" %}

<!-- markdownlint-disable MD036 -->

## Chart area customization

<!-- markdownlint-disable MD036 -->

**Customize the chart background**

The background color and border of the 3D chart can be customized using the [`background`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dmodel#background) and [`border`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dmodel#border) properties.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/appearance-cs4/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/appearance-cs4/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/appearance-cs4" %}

**Chart margin**

The 3D chart's margin can be set from its container using the [`margin`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dmodel#margin) property.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/appearance-cs5/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/appearance-cs5/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/appearance-cs5" %}

## Animation

To customize the animation for a particular series, the [`animation`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dseries#animation) property can be used. It can be enabled or disabled by using the [`enable`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/animationmodel#enable) property. The [`duration`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/animationmodel#duration) property specifies the duration of an animation and the [`delay`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/animationmodel#delay) property allows us to start the animation at desire time.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/appearance-cs6/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/appearance-cs6/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/appearance-cs6" %}

## Chart rotation

The 3D chart can be rotated by using the [`enableRotation`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dmodel#enablerotation) property.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/appearance-cs12/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/appearance-cs12/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/appearance-cs12" %}

## Title

The 3D chart can be given a title by using [`title`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dmodel#title) property, to show the information about the data plotted.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/appearance-cs7/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/appearance-cs7/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/appearance-cs7" %}

### Title position

By using the [`position`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/titlesettingsmodel#position) property in [`titleStyle`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dmodel#titlestyle), the [`title`](https://ej2.syncfusion.com/javascript/documentation/api/chart#title) can be positioned at left, right, top or bottom of the 3D chart. The title is positioned at the top of the 3D chart, by default.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/appearance-cs8/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/appearance-cs8/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/appearance-cs8" %}

The custom option is used to position the title anywhere in the 3D chart using [`x`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/titlesettingsmodel#x) and [`y`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/titlesettingsmodel#y) coordinates.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/appearance-cs9/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/appearance-cs9/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/appearance-cs9" %}

### Title alignment

The title can be aligned to the near, far, or center of the 3D chart by using the [`textAlignment`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/titlesettingsmodel#textalignment) property.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/appearance-cs10/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/appearance-cs10/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/appearance-cs10" %}

### Title customization

The [`titleStyle`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/chart3dmodel#titlestyle) property of the 3D chart provides options to customize the title by using the following properties.

* [`size`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/titlesettingsmodel#size) - Specifies the size of the title.
* [`color`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/titlesettingsmodel#color) - Specifies the color for the title. 
* [`fontFamily`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/titlesettingsmodel#fontfamily) - Specifies the font family for the title.
* [`fontWeight`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/titlesettingsmodel#fontweight) - Specifies the font weight of the title.
* [`fontStyle`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/titlesettingsmodel#fontstyle) - Specifies the font style for the title.
* [`opacity`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/titlesettingsmodel#opacity) - Specifies the opacity for the color of the title.
* [`textAlignment`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/titlesettingsmodel#textalignment) - Specifies the alignment of the title.
* [`textOverflow`](https://ej2.syncfusion.com/javascript/documentation/api/chart3d/titlesettingsmodel#textoverflow) - Specifies the overflow of the title.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/appearance-cs11/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/3d-charts/appearance-cs11/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/3d-charts/appearance-cs11" %}
