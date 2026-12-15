---
layout: post
title: Data Label in React Accumulation Charts | Syncfusion
description: Learn how to show point values on the Syncfusion React Accumulation Charts series using data labels with smart placement and template customization.
control: Data label 
platform: chart-sdk
documentation: ug
domainurl: https://help.syncfusion.com/chart-sdk
appliesto: UI Component Suite, Chart SDK
---

# Data Label in React Accumulation Charts

Data labels display the values or categories of data points directly on accumulation charts, making the information easier to understand. Smart data labels automatically adjust their positions to avoid overlapping, while connector lines help maintain clear associations between labels and their corresponding data points.

<img src="../../images/accumulation-datalabel.png" alt="Accumulation Chart with data labels displayed">

Data label can be added to a chart series by enabling the [`visible`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#visible) option in the dataLabel property.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs1/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs1/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/accumulation-chart/preview-sample/series/smartlabel-cs1" %}

>Note: To use the data label feature, inject the `DataLabel` module into the `services`.

## Positioning

Accumulation chart provides support for placing the data label either `inside` or `outside` the chart by using the `position` property.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs2/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs2/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/accumulation-chart/preview-sample/series/smartlabel-cs2" %}

## DataLabel rotation

Using `angle` property, you can rotate the data label by its given angle.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs3/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs3/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/accumulation-chart/preview-sample/series/smartlabel-cs3" %}

>Note: By default, when the `enableRotation` is true, the datalabel is rotated along the slice.

## Smart labels
Data labels will be arranged smartly without overlapping with each other. You can enable or disable this feature using the [`enableSmartLabels`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart#enablesmartlabels) property.
{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs4/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs4/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/accumulation-chart/preview-sample/series/smartlabel-cs4" %}

The [`enableSmartLabels`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationChartModel#enablesmartlabels) property is `true` by default. When it is enabled, the chart does the following for each label:

* A label with [`position`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#position) set to `Inside` that overlaps the previous label moves outside the slice and gets a connector line. This does not happen when [`enableRotation`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#enablerotation) is `true`.
* A label with [`position`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#position) set to `Outside` that overlaps the previous label, or whose connector line crosses it, moves along the pie edge until the overlap is gone.
* An `Outside` label that still overlaps another label, the chart title or another connector line after it moves is hidden.
* When [`maxWidth`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#maxwidth) is not set and [`textOverflow`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textoverflow) is `Ellipsis`, a label that goes past the chart area is hidden.

When [`enableSmartLabels`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationChartModel#enablesmartlabels) is `false`, labels stay at their calculated positions and can overlap.

The width, overflow, wrap and connector settings in the following sections work together with smart labels.

### Maximum width

The [`maxWidth`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#maxwidth) property sets the largest width, in pixels, that a data label can use. A label that is wider than [`maxWidth`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#maxwidth) is trimmed or wrapped, based on the [`textWrap`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textwrap) and [`textOverflow`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textoverflow) properties.

The default value of [`maxWidth`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#maxwidth) is `null`. When [`maxWidth`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#maxwidth) is not set, the chart calculates the width for each label:

* For a label with [`position`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#position) set to `Outside`, the width is the space between the label position and the left or right edge of the chart area, less 20 pixels of padding.
* For a label with [`position`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#position) set to `Inside`, the width is the thickness of the slice ring (the pie radius minus the inner radius), less 20 pixels. For a pie, the ring thickness is the full radius.

[`maxWidth`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#maxwidth) works with the other text properties as follows:

| [`textWrap`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textwrap) | [`textOverflow`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textoverflow) | Result when the label is wider than [`maxWidth`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#maxwidth) |
| --- | --- | --- |
| `Normal` | `Ellipsis` | The label stays on one line and ends with an ellipsis ("..."). |
| `Normal` | `Clip` | The label stays on one line, and the characters that do not fit are removed. No ellipsis is added. |
| `Wrap` | `Ellipsis` or `Clip` | The label breaks into several lines at spaces. Each line is at most [`maxWidth`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#maxwidth) wide. |
| `AnyWhere` | `Ellipsis` or `Clip` | The label breaks into several lines at any character. Each line is at most [`maxWidth`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#maxwidth) wide. |

When [`maxWidth`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#maxwidth) is set, the chart uses that width for both `Inside` and `Outside` labels (see [`position`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#position)), instead of the calculated width. A label narrower than [`maxWidth`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#maxwidth) is not changed. When the legend is visible and [`enableSmartLabels`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationChartModel#enablesmartlabels) is `true`, a label limited by [`maxWidth`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#maxwidth) that overlaps the legend is trimmed or wrapped again to fit beside it, and is hidden if it still overlaps.

In the following example, the outside labels are limited to 100 pixels, and [`textWrap`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textwrap) is set to `Wrap`, so long category names show as two lines.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs501/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs501/app/index.tsx %}
{% endhighlight %}
{% endtabs %}
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/accumulation-chart/preview-sample/series/smartlabel-cs501" %}

### Text overflow

The [`textOverflow`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textoverflow) property sets what happens to the part of a label that does not fit in its width. It accepts the following values:

* `Ellipsis` (default): the label is shortened and ends with "...".
* `Clip`: the characters that do not fit are removed, and no ellipsis is added.

The difference between the two values is that `Ellipsis` keeps room for the "..." and shows the reader that text was removed, while `Clip` shows as many characters as fit in the width.

[`textOverflow`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textoverflow) depends on the other text properties:

* With [`textWrap`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textwrap) set to `Normal`, [`textOverflow`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textoverflow) decides how the single line is shortened. For `Clip` to shorten a label before it is placed, set [`maxWidth`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#maxwidth). Without [`maxWidth`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#maxwidth), a `Clip` label is shown in full and is cut only where it reaches the chart area or the legend.
* With [`textWrap`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textwrap) set to `Wrap`, a single word that is longer than the line width is shortened with "..." when [`textOverflow`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textoverflow) is `Ellipsis`. When [`textOverflow`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textoverflow) is `Clip`, the word is kept whole on its own line.
* With [`textWrap`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textwrap) set to `AnyWhere`, every line already fits the width, so [`textOverflow`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textoverflow) has no visible effect.
* For a pie or doughnut with [`position`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#position) set to `Inside`, [`textWrap`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textwrap) set to `Normal` and [`textOverflow`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textoverflow) set to `Clip`, the labels are also clipped at the outer edge of the series.

In the following example, [`textOverflow`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textoverflow) is set to `Clip` and [`maxWidth`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#maxwidth) is set to 90 pixels. The long labels are cut at 90 pixels without an ellipsis.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs502/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs502/app/index.tsx %}
{% endhighlight %}
{% endtabs %}
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/accumulation-chart/preview-sample/series/smartlabel-cs502" %}

### Text trimming

Text trimming shortens a label that is wider than its available width. Trimming applies when [`textWrap`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textwrap) is `Normal`, which is the default, so a label always stays on one line. The [`textOverflow`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textoverflow) property decides whether the label is trimmed with an ellipsis or clipped.

The chart trims a label in these cases:

* The label is wider than [`maxWidth`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#maxwidth).
* [`maxWidth`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#maxwidth) is not set, and the label is wider than the calculated width described in [Maximum width](#maximum-width).
* [`maxWidth`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#maxwidth) is not set, and the label reaches the left or right edge of the chart area or overlaps the legend.

With `Ellipsis`, the chart removes characters from the end of the label until the text and "..." fit in the width. When [`enableRtl`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationChartModel#enablertl) is `true`, the "..." is placed at the start of the label. When you move the pointer over a label that ends with "...", a tooltip shows the full text.

With `Clip`, the chart removes characters from the end of the label until the remaining text fits. No space is kept for an ellipsis, so more characters are shown, and no tooltip is shown.

Note the following limitations:

* A label that is trimmed down to only "..." or to an empty string is hidden.
* When [`enableSmartLabels`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationChartModel#enablesmartlabels) is `true`, a label with [`position`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#position) set to `Outside` and [`textWrap`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textwrap) set to `Normal` can be moved up or down to a position with more room before it is trimmed.
* Text that contains the `<br>` tag is split into lines at each `<br>`, and is not trimmed or wrapped.
* Data labels that use [`template`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#template) are not trimmed.

In the following example, the doughnut labels are placed `Inside` by using [`position`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#position), and [`maxWidth`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#maxwidth) is not set. Each label is trimmed with an ellipsis to fit the width of the ring. Move the pointer over a label to see its full text.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs503/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs503/app/index.tsx %}
{% endhighlight %}
{% endtabs %}
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/accumulation-chart/preview-sample/series/smartlabel-cs503" %}

### Text wrapping

The [`textWrap`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textwrap) property sets whether a long label breaks into several lines. It accepts the following values:

* `Normal` (default): the label stays on one line. A long label is trimmed, as described in [Text trimming](#text-trimming).
* `Wrap`: the label breaks into lines at spaces. Words are added to a line until the next word does not fit, and that word starts a new line. A single word that is longer than the width gets its own line, and is shortened with "..." unless [`textOverflow`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textoverflow) is `Clip`.
* `AnyWhere`: the label breaks at any character when the line is full. Spaces are not used as preferred break points, so a word can be split across two lines. Long single words, such as product codes or URLs, fit the width this way.

The line width is [`maxWidth`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#maxwidth) when it is set. When [`maxWidth`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#maxwidth) is not set, the chart uses the calculated width described in [Maximum width](#maximum-width). For a label with [`position`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#position) set to `Outside` and no [`maxWidth`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#maxwidth), the lines are calculated again when smart labels ([`enableSmartLabels`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationChartModel#enablesmartlabels)) move the label to a new position.

Each line of a wrapped label is drawn as a separate line of text. The height of the label is the sum of the line heights, and the label background and border cover all the lines.

In the following example, [`textWrap`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textwrap) is set to `AnyWhere` and [`maxWidth`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#maxwidth) is set to 70 pixels. Long words such as "Telecommunications" break in the middle so that every line fits in 70 pixels. To break only at spaces, set [`textWrap`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textwrap) to `Wrap`.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs504/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs504/app/index.tsx %}
{% endhighlight %}
{% endtabs %}
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/accumulation-chart/preview-sample/series/smartlabel-cs504" %}

You can also break a label at fixed points by adding the `<br>` tag to the label text. In the following example, the labels are placed `Inside` by using [`position`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#position), with [`maxWidth`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#maxwidth), [`textWrap`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#textwrap) and [`enableRotation`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#enablerotation) set, and each label text contains a `<br>` tag, so every label is split into two lines at the tag.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs9/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs9/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/accumulation-chart/preview-sample/series/smartlabel-cs9" %}

### Connector line

A connector line joins a slice to its data label. The chart draws a connector line only for a label that is outside the slice. This is the case when [`position`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#position) is `Outside`, and when smart labels ([`enableSmartLabels`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationChartModel#enablesmartlabels)) move an `Inside` label outside because it overlaps another label. A label that stays `Inside` has no connector line. When [`enableRotation`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#enablerotation) is `true`, `Inside` labels are not moved outside, so they get no connector line.

Use the [`connectorStyle`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#connectorstyle) property to customize the connector line. It has the following properties:

| Property | Default | Description |
| --- | --- | --- |
| [`type`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/connectorModel#type) | `Line` | The shape of the line. `Line` draws a straight line. `Curve` draws a curved line. |
| [`color`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/connectorModel#color) | `null` | The line color. When it is not set, the line uses the color of its slice. |
| [`width`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/connectorModel#width) | `1` | The line thickness in pixels. |
| [`length`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/connectorModel#length) | `null` | The distance between the slice edge and the label, in pixels (`'30px'`) or as a percentage of the pie radius (`'10%'`). When it is not set, a pie or doughnut uses `'4%'`. |
| [`dashArray`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/connectorModel#dasharray) | `''` | The dash pattern of the line, such as `'4,2'`. An empty value draws a solid line. |

Smart labels change how connector lines are drawn:

* When [`enableSmartLabels`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationChartModel#enablesmartlabels) is `true`, the line starts at the edge of the slice. When they are disabled, the line starts inside the slice by the line width.
* When a label is moved to avoid an overlap, the line bends so that it ends with a short horizontal part next to the label.
* A label is hidden when its connector line would cross another label or pass through the series.

In the following example, the labels are placed `Outside` by using [`position`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#position), with a dashed, gray, straight connector line that is 1.5 pixels wide and 30 pixels long. The small slices at the top show how smart labels move labels and bend their connector lines.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs505/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs505/app/index.tsx %}
{% endhighlight %}
{% endtabs %}
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/accumulation-chart/preview-sample/series/smartlabel-cs505" %}

The following example uses a curved connector line ([`type`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/connectorModel#type) set to `Curve`) with a custom color, width, length and dash pattern.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs7/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs7/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/accumulation-chart/preview-sample/series/smartlabel-cs7" %}


## Format

Data label for the accumulation chart can be formatted using [`format`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationChartModel#format) property. You can use the global formatting options, such as 'n', 'p', and 'c'.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs5/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs5/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/accumulation-chart/preview-sample/series/smartlabel-cs5" %}
<table>
  <tr>
    <th>Value</th>
    <th>Format</th>
    <th>Resultant Value</th>
    <th>Description</th>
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
    <td>The number is rounded to 2 decimal places.</td>
  </tr>
   <tr>
    <td>1000</td>
    <td>n3</td>
    <td>1000.000</td>
    <td>The number is rounded to 3 decimal place.</td>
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
    <td>The number is converted to percentage with 2 decimal place.</td>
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
    <td>$1000.0</td>
    <td>The currency symbol is appended to number and number is rounded to 1 decimal place.</td>
  </tr>
   <tr>
    <td>1000</td>
    <td>c2</td>
    <td>$1000.00</td>
    <td>The currency symbol is appended to number and number is rounded to 2 decimal place.</td>
  </tr>
</table>

## Datalabel template

Label content can be formatted by using the template option. Inside the template, you can add the placeholder text `${point.x}` and `${point.y}` to display corresponding data points x & y value. Using [`template`](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart/accumulationDataLabelSettings#template)property, you can set data label template in chart.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs6/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs6/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/accumulation-chart/preview-sample/series/smartlabel-cs6" %}

## Text Mapping

The fill color and the text in the data source can be mapped to the chart using `pointColorMapping` and `name` properties, respectively.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/startangle-cs1/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/startangle-cs1/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/accumulation-chart/preview-sample/series/startangle-cs1" %}

## Customization

Individual text can be customized using the `textRender` event.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs8/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs8/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/accumulation-chart/preview-sample/series/smartlabel-cs8" %}

## Show percentages in data labels of pie chart

You can show the percentages in data labels of pie chart using `textRender` event and `template` option.

### Using textRender event

You can customize the data label of pie chart using [textRender](https://ej2.syncfusion.com/react/documentation/api/accumulation-chart#textrender) event as follows to show percentage.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs10/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs10/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/accumulation-chart/preview-sample/series/smartlabel-cs10" %}

### Using template

You can display the percentage values in data label of pie chart using `template` option.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs11/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/accumulation-chart/code-path/series/smartlabel-cs11/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/accumulation-chart/preview-sample/series/smartlabel-cs11" %}
