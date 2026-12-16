---
layout: post
title: Axis Break in ASP.NET Core Charts | Syncfusion
description: Learn how to configure and customize axis breaks in Syncfusion ASP.NET Core Charts to hide unused axis ranges and highlight scale discontinuities.
platform: chart-sdk
control: Charts
documentation: ug
domainurl: https://help.syncfusion.com/chart-sdk
appliesto: UI Component Suite, Chart SDK
---

# Axis Break in ASP.NET Core Charts

Axis breaks collapse an unused or large empty range on a chart axis into a small visual gap. This keeps data points with large value differences readable on the same chart without compressing smaller values.

## Basic configuration

Configure axis breaks by adding an `e-primaryyaxis-axisbreaks` collection inside an axis tag, such as `e-chart-primaryyaxis`. Use `e-primaryxaxis-axisbreaks` for the primary X axis, or `e-axisbreaks` inside `e-chart-axis` for a secondary axis. Each `e-primaryyaxis-axisbreak` tag supports the following core properties:

* `enable`: Enables or disables the break. When `false`, the range stays on the axis. Default is `false`.
* `start`: Start value of the hidden range. Default is `null`.
* `end`: End value of the hidden range. It must be greater than `start`. Default is `null`.
* `gap`: Width, in pixels, of the gap between the two axis segments. Setting `0` joins the segments with only the marker lines. Default is `10`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/axis-break/cs1/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Axis-break.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/axis-break/cs1/axis-break.cs %}
{% endhighlight %}
{% endtabs %}

## Break line types

Use `lineType`, `amplitude`, and `frequency` to control the shape of the two marker lines drawn at the edges of the break gap:

* `lineType`: Shape of the marker lines (`Wave`, `ZigZag`, `Curve`, or `None`). Default is `Wave`.
* `amplitude`: Height, in pixels, of a wave or zigzag. Default is `4`.
* `frequency`: Number of waves or zigzag peaks across the plot area. When `null`, one cycle per 20 px is used. Default is `null`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/axis-break/cs2/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Axis-break.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/axis-break/cs2/axis-break.cs %}
{% endhighlight %}
{% endtabs %}

## Appearance customization

Use `fill`, `opacity`, and `border` to style the break gap and its marker lines:

* `fill`: Fill color of the gap area, as a hex or rgba CSS color string. Default is `null`.
* `opacity`: Opacity of the gap fill, from `0` (fully transparent) to `1` (fully opaque). Default is `1`.
* `border`: Color and width of the marker lines. Default is `null`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/axis-break/cs3/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Axis-break.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/axis-break/cs3/axis-break.cs %}
{% endhighlight %}
{% endtabs %}

## Repeating axis breaks

You can repeat a break at a fixed interval across the axis using `isRepeat`, `repeatEvery`, and `repeatUntil`:

* `isRepeat`: Repeats the break at a fixed interval when `true`. Default is `false`.
* `repeatEvery`: Interval between repeats, in axis units. Default is `null`.
* `repeatUntil`: Value up to which the break repeats. Default is `null`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/axis-break/cs4/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Axis-break.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/axis-break/cs4/axis-break.cs %}
{% endhighlight %}
{% endtabs %}

## See Also

* [Axis Overview](./axis-overview)
* [Axis Customization](./axis-customization)
* [Multiple Panes](./multiple-panes)
