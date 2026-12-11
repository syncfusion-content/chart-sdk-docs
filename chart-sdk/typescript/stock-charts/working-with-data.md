---
layout: post
title: Working with data in TypeScript Stock Chart | Syncfusion
description: Learn here all about Working with data in Syncfusion TypeScript Stock Chart of Syncfusion Essential JS 2 and more.
platform: chart-sdk
control: Stock Chart
documentation: ug
domainurl: https://help.syncfusion.com/chart-sdk
appliesto: UI Component Suite, Chart SDK
---
<!-- markdownlint-disable MD036 -->

# Working with data in TypeScript Stock Chart

Stock Chart can visualize data bound from local or remote data.

## Local Data

You can bind a simple JSON data to the chart using [`dataSource`](../api/stock-chart/stockSeriesModel#datasource) property in series.

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/stock-chart/working-with-data-cs1/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/stock-chart/working-with-data-cs1/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/stock-chart/working-with-data-cs1" %}

## Handling No Data

When no data is available to render in the stock chart, the `noDataTemplate` property can be used to display a custom layout within the chart area. This layout may include a message indicating the absence of data, a relevant image, or a button to initiate data loading. Styled text, images, or interactive elements can be incorporated to maintain design consistency and improve user guidance. Once data becomes available, the chart automatically updates to display the appropriate visualization.

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/stock-chart/working-with-data-cs2/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/stock-chart/working-with-data-cs2/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/stock-chart/working-with-data-cs2" %}

## Live Stock Chart

The Stock Chart can be updated in real time by pushing new and modified OHLC (open, high, low, close, volume) values into an existing candle series without re-rendering the entire chart. This is achieved with the help of the [`addPoint`](../api/stock-chart/stockSeries#addpoint) and [`setData`](../api/stock-chart/stockSeries#setdata) methods exposed on a [`StockSeries`](../api/stock-chart/stockSeries) instance.

* `setData(point, animationDuration)` – replaces the current forming candle with the supplied point. Use this when you want to update the price of the candle that is currently being built.
* `addPoint(point, animationDuration)` – appends a brand-new candle to the end of the series. Use this when a new time bucket starts (for example, every new minute on a one-minute candle).

A typical real-time workflow uses both methods together:

1. Start with a set of historical candles loaded through `dataSource`.
2. On every tick, call `setData` to mutate the values of the in-progress candle.
3. When the candle interval elapses, call `addPoint` to begin a new candle whose open price matches the previous close.

In the following example, simulated one-minute OHLC data is generated locally and the chart is updated every 100 ms (using `setInterval`) to demonstrate live behavior. The forming candle is updated with `setData`, and a new candle is appended with `addPoint` every ten ticks.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/stock-chart/getting-started-cs42/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/stock-chart/getting-started-cs42/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/stock-chart/getting-started-cs42" %}

## Data Grouping

Data grouping combines dense time-series points into larger time intervals (such as 5 minutes, 30 minutes, or 1 hour) so the chart stays readable and responsive. To use data grouping, inject the `DataGrouping` module into `StockChart` and configure `dataGrouping` on the series.

Configure the grouping behavior using the following properties on [`dataGrouping`](../api/stock-chart/stockChartDataGroupingSettingsModel):

* `enabled` – turns data grouping on or off for the series (default: `false`).
* `forced` – groups data even when all visible points already fit in the plot area (default: `false`).
* `groupAll` – groups the entire data set first and then crops the result to the visible range (default: `false`).
* `groupPixelWidth` – sets the target pixel width for each grouped point.
* `approximation` – specifies how points in a group are combined (`Average`, `Open`, `High`, `Low`, `Close`, or `Sum`).
* `units` – defines the allowed time units and multiples (for example, `intervalType: 'Minutes'` with `intervals: [30]`).
* `anchor` – sets the X-position of grouped points within their interval (`Start`, `Middle`, or `End`).
* `firstAnchor` / `lastAnchor` – overrides `anchor` for the first and last grouped points of the data set (also supports `FirstPoint` and `LastPoint`).

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/stock-chart/working-with-data-cs3/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/stock-chart/working-with-data-cs3/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/stock-chart/working-with-data-cs3" %}

### Sample controls

**Enabled**
Turns data grouping on or off for the series.
When it is off, the chart draws every raw point, and the other grouping controls have no effect.
Turn it off to compare the raw data with the grouped result.

**Forced**
Groups the data even when all visible points already fit in the plot area.
By default, the chart groups only when the points would crowd the chart.
Use it to see grouping without needing a larger data set.

**Group All**
Groups the complete series first, then crops the grouped result to the visible range.
By default, the chart crops first and then groups, so the groups can change as the visible range changes.
With Group All on, the groups stay the same while the visible range changes.

**Group Pixel Width**
Sets the target width, in pixels, of each grouped point.
Smaller values allow more groups on screen, so the time unit becomes shorter.
Larger values give fewer, wider groups, so the time unit becomes longer.

**Approximation**
Sets how the values in one group combine into one point.
Average gives the mean, Open gives the first value, Close gives the last value, High and Low give the extremes, and Sum adds the values.
Choose Average for a smooth trend and High or Low to keep the price extremes.

**Units**
Sets the time interval used for each group, such as 5 minutes, 15 minutes, 30 minutes, or 1 hour.
The chart picks a unit from this list so each group fits the Group Pixel Width target.
The sample lists all four units for every data count, so a 1-hour unit with few points can look sparse.

**Anchor**
Sets where each grouped point sits inside its time interval: Start, Middle, or End.
Start places the point at the beginning of its interval, which matches the time of the first raw point in the group.
End places it at the end, and Middle places it at the center.

**First Anchor**
Sets the anchor for the first grouped point of the whole data set only.
Inherit uses the Anchor value. First Point places the first grouped point exactly on the first raw point.
Use it when the first point must line up with the start of the data.

**Last Anchor**
Sets the anchor for the last grouped point of the whole data set only.
Inherit uses the Anchor value. Last Point places the last grouped point exactly on the last raw point.
Use it when the last point must line up with the end of the data.

## See Also

* [Series Types](./series-types)