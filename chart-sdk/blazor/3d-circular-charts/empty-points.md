---
layout: post
title: Blazor 3D Circular Chart Empty Points Examples | Syncfusion®
description: Learn how to handle empty data points in Blazor 3D Circular Chart, including null and NaN values, and customize their rendering.
platform: chart-sdk
control: 3D Circular Chart
documentation: ug
keywords: Blazor 3D Circular Chart, SfCircularChart3D, empty points, null values, NaN, EmptyPointMode, Syncfusion Blazor Charts
appliesto: UI Component Suite, Chart SDK
---

<!-- markdownlint-disable MD040 -->

# Blazor 3D Circular Chart Empty Points

Data points that contain **NaN** or **null** value are considered as empty points. The empty data points can be ignored or not plotted in the chart. Those points can be customized using the `CircularChart3DEmptyPointSettings` in series.

```cshtml
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Quarterly Sales by Product Category" Depth="60" Tilt="-35" RotationAngle="20">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@SalesData" XName="Category" YName="Sales" Name="Sales">
            <CircularChart3DEmptyPointSettings Mode="@Mode"></CircularChart3DEmptyPointSettings>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public EmptyPointMode Mode = EmptyPointMode.Gap;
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

![Blazor 3D Circular Chart - Empty Points](images/empty-points/blazor-3d-circular-chart-empty-points.webp)

## Empty point mode

The `Mode` property of the `CircularChart3DEmptyPointSettings` can be used to handle the visibility of the empty points. The default mode of the empty point is **Gap**. The supported modes are listed in the following table.

| Mode | Description |
|---|---|
| `Gap` | The empty point slice is hidden. This is the default mode. |
| `Zero` | The empty point is considered as zero. |
| `Drop` | The empty point is removed from the chart and the legend. |
| `Average` | The empty point value is calculated as the average of its neighboring points. |

### Zero

```cshtml
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Quarterly Sales by Product Category" Depth="70" Tilt="-40" RotationAngle="40">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@SalesData" XName="Category" YName="Sales" Name="Sales">
            <CircularChart3DEmptyPointSettings Mode="EmptyPointMode.Zero"></CircularChart3DEmptyPointSettings>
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
        new ProductSales { Category = "Phones", Sales = double.NaN },
        new ProductSales { Category = "Accessories", Sales = 15 },
        new ProductSales { Category = "Wearables", Sales = 10 },
    };
}
```

![Blazor 3D Circular Chart - Zero](images/empty-points/blazor-3d-circular-chart-zero.webp)

## Empty point fill

The `Fill` property of the `CircularChart3DEmptyPointSettings` can be used to set a specific color for an empty point. By default, the empty point uses the color from the palette.

```cshtml
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Quarterly Sales by Product Category" Depth="50" Tilt="-30" RotationAngle="60">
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

![Blazor 3D Circular Chart - Empty point fill](images/empty-points/blazor-3d-circular-chart-empty-point-fill.webp)

## See also

* [Pie and Doughnut](./pie-and-donut)
* [Appearance](./appearance)
* [Getting started with Blazor Web App](./getting-started-with-web-app)
