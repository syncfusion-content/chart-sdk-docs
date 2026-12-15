---
layout: post
title: Working with Data in ASP.NET Core Stock Chart | Syncfusion
description: Learn here all about Working With Data in Syncfusion ASP.NET Core Stock Chart component of Syncfusion Essential JS 2 and more.
platform: chart-sdk
control: Working With Data
documentation: ug
appliesto: UI Component Suite, Chart SDK
---


<!-- markdownlint-disable MD036 -->

# Working with Data in ASP.NET Core Stock Chart

Chart can visualize data bound from local or remote data.

## Local Data

You can bind a simple JSON data to the chart using [`dataSource`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.StockChartStockChartSeries.html#Syncfusion_EJ2_Charts_StockChartStockChartSeries_DataSource) property in series.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/stock-chart/axis/working-data/local-data/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Local-data.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/stock-chart/axis/working-data/local-data/local-data.cs %}
{% endhighlight %}
{% endtabs %}

## Handling No Data

When no data is available to render in the stock chart, the `noDataTemplate` property can be used to display a custom layout within the chart area. This layout may include a message indicating the absence of data, a relevant image, or a button to initiate data loading. Styled text, images, or interactive elements can be incorporated to maintain design consistency and improve user guidance. Once data becomes available, the chart automatically updates to display the appropriate visualization.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/stock-chart/axis/working-data/no-data-template/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="No-data-template.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/stock-chart/axis/working-data/no-data-template/no-data-template.cs %}
{% endhighlight %}
{% endtabs %}


![ASP.NET Core Stock Chart Control](images/nodatatemplate-stockchart.png)

## Live Stock Chart

The Stock Chart can be updated in real time by pushing new and modified OHLC (open, high, low, close, volume) values into an existing candle series without re-rendering the entire chart. This is achieved with the help of the [`addPoint`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.StockChartStockChartSeries.html#addpoint) and [`setData`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.StockChartStockChartSeries.html#setdata) methods exposed on a [`StockSeries`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.StockChartStockChartSeries.html) instance.

* `setData(point, animationDuration)` – replaces the current forming candle with the supplied point. Use this when you want to update the price of the candle that is currently being built.
* `addPoint(point, animationDuration)` – appends a brand-new candle to the end of the series. Use this when a new time bucket starts (for example, every new minute on a one-minute candle).

A typical real-time workflow uses both methods together:

1. Start with a set of historical candles loaded through `dataSource`.
2. On every tick, call `setData` to mutate the values of the in-progress candle.
3. When the candle interval elapses, call `addPoint` to begin a new candle whose open price matches the previous close.

In the following example, simulated one-minute OHLC data is generated locally and the chart is updated every 100 ms (using `setInterval`) to demonstrate live behavior. The forming candle is updated with `setData`, and a new candle is appended with `addPoint` every ten ticks.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/stock-chart/stockchart-feature/stock-live-update/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Stock-live-update.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/stock-chart/stockchart-feature/stock-live-update/stock-live-update.cs %}
{% endhighlight %}
{% endtabs %}

## Data Grouping

Data grouping combines dense time-series points into larger time intervals (such as 5 minutes, 30 minutes, or 1 hour) so the chart stays readable and responsive. Set the grouping options in the [`dataGrouping`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.StockChartDataGroupingSettings.html) settings of the series. The sample sets them in the `load` event, because the grouping settings are applied on the client.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/stock-chart/axis/working-data/data-grouping/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Data-grouping.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/stock-chart/axis/working-data/data-grouping/data-grouping.cs %}
{% endhighlight %}
{% endtabs %}

### To Force Grouping on Small Datasets

By default, the chart groups data only when the visible points would crowd the plot area. Set [`forced`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.StockChartDataGroupingSettings.html#Syncfusion_EJ2_Charts_StockChartDataGroupingSettings_Forced) to `true` to group data points even when all visible points already fit in the plot area.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/stock-chart/axis/working-data/data-grouping-forced/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Data-grouping.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/stock-chart/axis/working-data/data-grouping-forced/data-grouping.cs %}
{% endhighlight %}
{% endtabs %}

### To Keep Groups Consistent Across the Visible Range (Group All)

By default, the chart crops the series to the visible range first and then groups the visible points, which means group boundaries can shift as you pan or zoom. Set [`groupAll`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.StockChartDataGroupingSettings.html#Syncfusion_EJ2_Charts_StockChartDataGroupingSettings_GroupAll) to `true` to group the complete series first and then crop the grouped result to the visible range, keeping the groups consistent while zooming or panning.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/stock-chart/axis/working-data/data-grouping-group-all/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Data-grouping.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/stock-chart/axis/working-data/data-grouping-group-all/data-grouping.cs %}
{% endhighlight %}
{% endtabs %}

### To Set Group Intervals and Pixel Width

Use [`units`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.StockChartDataGroupingSettings.html#Syncfusion_EJ2_Charts_StockChartDataGroupingSettings_Units) to define the allowed time intervals (such as 5 minutes, 15 minutes, 30 minutes, or 1 hour) and [`groupPixelWidth`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.StockChartDataGroupingSettings.html#Syncfusion_EJ2_Charts_StockChartDataGroupingSettings_GroupPixelWidth) to set the target width in pixels for each grouped point. The chart selects the smallest unit from `units` that satisfies `groupPixelWidth`: smaller pixel widths allow more groups with shorter intervals, while larger pixel widths produce fewer, wider groups with longer intervals.

### To Choose How Group Values Combine (Approximation)

Use [`approximation`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.StockChartDataGroupingSettings.html#Syncfusion_EJ2_Charts_StockChartDataGroupingSettings_Approximation) to control how raw values in each interval combine into a single point:

| Approximation | Behavior |
|---|---|
| `Average` | Calculates the mean of all values in the group (default). |
| `Open` | Uses the first value in the group. |
| `Close` | Uses the last value in the group. |
| `High` | Uses the maximum value in the group. |
| `Low` | Uses the minimum value in the group. |
| `Sum` | Adds all values in the group together. |

### To Align Grouped Points with Anchors

Use [`anchor`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.StockChartDataGroupingSettings.html#Syncfusion_EJ2_Charts_StockChartDataGroupingSettings_Anchor) to position each grouped point within its time interval:

* `Start` places the point at the beginning of its interval (matching the first raw point's time).
* `Middle` places the point at the center of its interval.
* `End` places the point at the end of its interval.

To align the boundary points of the entire dataset independently of `anchor`:

* [`firstAnchor`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.StockChartDataGroupingSettings.html#Syncfusion_EJ2_Charts_StockChartDataGroupingSettings_FirstAnchor): Set to `FirstPoint` to place the first grouped point exactly on the first raw point, or `Inherit` to use the `anchor` setting.
* [`lastAnchor`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.StockChartDataGroupingSettings.html#Syncfusion_EJ2_Charts_StockChartDataGroupingSettings_LastAnchor): Set to `LastPoint` to place the last grouped point exactly on the last raw point, or `Inherit` to use the `anchor` setting.

## See Also

* [Series Types](./series-types)
