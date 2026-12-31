---
layout: post
title: Blazor 3D Circular Chart Working with Data | Syncfusion®
description: Bind local or remote data to the Blazor 3D Circular Chart by using DataSource, SfDataManager, and Query, and refresh the chart with RefreshAsync.
platform: chart-sdk
control: 3D Circular Chart
documentation: ug
keywords: Blazor 3D Circular Chart, SfCircularChart3D, data binding, DataSource, DataManager, Query, RefreshAsync, Syncfusion Blazor Charts
appliesto: UI Component Suite, Chart SDK
---

# Blazor 3D Circular Chart Working with Data

The Blazor 3D Circular Chart uses [SfDataManager](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Data.SfDataManager.html) to support both RESTful JSON data services and IEnumerable data binding. The [DataSource](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSeries.html#Syncfusion_Blazor_Chart3D_CircularChart3DSeries_DataSource) property accepts either an [SfDataManager](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Data.SfDataManager.html) instance or a collection of business objects.

It supports the following data binding methods:

* List binding
* Remote data

## List binding

An `IEnumerable<object>` object can be assigned to the [DataSource](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSeries.html#Syncfusion_Blazor_Chart3D_CircularChart3DSeries_DataSource) property of [CircularChart3DSeries](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSeries.html). The data fields should be mapped to the [XName](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSeries.html#Syncfusion_Blazor_Chart3D_CircularChart3DSeries_XName) and [YName](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSeries.html#Syncfusion_Blazor_Chart3D_CircularChart3DSeries_YName) properties of the series.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-35" RotationAngle="20">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@LandUseData" XName="Type" YName="Area" Name="Area">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class LandUse
    {
        public string Type { get; set; } = string.Empty;
        public double Area { get; set; }
    }
    private List<LandUse> LandUseData = new List<LandUse>
    {
        new LandUse { Type = "Cropland", Area = 38 },
        new LandUse { Type = "Pasture", Area = 26 },
        new LandUse { Type = "Forest", Area = 20 },
        new LandUse { Type = "Urban", Area = 8 },
        new LandUse { Type = "Wetland", Area = 8 },
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/LjBnWBskVxgJceoN?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart bound to a list of data](images/working-with-data/blazor-3d-circular-chart-list-binding.webp)" %}

### ExpandoObject binding

When the model type is unknown at compile time, bind the data as a list of `ExpandoObject` by assigning it to the [DataSource](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSeries.html#Syncfusion_Blazor_Chart3D_CircularChart3DSeries_DataSource) property.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor.Chart3D
@using System.Dynamic
<SfCircularChart3D Depth="60" Tilt="-35" RotationAngle="20">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@LandUseData" XName="Type" YName="Area" Name="Area">
            <CircularChart3DDataLabelSettings Visible="true" Name="Type" Position="CircularChart3DLabelPosition.Outside"></CircularChart3DDataLabelSettings>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public List<ExpandoObject> LandUseData { get; set; } = new List<ExpandoObject>();
    protected override void OnInitialized()
    {
        string[] types = { "Cropland", "Pasture", "Forest", "Urban", "Wetland" };
        double[] areas = { 38, 26, 20, 8, 8 };
        for (int i = 0; i < types.Length; i++)
        {
            dynamic item = new ExpandoObject();
            item.Type = types[i];
            item.Area = areas[i];
            LandUseData.Add(item);
        }
    }
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/hZBxMrWuPPTwinDO?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart bound to ExpandoObject data](images/working-with-data/blazor-3d-circular-chart-expando-object.webp)" %}

## Remote data

The remote data can be bound to the Blazor 3D Circular Chart by using [SfDataManager](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Data.SfDataManager.html). The `SfDataManager` requires minimal information such as the web service URL and the adaptor to interact with the service endpoint. Add the `SfDataManager` inside the chart, and map the fields of the data to the [XName](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSeries.html#Syncfusion_Blazor_Chart3D_CircularChart3DSeries_XName) and [YName](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSeries.html#Syncfusion_Blazor_Chart3D_CircularChart3DSeries_YName) properties of the series.

N> Remote data is loaded when the chart is rendered. Use the [Query](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_Query) property of the chart to limit the number of slices, because a circular chart is easier to read with a few points.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Data
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="100" Tilt="-45" Query="@ChartQuery" Theme="Theme.Material">
    <SfDataManager Url="https://blazor.syncfusion.com/services/production/api/chart" Adaptor="Adaptors.WebApiAdaptor"></SfDataManager>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries XName="FoodName" YName="Price"></CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    private Query ChartQuery = new Query().Take(5);
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/VDrRsrWYMrWqHqeo?appbar=false&editor=false&result=true&errorlist=false&theme=material3" backgroundimage "[Blazor 3D circular chart bound to remote data](images/working-with-data/blazor-3d-circular-chart-remote-data.webp)" %}

### Binding with OData v4 services

The [SfDataManager](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Data.SfDataManager.html) can retrieve and consume OData v4 services. Refer to the [OData documentation](https://docs.oasis-open.org/odata/odata/v4.0/errata03/os/complete/part1-protocol/odata-v4.0-errata03-os-part1-protocol-complete.html#_Toc453752197) for more information on OData v4 services. To bind an OData v4 service, use the `ODataV4Adaptor`.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Data
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="100" Tilt="-45" Query="@ChartQuery">
    <SfDataManager Url="https://services.odata.org/V4/Northwind/Northwind.svc/Orders" Adaptor="Adaptors.ODataV4Adaptor"></SfDataManager>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries XName="OrderID" YName="Freight">
            <CircularChart3DDataLabelSettings Visible="true" Name="CustomerID" Position="CircularChart3DLabelPosition.Outside"></CircularChart3DDataLabelSettings>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    private Query ChartQuery = new Query().Take(5);
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/BjLRCrskMEltwAmV?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart bound to an OData v4 service](images/working-with-data/blazor-3d-circular-chart-odata-binding.webp)" %}

### Sending additional parameters to the server

To create a data request with custom parameters, add them to the [Query](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_Query) object and assign it to the [Query](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_Query) property of the chart. The [Query](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_Query) is applied when the chart has an [SfDataManager](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Data.SfDataManager.html) or a `DataManager`.

The following sample takes the first ten orders whose freight is greater than 300.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Data
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="100" Tilt="-45" Query="@ChartQuery">
    <SfDataManager Url="https://services.odata.org/V4/Northwind/Northwind.svc/Orders" Adaptor="Adaptors.ODataV4Adaptor"></SfDataManager>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries XName="OrderID" YName="Freight">
            <CircularChart3DDataLabelSettings Visible="true" Name="Freight" Position="CircularChart3DLabelPosition.Outside"></CircularChart3DDataLabelSettings>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    private Query ChartQuery = new Query().Take(10).Where("Freight", "greaterthan", 300, false);
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/VXrRiVVMVIrlHSFF?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart showing the first ten orders with freight above 300](images/working-with-data/blazor-3d-circular-chart-additional-parameters.webp)" %}

## Empty points

Data points whose value is `null` or `double.NaN` are empty points. By default, they are not plotted. Use the [CircularChart3DEmptyPointSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DEmptyPointSettings.html) child component of the series to change how empty points are handled. The [Mode](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DEmptyPointSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DEmptyPointSettings_Mode) property accepts the following values, and the default is `Gap`.

| Mode | Description |
|---|---|
| `Gap` | The empty point slice is hidden. This is the default mode. |
| `Zero` | The empty point is considered as zero. |
| `Drop` | The empty point is removed from the chart and the legend. |
| `Average` | The empty point value is calculated as the average of its neighboring points. |

Use the [Fill](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DEmptyPointSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DEmptyPointSettings_Fill) property of [CircularChart3DEmptyPointSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DEmptyPointSettings.html) to set the color of an empty point.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="50" Tilt="-30" RotationAngle="60">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@SalesData" XName="Category" YName="Sales" Name="Sales">
            <CircularChart3DEmptyPointSettings Mode="EmptyPointMode.Average" Fill="#c0faf4"></CircularChart3DEmptyPointSettings>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class ProductSales
    {
        public string Category { get; set; } = string.Empty;
        public double? Sales { get; set; }
    }
    private List<ProductSales> SalesData = new List<ProductSales>
    {
        new ProductSales { Category = "Laptops", Sales = 38 },
        new ProductSales { Category = "Tablets", Sales = 22 },
        new ProductSales { Category = "Phones", Sales = null },
        new ProductSales { Category = "Accessories", Sales = 15 },
        new ProductSales { Category = "Wearables", Sales = 10 },
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/rtBdsriareOgzVqi?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with a custom fill for empty points](images/working-with-data/blazor-3d-circular-chart-empty-point-fill.webp)" %}

## Refresh the chart

The [RefreshAsync](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_RefreshAsync_System_Boolean_) method re-measures the chart container, re-reads the data, reprocesses it, and re-renders the chart. Call it through a component reference after the items of the data source are changed in place. The method has the following parameter:

* `shouldAnimate`: Specifies whether the entry animation is replayed after the refresh. The default value is `true`. Pass `false` to refresh without replaying the animation.

N> `RefreshAsync` re-reads and reprocesses the whole data source, so avoid calling it repeatedly for large data sources.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor.Chart3D
@using Syncfusion.Blazor.Buttons
<SfButton Content="Update" IsPrimary="true" CssClass="e-flat" @onclick="UpdateChart"></SfButton>
<SfCircularChart3D @ref="Chart" Depth="50" Tilt="-45">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@LandUseData" XName="Type" YName="Area" Name="Area">
            <CircularChart3DDataLabelSettings Visible="true" Position="CircularChart3DLabelPosition.Outside"></CircularChart3DDataLabelSettings>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    private SfCircularChart3D Chart = null!;
    public class LandUse
    {
        public string Type { get; set; } = string.Empty;
        public double Area { get; set; }
    }
    private List<LandUse> LandUseData = new List<LandUse>
    {
        new LandUse { Type = "Cropland", Area = 38 },
        new LandUse { Type = "Pasture", Area = 26 },
        new LandUse { Type = "Forest", Area = 20 },
        new LandUse { Type = "Urban", Area = 8 },
        new LandUse { Type = "Wetland", Area = 8 },
    };
    private async Task UpdateChart()
    {
        LandUseData[0].Area = 45;
        await Chart.RefreshAsync(false);
    }
}

{% endhighlight %}
{% endtabs %}

## See also

* [Pie and doughnut](./pie-and-donut)
* [Data label](./data-label)
* [Print and export](./print-and-export)
* [Blazor 3D Chart working with data](../3d-charts/working-with-data)
