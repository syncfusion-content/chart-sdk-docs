---
layout: post
title: Working with Data in React Stock Chart | Syncfusion
description: Learn how to bind JSON data to the Syncfusion React Stock Chart Component by mapping fields to date, open, high, low, and close.
control: Working with data 
platform: chart-sdk
documentation: ug
domainurl: https://help.syncfusion.com/chart-sdk
appliesto: UI Component Suite, Chart SDK
---
<!-- markdownlint-disable MD036 -->

# Working with Data in React Stock Chart

Stock Chart can visualizes data bound from local or remote data.

## Local Data

You can bind a simple JSON data to the chart using [`dataSource`](https://ej2.syncfusion.com/react/documentation/api/stock-chart/stockSeriesModel#datasource) property in series.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/stock-chart/code-path/working-with-data-cs3/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/stock-chart/code-path/working-with-data-cs3/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/stock-chart/working-with-data-cs3" %}

## Handling No Data

When no data is available to render in the stock chart, the `noDataTemplate` property can be used to display a custom layout within the chart area. This layout may include a message indicating the absence of data, a relevant image, or a button to initiate data loading. Styled text, images, or interactive elements can be incorporated to maintain design consistency and improve user guidance. Once data becomes available, the chart automatically updates to display the appropriate visualization.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/stock-chart/code-path/working-with-data-cs4/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/stock-chart/code-path/working-with-data-cs4/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/stock-chart/working-with-data-cs4" %}

## Live Stock Chart

The Stock Chart can be updated in real time by pushing new and modified OHLC (open, high, low, close, volume) values into an existing candle series without re-rendering the entire chart. This is achieved with the help of the [`addPoint`](https://ej2.syncfusion.com/react/documentation/api/stock-chart/stockSeries#addpoint) and [`setData`](https://ej2.syncfusion.com/react/documentation/api/stock-chart/stockSeries#setdata) methods exposed on a [`StockSeries`](https://ej2.syncfusion.com/react/documentation/api/stock-chart/stockSeries) instance.

* `setData(point, animationDuration)` – replaces the current forming candle with the supplied point. Use this when you want to update the price of the candle that is currently being built.
* `addPoint(point, animationDuration)` – appends a brand-new candle to the end of the series. Use this when a new time bucket starts (for example, every new minute on a one-minute candle).

A typical real-time workflow uses both methods together:

1. Start with a set of historical candles loaded through `dataSource`.
2. On every tick, call `setData` to mutate the values of the in-progress candle.
3. When the candle interval elapses, call `addPoint` to begin a new candle whose open price matches the previous close.

In the following example, simulated one-minute OHLC data is generated locally and the chart is updated every 100 ms (using `setInterval`) to demonstrate live behavior. The forming candle is updated with `setData`, and a new candle is appended with `addPoint` every ten ticks.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/stock-chart/code-path/getting-started-cs42/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/stock-chart/code-path/getting-started-cs42/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/stock-chart/getting-started-cs42" %}

## Data Grouping

Data grouping combines dense time-series points into larger time intervals (such as 5 minutes, 30 minutes, or 1 hour) so the chart stays readable and responsive. To use data grouping, inject the `DataGrouping` module into `StockChartComponent` and configure [`dataGrouping`](https://ej2.syncfusion.com/react/documentation/api/stock-chart/stockChartDataGroupingSettingsModel) on the series.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/stock-chart/code-path/working-with-data-cs5/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/stock-chart/code-path/working-with-data-cs5/app/index.tsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/chart-sdk/react/stock-chart/code-path/working-with-data-cs5/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/stock-chart/working-with-data-cs5" %}

### Forced Grouping

By default, the chart groups data only when the visible points would crowd the plot area. Set [`forced`](https://ej2.syncfusion.com/react/documentation/api/stock-chart/stockChartDataGroupingSettingsModel#forced) to `true` to group data points even when all visible points already fit in the plot area.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/stock-chart/code-path/working-with-data-cs6/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/stock-chart/code-path/working-with-data-cs6/app/index.tsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/chart-sdk/react/stock-chart/code-path/working-with-data-cs6/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/stock-chart/working-with-data-cs6" %}

### Group All

By default, the chart crops the series to the visible range first and then groups the visible points, which means group boundaries can shift as you pan or zoom. Set [`groupAll`](https://ej2.syncfusion.com/react/documentation/api/stock-chart/stockChartDataGroupingSettingsModel#groupall) to `true` to group the complete series first and then crop the grouped result to the visible range, keeping the groups consistent while zooming or panning.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/stock-chart/code-path/working-with-data-cs7/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/stock-chart/code-path/working-with-data-cs7/app/index.tsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/chart-sdk/react/stock-chart/code-path/working-with-data-cs7/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/stock-chart/working-with-data-cs7" %}

### Units and Group Pixel Width

These two settings decide how long each group is, for example 5 minutes or 1 hour.

[`units`](https://ej2.syncfusion.com/react/documentation/api/stock-chart/stockChartDataGroupingSettingsModel#units) lists the intervals the chart may use. Each entry has an `intervalType` and an `intervals` array, which holds the multiples of that type that are allowed:

```js
units: [
    { intervalType: 'Minutes', intervals: [5, 15, 30] },
    { intervalType: 'Hours', intervals: [1] }
]
```

This list allows 5-minute, 15-minute, 30-minute, and 1-hour groups, and no others.

* `intervalType` accepts `Milliseconds`, `Seconds`, `Minutes`, `Hours`, `Days`, `Weeks`, `Months`, and `Years`. Weeks start on Sunday.
* When `intervals` is left out, the multiple is 1. For example, `{ intervalType: 'Days' }` allows 1-day groups.
* When `units` is not set, the chart uses a built-in list that runs from 1 millisecond to 1 year.

[`groupPixelWidth`](https://ej2.syncfusion.com/react/documentation/api/stock-chart/stockChartDataGroupingSettingsModel#grouppixelwidth) is the target width, in pixels, of one grouped point. When it is not set, it is 2 pixels for Line, Spline, and Area series and 10 pixels for other series.

The chart picks the interval in three steps:

1. It divides the plot width by `groupPixelWidth` to find how many groups fit. A 600-pixel plot with `groupPixelWidth: 20` fits 30 groups. If the visible points already fit, the chart does not group them, unless `forced` is `true`.
2. It divides the visible time range by that number to find the shortest group length that fits. A 6-hour visible range over 30 groups gives 12 minutes.
3. It picks the shortest interval in `units` that is at least that long. From the list above, that is 15 minutes.

If no interval in `units` is long enough, the chart takes the largest interval type in the list and raises its multiple until the groups fit. With only `{ intervalType: 'Minutes', intervals: [5] }` in the example above, the chart uses 12-minute groups. So a single entry fixes the interval only while that interval is long enough.

Use these settings as follows:

* List only the intervals that make sense for your data. Intraday price data, for example, often uses 5-, 15-, and 30-minute bars and 1-hour bars.
* Lower `groupPixelWidth` to get more, shorter groups. Raise it to get fewer, longer groups.
* As the user zooms in, the visible range gets shorter, so the chart switches to a shorter interval from the list.

### Approximation

Use [`approximation`](https://ej2.syncfusion.com/react/documentation/api/stock-chart/stockChartDataGroupingSettingsModel#approximation) to control how raw values in each interval combine into a single point:

| Approximation | Behavior |
|---|---|
| `Average` | Calculates the mean of all values in the group (default). |
| `Open` | Uses the first value in the group. |
| `Close` | Uses the last value in the group. |
| `High` | Uses the maximum value in the group. |
| `Low` | Uses the minimum value in the group. |
| `Sum` | Adds all values in the group together. |

### Anchors

Use [`anchor`](https://ej2.syncfusion.com/react/documentation/api/stock-chart/stockChartDataGroupingSettingsModel#anchor) to position each grouped point within its time interval:

* `Start` places the point at the beginning of its interval (matching the first raw point's time).
* `Middle` places the point at the center of its interval.
* `End` places the point at the end of its interval.

To align the boundary points of the entire dataset independently of `anchor`:

* [`firstAnchor`](https://ej2.syncfusion.com/react/documentation/api/stock-chart/stockChartDataGroupingSettingsModel#firstanchor): Set to `FirstPoint` to place the first grouped point exactly on the first raw point, or `Inherit` to use the `anchor` setting.
* [`lastAnchor`](https://ej2.syncfusion.com/react/documentation/api/stock-chart/stockChartDataGroupingSettingsModel#lastanchor): Set to `LastPoint` to place the last grouped point exactly on the last raw point, or `Inherit` to use the `anchor` setting.

## See Also

* [Series Types](series-types)
