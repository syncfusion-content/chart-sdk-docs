---
layout: post
title: Blazor 3D Circular Chart Working with Data Examples | Syncfusion®
description: Learn how to bind data to the Blazor 3D Circular Chart by using DataSource, DataManager, and Query, and how to refresh the chart by using RefreshAsync.
platform: chart-sdk
control: 3D Circular Chart
documentation: ug
keywords: Blazor 3D Circular Chart, SfCircularChart3D, data binding, DataSource, DataManager, Query, RefreshAsync, Syncfusion Blazor Charts
appliesto: UI Component Suite, Chart SDK
---

# Blazor 3D Circular Chart Working with Data

The Blazor 3D Circular Chart accepts data as a list of objects through the `DataSource` property, or from a `DataManager` and a `Query`. Each `CircularChart3DSeries` can supply its own data, and `SfCircularChart3D` can supply chart-level data.

It supports the following data binding methods:
* List binding
* DataManager and Query binding

N> **Default values:** `DataSource`, `Query`, and `DataManager` are `null`.

## List binding

An `IEnumerable<object>` object can be assigned to the `DataSource` property of `CircularChart3DSeries`. The data fields should be mapped to the `XName` and `YName` properties of the series.

```cshtml
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Land Use Distribution" Depth="60" Tilt="-35" RotationAngle="20">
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

### Chart-level data

The `DataSource` property of `SfCircularChart3D` specifies chart-level data. Each `CircularChart3DSeries` can still supply its own `DataSource`.

## DataManager and Query binding

Assign a `DataManager` to the `DataManager` property of `SfCircularChart3D` or `CircularChart3DSeries`, and use the `Query` property to filter, sort, or take data from it. The `Query` is applied only when it is paired with a `DataManager`.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Data
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Land Use Distribution" Depth="60" Tilt="-40" RotationAngle="35" DataManager="@Manager" Query="@LandUseQuery">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries XName="Type" YName="Area" Name="Area">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
#pragma warning disable BL0005
    public DataManager Manager = new DataManager
    {
        Json = new object[]
        {
            new { Type = "Cropland", Area = 38 },
            new { Type = "Pasture", Area = 26 },
            new { Type = "Forest", Area = 20 },
            new { Type = "Urban", Area = 8 },
            new { Type = "Wetland", Area = 8 }
        }
    };
#pragma warning restore BL0005
    public Query LandUseQuery = new Query().Take(4);
}
```

![Blazor 3D Circular Chart - DataManager and Query binding](images/working-with-data/blazor-3d-circular-chart-data-manager-and-query-binding.webp)

## Refresh the chart

The `RefreshAsync` method re-measures the chart container, re-reads the data, reprocesses it, and re-renders the chart. Call it through a component reference after the items of the data source are changed in place. The method has the following parameter:

* `shouldAnimate`: Specifies whether the entry animation is replayed after the refresh. The default value is `true`. Pass `false` to refresh without replaying the animation. The setting stays in effect until the next call.

N> `RefreshAsync` re-reads and reprocesses the whole data source, so avoid calling it repeatedly for large data sources.

```cshtml
@using Syncfusion.Blazor.Chart3D
@using Syncfusion.Blazor.Buttons
<SfButton Content="Update" IsPrimary="true" CssClass="e-flat" @onclick="UpdateChart"></SfButton>
<SfCircularChart3D @ref="Chart" Title="Land Use Distribution" Depth="50" Tilt="-30" RotationAngle="50">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@LandUseData" XName="Type" YName="Area" Name="Area">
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

![Blazor 3D Circular Chart - Refresh the chart](images/working-with-data/blazor-3d-circular-chart-refresh-the-chart.webp)

## See also

* [Pie and doughnut](./pie-and-donut)
* [Data label](./data-label)
* [Empty points](./empty-points)
* [Print and export](./print-and-export)
