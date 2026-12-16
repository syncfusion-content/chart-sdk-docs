---
layout: post
title: Axis Break in Vue Charts | Syncfusion
description: Learn how to configure and customize axis breaks in Syncfusion Vue Charts to hide unused axis ranges and highlight scale discontinuities.
platform: chart-sdk
control: Charts
documentation: ug
domainurl: https://help.syncfusion.com/chart-sdk
appliesto: UI Component Suite, Chart SDK
---

# Axis Break in Vue Charts

Axis breaks collapse an unused or large empty range on a chart axis into a small visual gap. This keeps data points with large value differences readable on the same chart without compressing smaller values.

## Basic configuration

Configure axis breaks through the `breaks` array on an axis, such as `primaryXAxis` or `primaryYAxis`. Each break object supports the following core properties:

* `enable`: Enables or disables the break. When `false`, the range stays on the axis. Default is `false`.
* `start`: Start value of the hidden range. For a DateTime axis, it accepts a `Date`, an ISO string, or a timestamp. Default is `null`.
* `end`: End value of the hidden range. It must be greater than `start`. Default is `null`.
* `gap`: Width, in pixels, of the gap between the two axis segments. Setting `0` joins the segments with only the marker lines. Default is `10`.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/chart-sdk/vue/charts/axis/axis-break-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/chart-sdk/vue/charts/axis/axis-break-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/vue/charts/axis/axis-break-cs1" %}

## Break line types

Use `lineType`, `amplitude`, and `frequency` to control the shape of the two marker lines drawn at the edges of the break gap:

* `lineType`: Shape of the marker lines (`Wave`, `ZigZag`, `Straight`, `Curve`, or `None`). Default is `'Wave'`.
* `amplitude`: Height, in pixels, of a wave or zigzag. Ignored for `Straight`, `Curve`, and `None`. Default is `4`.
* `frequency`: Number of waves or zigzag peaks across the plot area. When `null`, one cycle per 20 px is used. Default is `null`.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/chart-sdk/vue/charts/axis/axis-break-cs2/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/chart-sdk/vue/charts/axis/axis-break-cs2/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/vue/charts/axis/axis-break-cs2" %}

## Appearance customization

Use `fill`, `opacity`, and `border` to style the break gap and its marker lines:

* `fill`: Fill color of the gap area. When `null` or transparent, the gap is removed: the series is clipped out of it and the chart background is drawn over labels and markers. When set, the fill is drawn above the series at the configured `opacity` and the content beneath stays visible. Default is `null`.
* `opacity`: Opacity of the gap fill. Applies only when `fill` is set; content behind the gap stays visible through it. Default is `0.9`.
* `border`: Stroke of the marker lines (`color` and `width`). A `null` color uses the axis line color of the theme. Default is `{ color: null, width: 1 }`.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/chart-sdk/vue/charts/axis/axis-break-cs3/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/chart-sdk/vue/charts/axis/axis-break-cs3/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/vue/charts/axis/axis-break-cs3" %}

## Repeating axis breaks

You can repeat a break at a fixed interval across the axis using `isRepeat`, `repeatEvery`, and `repeatUntil`:

* `isRepeat`: Repeats the break at a fixed interval when `true`. Default is `false`.
* `repeatEvery`: Interval between repeats, in axis units. For a DateTime axis, this value is in milliseconds. Default is `null`.
* `repeatUntil`: Last value at which a repeat may start. When `null`, the break repeats up to the axis maximum. Default is `null`.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/chart-sdk/vue/charts/axis/axis-break-cs4/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/chart-sdk/vue/charts/axis/axis-break-cs4/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/vue/charts/axis/axis-break-cs4" %}

## See Also

* [Axis Overview](./axis-overview)
* [Axis Customization](./axis-customization)
* [Multiple Panes](./multiple-panes)
