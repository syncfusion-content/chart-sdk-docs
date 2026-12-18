---
layout: post
title: Working with Data in ASP.NET Core Charts | Syncfusion
description: Learn here all about Working with data in Syncfusion ASP.NET Core Charts component of Syncfusion Essential JS 2 and more.
platform: chart-sdk
control: Working with data
documentation: ug
appliesto: UI Component Suite, Chart SDK
---

<!-- markdownlint-disable MD036 -->

# Working with Data in ASP.NET Core Charts

The chart can visualize data bound from local or remote sources.

## Local data

### JSON Data Binding

You can bind a simple JSON data to the chart using [`dataSource`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartSeries.html#Syncfusion_EJ2_Charts_ChartSeries_DataSource) property in series. Now, map the fields in JSON to [`xName`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartSeries.html#Syncfusion_EJ2_Charts_ChartSeries_XName) and [`yName`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartSeries.html#Syncfusion_EJ2_Charts_ChartSeries_YName) properties.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/local-data/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Local-data.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/local-data/local-data.cs %}
{% endhighlight %}
{% endtabs %}

### Column-Based Data Binding

The Chart component supports column-based data sources through the [`dataSource`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartSeries.html#Syncfusion_EJ2_Charts_ChartSeries_DataSource) property. A column data source is a plain object in which each property contains an array or typed array, such as `{ x: Float64Array, y: Float64Array }`. Column-based data sources work with both SVG and WebGL rendering.

This approach eliminates the need to create individual objects for each data point, reducing memory overhead and improving performance when rendering large datasets, particularly with WebGL Boost.

Use the [`xName`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartSeries.html#Syncfusion_EJ2_Charts_ChartSeries_XName), [`yName`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartSeries.html#Syncfusion_EJ2_Charts_ChartSeries_YName), [`high`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartSeries.html#Syncfusion_EJ2_Charts_ChartSeries_High), [`low`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartSeries.html#Syncfusion_EJ2_Charts_ChartSeries_Low), [`open`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartSeries.html#Syncfusion_EJ2_Charts_ChartSeries_Open), [`close`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartSeries.html#Syncfusion_EJ2_Charts_ChartSeries_Close), and [`size`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartSeries.html#Syncfusion_EJ2_Charts_ChartSeries_Size) series properties to map the corresponding data columns.

The following data types are supported:

- `Float64Array` (recommended)
- `Float32Array`
- `Int32Array`
- `Uint32Array`
- `number[]`

Use `NaN` to represent empty data points.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/working-with-data-column-cs1/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Working-with-data-column.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/working-with-data-column-cs1/working-with-data-column.cs %}
{% endhighlight %}
{% endtabs %}

### Common datasource

You can also bind a JSON data common to all series using [`dataSource`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartSeries.html#Syncfusion_EJ2_Charts_ChartSeries_DataSource) property in chart.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/common-data/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Common-data.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/common-data/common-data.cs %}
{% endhighlight %}
{% endtabs %}

## Remote data

You can also bind remote data to the chart using `DataManager`. The `DataManager` requires minimal information such as the web service URL, adaptor, and `crossDomain` to interact with the service endpoint properly. Assign the instance of `DataManager` to the [`dataSource`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartSeries.html#Syncfusion_EJ2_Charts_ChartSeries_DataSource) property in series and map the fields of data to [`xName`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartSeries.html#Syncfusion_EJ2_Charts_ChartSeries_XName) and [`yName`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartSeries.html#Syncfusion_EJ2_Charts_ChartSeries_YName) properties. You can also use the [`query`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartSeries.html#Syncfusion_EJ2_Charts_ChartSeries_Query) property of the series to filter the data.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/remote-data/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Remote-data.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/remote-data/remote-data.cs %}
{% endhighlight %}
{% endtabs %}

## Binding data using ODataAdaptor

[`OData`](https://www.odata.org/documentation/odata-version-3-0/) is a standardized protocol for creating and consuming data. You can retrieve data from an OData service using the DataManager. Refer to the following code example for remote data binding using an OData service.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/odata-adaptor/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Odata-adaptor.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/odata-adaptor/odata-adaptor.cs %}
{% endhighlight %}
{% endtabs %}

## Binding data using ODataV4Adaptor

ODataV4 is an improved version of the OData protocols, and the `DataManager` can also retrieve and consume ODataV4 services. For more details on ODataV4 services, refer to the [`odata documentation`](https://docs.oasis-open.org/odata/odata/v4.0/errata03/os/complete/part1-protocol/odata-v4.0-errata03-os-part1-protocol-complete.html#_Toc453752197). To bind an ODataV4 service, use the **ODataV4Adaptor**.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/odatav4-adaptor/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Odatav4-adaptor.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/odatav4-adaptor/odatav4-adaptor.cs %}
{% endhighlight %}
{% endtabs %}

## Web API adaptor

You can use the **WebApiAdaptor** to bind the chart with a Web API created using an OData endpoint.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/web-adaptor/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Web-adaptor.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/web-adaptor/web-adaptor.cs %}
{% endhighlight %}
{% endtabs %}

The response object should contain the properties **Items** and **Count**, where **Items** represents a collection of entities, and **Count** represents the total number of entities.

The sample response object should appear as follows:

```json
{
    "Items": [{}, {}, {}, ...],
    "Count": 830
}
```

## Custom adaptor

You can create your own adaptor by extending the built-in adaptors. The following demonstrates the custom adaptor approach and how to add a serial number to the records by overriding the built-in response processing using the **processResponse** method of the **ODataAdaptor**.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/custom-adaptor/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Custom-adaptor.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/custom-adaptor/custom-adaptor.cs %}
{% endhighlight %}
{% endtabs %}

## Offline mode

When using remote data binding, all chart actions are processed on the server-side. To avoid postback for every action, configure the chart to load all data upon initialization and handle actions on the client-side. To enable this behavior, utilize the **offline** property of the `DataManager`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/offline-mode/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Offline-mode.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/offline-mode/offline-mode.cs %}
{% endhighlight %}
{% endtabs %}

## Empty points

Data points that use `null` or `undefined` as their value are considered empty points. By default, empty points are not plotted, but their rendering can be customized. When the data is provided using the `points` property, you can customize the empty point using the [emptyPointSettings](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartSeries.html#Syncfusion_EJ2_Charts_ChartSeries_EmptyPointSettings) property in the series. The default `mode` of the empty point is `Gap`. Use [mode](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartEmptyPointSettings.html#Syncfusion_EJ2_Charts_ChartEmptyPointSettings_Mode) to handle null or undefined y-values and [xValueMode](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartEmptyPointSettings.html#Syncfusion_EJ2_Charts_ChartEmptyPointSettings_XValueMode) to handle null or undefined x-values.

### Handling null or undefined y-values

Use the [mode](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartEmptyPointSettings.html#Syncfusion_EJ2_Charts_ChartEmptyPointSettings_Mode) property in [emptyPointSettings](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartSeries.html#Syncfusion_EJ2_Charts_ChartSeries_EmptyPointSettings) to control how data points with `null` or `undefined` y-values are rendered.



{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/empty-points/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Empty-points.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/empty-points/empty-points.cs %}
{% endhighlight %}
{% endtabs %}

### Handling null or undefined x-values

Use the [xValueMode](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartEmptyPointSettings.html#Syncfusion_EJ2_Charts_ChartEmptyPointSettings_XValueMode) property in the series [emptyPointSettings](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartSeries.html#Syncfusion_EJ2_Charts_ChartSeries_EmptyPointSettings) to control how the chart handles data points whose x-value is `null` or `undefined`. The [xValueMode](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartEmptyPointSettings.html#Syncfusion_EJ2_Charts_ChartEmptyPointSettings_XValueMode) property supports three values: `Drop`, `Gap` and `Show`. The following sections describe each value.

> **Note:** The [mode](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartEmptyPointSettings.html#Syncfusion_EJ2_Charts_ChartEmptyPointSettings_Mode) property handles null or undefined y-values, while [xValueMode](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartEmptyPointSettings.html#Syncfusion_EJ2_Charts_ChartEmptyPointSettings_XValueMode) and [xValueText](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartEmptyPointSettings.html#Syncfusion_EJ2_Charts_ChartEmptyPointSettings_XValueText) handle null or undefined x-values.

#### Drop

Set [xValueMode](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartEmptyPointSettings.html#Syncfusion_EJ2_Charts_ChartEmptyPointSettings_XValueMode) to `Drop` to exclude data points whose x-value is `null` or `undefined`. The chart renders the remaining valid points continuously, as though the dropped points do not exist, so the category axis has no slot for them.

In the following example, the September data point has no x-value. The chart drops it, and the axis goes straight from `Aug` to `Oct`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/empty-xvalue-drop/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Empty-points.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/empty-xvalue-drop/empty-points.cs %}
{% endhighlight %}
{% endtabs %}

#### Gap

Set [xValueMode](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartEmptyPointSettings.html#Syncfusion_EJ2_Charts_ChartEmptyPointSettings_XValueMode) to `Gap` to keep the position of data points whose x-value is `null` or `undefined` without rendering them. The chart leaves a gap between the preceding and following valid points.

In the following example, the chart keeps the position of the September data point but does not draw it, leaving a gap between `Aug` and `Oct`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/empty-xvalue-gap/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Empty-points.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/empty-xvalue-gap/empty-points.cs %}
{% endhighlight %}
{% endtabs %}

#### Show

Set [xValueMode](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartEmptyPointSettings.html#Syncfusion_EJ2_Charts_ChartEmptyPointSettings_XValueMode) to `Show` to render data points whose x-value is `null` or `undefined` under a common category on the category axis. Use the [xValueText](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartEmptyPointSettings.html#Syncfusion_EJ2_Charts_ChartEmptyPointSettings_XValueText) property to set the text of that category. The [xValueText](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartEmptyPointSettings.html#Syncfusion_EJ2_Charts_ChartEmptyPointSettings_XValueText) property applies only in `Show` mode. `Drop` and `Gap` ignore it.

The category axis places null or undefined x-values as follows:

- **Multiple null or undefined x-values:** The chart combines them into one category slot. The slot takes its position from the order in which these points appear in the data source. Each point is still rendered and can be interacted with, so the points in the combined slot overlap.
- **A real category with the same text as [xValueText](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.ChartEmptyPointSettings.html#Syncfusion_EJ2_Charts_ChartEmptyPointSettings_XValueText):** The chart does not merge them. The real category and the null x-value category appear as two separate slots, each at its own position in the data source.

In the following example, the September data point has no x-value, so the chart shows it under the `Unknown` category.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/empty-xvalue-points/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Empty-points.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/empty-xvalue-points/empty-points.cs %}
{% endhighlight %}
{% endtabs %}

## Lazy loading

Lazy loading allows to load data for chart on demand. The chart fires the scrollEnd event when the minimum or maximum range of the axis is reached. Based on this, the data can be uploaded to chart.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/lazy-loading/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Local-data.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/lazy-loading/local-data.cs %}
{% endhighlight %}
{% endtabs %}

**Customizing empty point**

A specific color for an empty point can be set by the `fill` property in `emptyPointSettings`. The border for an empty point can be set by the `border` property.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/custom-emptypoint/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Custom-emptypoint.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/custom-emptypoint/custom-emptypoint.cs %}
{% endhighlight %}
{% endtabs %}

## Handling No Data

When no data is available to render in the chart, the `noDataTemplate` property can be used to display a custom layout within the chart area. This layout may include a message indicating the absence of data, a relevant image, or a button to initiate data loading. Styled text, images, or interactive elements can be incorporated to maintain design consistency and improve user guidance. Once data becomes available, the chart automatically updates to display the appropriate visualization.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/no-data-template/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="No-data-template.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/axis/working-data/no-data-template/no-data-template.cs %}
{% endhighlight %}
{% endtabs %}

![ASP.NET Core Chart Control](../images/nodatatemplate-chart.png)