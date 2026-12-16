---
layout: post
title: Blazor 3D Circular Chart Working with Data Examples | Syncfusion®
description: Learn how to bind data to the Blazor 3D Circular Chart by using DataSource, SfDataManager, and Query, and how to refresh the chart by using RefreshAsync.
platform: chart-sdk
control: 3D Circular Chart
documentation: ug
keywords: Blazor 3D Circular Chart, SfCircularChart3D, data binding, DataSource, DataManager, Query, RefreshAsync, Syncfusion Blazor Charts
appliesto: UI Component Suite, Chart SDK
---

# Blazor 3D Circular Chart Working with Data

The Blazor 3D Circular Chart accepts data as a list of objects through the `DataSource` property, or from a remote service through [SfDataManager](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Data.SfDataManager.html) and a `Query`. Each `CircularChart3DSeries` can supply its own data, and `SfCircularChart3D` can supply chart-level data.

It supports the following data binding methods:
* List binding
* Remote data

N> **Default values:** `DataSource`, `Query`, and `DataManager` are `null`.

## List binding

An `IEnumerable<object>` object can be assigned to the `DataSource` property of `CircularChart3DSeries`. The data fields should be mapped to the `XName` and `YName` properties of the series.

```cshtml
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
        public string Type { get; set; }
        public double Area { get; set; }
    }
    public List<LandUse> LandUseData = new List<LandUse>
    {
        new LandUse { Type = "Cropland", Area = 38 },
        new LandUse { Type = "Pasture", Area = 26 },
        new LandUse { Type = "Forest", Area = 20 },
        new LandUse { Type = "Urban", Area = 8 },
        new LandUse { Type = "Wetland", Area = 8 },
    };
}
```

![Blazor 3D Circular Chart - List binding](images/working-with-data/blazor-3d-circular-chart-list-binding.webp)


### ExpandoObject binding

The Blazor 3D Circular Chart is a generic component that is strongly bound to a model type. When the model type is unknown at compile time, bind the data as a list of `ExpandoObject` by assigning it to the `DataSource` property.

```cshtml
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
```
![Blazor 3D Circular Chart - ExpandoObject binding](images/working-with-data/blazor-3d-circular-chart-expando-object.webp)

## Remote data

The remote data can be bound to the Blazor 3D Circular Chart by using [SfDataManager](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Data.SfDataManager.html). The `SfDataManager` requires minimal information such as the web service URL and the adaptor to interact with the service endpoint. Add the `SfDataManager` component inside `SfCircularChart3D`, and map the fields of the data to the `XName` and `YName` properties of the series.

N> Remote data is loaded when the chart is rendered. Use the `Query` property of the chart to limit the number of slices, because a circular chart is easier to read with a few points.

```cshtml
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
    public Query ChartQuery { get; set; }
    protected override void OnInitialized()
    {
        ChartQuery = new Query().Take(5);
    }
}
```

![Blazor 3D Circular Chart - Remote Data](images/working-with-data/blazor-3d-circular-chart-remote-data.webp)

### Binding with OData v4 services

The `SfDataManager` can retrieve and consume OData v4 services. Refer to the [OData documentation](https://docs.oasis-open.org/odata/odata/v4.0/errata03/os/complete/part1-protocol/odata-v4.0-errata03-os-part1-protocol-complete.html#_Toc453752197) for more information on OData v4 services. To bind an OData v4 service, use the `ODataV4Adaptor`.

```cshtml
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
    public Query ChartQuery { get; set; }
    protected override void OnInitialized()
    {
        ChartQuery = new Query().Take(5);
    }
}
```
![Blazor 3D Circular Chart - OData binding](images/working-with-data/blazor-3d-circular-chart-odata-binding.webp)

### Sending additional parameters to the server

To create a data request with custom parameters, add them to the `Query` object and assign it to the `Query` property of the chart. The `Query` is applied when the chart has an `SfDataManager` or a `DataManager`.

The following sample takes the first ten orders whose freight is greater than 300.

```cshtml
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
    public Query ChartQuery { get; set; }
    protected override void OnInitialized()
    {
        ChartQuery = new Query().Take(10).Where("Freight", "greaterthan", 300, false);
    }
}
```
![Blazor 3D Circular Chart - Additional parameters](images/working-with-data/blazor-3d-circular-chart-additional-parameters.webp)

## Empty point

The data points that uses the `null` or `undefined` as value are considered as empty points. The empty data points are ignored and is not plotted in the chart. When the data is provided by using the points property, by using `CircularChart3DEmptyPointSettings` property in series, the empty can be customized. The default `Mode` of the empty point is **Gap**. The supported modes are listed in the following table.

| Mode | Description |
|---|---|
| `Gap` | The empty point slice is hidden. This is the default mode. |
| `Zero` | The empty point is considered as zero. |
| `Drop` | The empty point is removed from the chart and the legend. |
| `Average` | The empty point value is calculated as the average of its neighboring points. |

The `Fill` property of the `CircularChart3DEmptyPointSettings` can be used to set a specific color for an empty point.

```cshtml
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
        public string Category { get; set; }
        public double? Sales { get; set; }
    }
    public List<ProductSales> SalesData = new List<ProductSales>
    {
        new ProductSales { Category = "Laptops", Sales = 38 },
        new ProductSales { Category = "Tablets", Sales = 22 },
        new ProductSales { Category = "Phones", Sales = null },
        new ProductSales { Category = "Accessories", Sales = 15 },
        new ProductSales { Category = "Wearables", Sales = 10 },
    };
}
```

![Blazor 3D Circular Chart - Empty point fill](images/working-with-data/blazor-3d-circular-chart-empty-point-fill.webp)

## Refresh the chart

The `RefreshAsync` method re-measures the chart container, re-reads the data, reprocesses it, and re-renders the chart. Call it through a component reference after the items of the data source are changed in place. The method has the following parameter:

* `shouldAnimate`: Specifies whether the entry animation is replayed after the refresh. The default value is `true`. Pass `false` to refresh without replaying the animation. The setting stays in effect until the next call.

N> `RefreshAsync` re-reads and reprocesses the whole data source, so avoid calling it repeatedly for large data sources.

```cshtml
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
        public string Type { get; set; }
        public double Area { get; set; }
    }
    public List<LandUse> LandUseData = new List<LandUse>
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
```

## See also

* [Pie and doughnut](./pie-and-donut)
* [Data label](./data-label)
* [Empty points](./empty-points)
* [Print and export](./print-and-export)
