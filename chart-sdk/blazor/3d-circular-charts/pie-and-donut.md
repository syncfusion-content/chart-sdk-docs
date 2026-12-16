---
layout: post
title: Blazor 3D Circular Chart Pie and Doughnut | Syncfusion®
description: Create a Blazor 3D pie or doughnut chart and customize the radius, slice radius, start and end angles, point colors, and opacity.
platform: chart-sdk
control: 3D Circular Chart
documentation: ug
keywords: Blazor 3D pie chart, Blazor 3D doughnut chart, SfCircularChart3D, Blazor 3D Circular Chart, semi-circular 3D chart, Syncfusion Blazor Charts
appliesto: UI Component Suite, Chart SDK
---

# Blazor 3D Circular Chart Pie and Doughnut

The Blazor 3D Circular Chart shows proportional data as pie or doughnut slices that have depth. This page explains how to create each type and customize its size, angle, and colors.

## 3D pie chart

A 3D pie chart shows proportional data as slices that have depth. The [CircularChart3DSeries](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSeries.html) renders a pie chart by default because the default `InnerRadius` is `0%`.

```cshtml
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-35" RotationAngle="20">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@MarketShareData" XName="Brand" YName="Share" Name="Share">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class MarketShare
    {
        public string Brand { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<MarketShare> MarketShareData = new List<MarketShare>
    {
        new MarketShare { Brand = "Samsung", Share = 24 },
        new MarketShare { Brand = "Apple", Share = 20 },
        new MarketShare { Brand = "Xiaomi", Share = 14 },
        new MarketShare { Brand = "Oppo", Share = 10 },
        new MarketShare { Brand = "Vivo", Share = 9 },
        new MarketShare { Brand = "Others", Share = 23 },
    };
}
```

![3D pie chart of smartphone market share](images/pie-and-donut/blazor-3d-circular-chart-3d-pie-chart.webp)

## Radius customization

By default, the pie radius is `80%` of the available radius of the chart. Use the `Radius` property of the series to change it. The value can be a percentage, for example `"80%"`, or a pixel value, for example `"180px"`.

```cshtml
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="40" Tilt="-40" RotationAngle="45">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@MarketShareData" XName="Brand" YName="Share" Name="Share" Radius="100%">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class MarketShare
    {
        public string Brand { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<MarketShare> MarketShareData = new List<MarketShare>
    {
        new MarketShare { Brand = "Samsung", Share = 24 },
        new MarketShare { Brand = "Apple", Share = 20 },
        new MarketShare { Brand = "Xiaomi", Share = 14 },
        new MarketShare { Brand = "Oppo", Share = 10 },
        new MarketShare { Brand = "Vivo", Share = 9 },
        new MarketShare { Brand = "Others", Share = 23 },
    };
}
```

![3D pie chart with a larger radius](images/pie-and-donut/blazor-3d-circular-chart-radius-customization.webp)

## Various radius pie chart

To give each slice its own radius, set the `Radius` property of the series to the name of a numeric field in the data source. The slice with the largest value fills the series radius, and the other slices are scaled in proportion to it. The values have no unit, so only their ratio matters.

```cshtml
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="50" Tilt="-30" RotationAngle="10">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@MarketShareData" XName="Brand" YName="Share" Name="Share" Radius="Radius">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class MarketShare
    {
        public string Brand { get; set; } = string.Empty;
        public double Share { get; set; }
        public double Radius { get; set; }
    }
    private List<MarketShare> MarketShareData = new List<MarketShare>
    {
        new MarketShare { Brand = "Samsung", Share = 24, Radius = 110 },
        new MarketShare { Brand = "Apple", Share = 20, Radius = 120 },
        new MarketShare { Brand = "Xiaomi", Share = 14, Radius = 130 },
        new MarketShare { Brand = "Oppo", Share = 10, Radius = 100 },
        new MarketShare { Brand = "Vivo", Share = 9, Radius = 115 },
        new MarketShare { Brand = "Others", Share = 23, Radius = 125 },
    };
}
```

![3D pie chart with a different radius for each slice](images/pie-and-donut/blazor-3d-circular-chart-various-radius-pie-chart.webp)

## 3D doughnut chart

To render a 3D doughnut chart, set the `InnerRadius` property of the series to a value greater than `0%`. Use `Radius` together with `InnerRadius` to control the thickness of the ring.

```cshtml
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="70" Tilt="-40" RotationAngle="30">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@MarketShareData" XName="Brand" YName="Share" Name="Share" Radius="80%" InnerRadius="40%">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class MarketShare
    {
        public string Brand { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<MarketShare> MarketShareData = new List<MarketShare>
    {
        new MarketShare { Brand = "Samsung", Share = 24 },
        new MarketShare { Brand = "Apple", Share = 20 },
        new MarketShare { Brand = "Xiaomi", Share = 14 },
        new MarketShare { Brand = "Oppo", Share = 10 },
        new MarketShare { Brand = "Vivo", Share = 9 },
        new MarketShare { Brand = "Others", Share = 23 },
    };
}
```

![3D doughnut chart of smartphone market share](images/pie-and-donut/blazor-3d-circular-chart-3d-doughnut-chart.webp)

## Start and end angle

By default, the series is rendered as a full circle from `0` to `360` degrees. The `StartAngle` and `EndAngle` properties of the series can be used to render a semi-circular or partial pie or doughnut chart.

```cshtml
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-45" RotationAngle="0">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@MarketShareData" XName="Brand" YName="Share" Name="Share" InnerRadius="40%" StartAngle="180" EndAngle="360">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class MarketShare
    {
        public string Brand { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<MarketShare> MarketShareData = new List<MarketShare>
    {
        new MarketShare { Brand = "Samsung", Share = 24 },
        new MarketShare { Brand = "Apple", Share = 20 },
        new MarketShare { Brand = "Xiaomi", Share = 14 },
        new MarketShare { Brand = "Oppo", Share = 10 },
        new MarketShare { Brand = "Vivo", Share = 9 },
        new MarketShare { Brand = "Others", Share = 23 },
    };
}
```

![3D semi-circular doughnut chart using start and end angles](images/pie-and-donut/blazor-3d-circular-chart-start-and-end-angle.webp)

## Point color mapping

The fill color of each slice can be mapped from the data source by using the `PointColorMapping` property of the series. Specify the name of the data source property that holds the color value.

```cshtml
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="50" Tilt="-30" RotationAngle="60">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@MarketShareData" XName="Brand" YName="Share" Name="Share" PointColorMapping="Fill">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class MarketShare
    {
        public string Brand { get; set; } = string.Empty;
        public double Share { get; set; }
        public string Fill { get; set; } = string.Empty;
    }
    private List<MarketShare> MarketShareData = new List<MarketShare>
    {
        new MarketShare { Brand = "Samsung", Share = 24, Fill = "#498fff" },
        new MarketShare { Brand = "Apple", Share = 20, Fill = "#ffa060" },
        new MarketShare { Brand = "Xiaomi", Share = 14, Fill = "#ff68b6" },
        new MarketShare { Brand = "Oppo", Share = 10, Fill = "#81e2a1" },
        new MarketShare { Brand = "Vivo", Share = 9, Fill = "#9c6bff" },
        new MarketShare { Brand = "Others", Share = 23, Fill = "#f2c94c" },
    };
}
```

![3D pie chart with slice colors mapped from the data](images/pie-and-donut/blazor-3d-circular-chart-point-color-mapping.webp)

## Series visibility and opacity

Use the following properties of the series to control how it is drawn:

* `Visible`: Shows or hides the series. The default value is `true`. Only the first series whose `Visible` is `true` is drawn and shown in the legend.
* `Opacity`: Specifies the opacity of the slices, from `0` (transparent) to `1` (opaque). The default value is `1`.

```cshtml
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="80" Tilt="-45">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@MarketShareData" XName="Brand" YName="Share" Name="Share" Opacity="0.7">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class MarketShare
    {
        public string Brand { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<MarketShare> MarketShareData = new List<MarketShare>
    {
        new MarketShare { Brand = "Samsung", Share = 24 },
        new MarketShare { Brand = "Apple", Share = 20 },
        new MarketShare { Brand = "Xiaomi", Share = 14 },
        new MarketShare { Brand = "Oppo", Share = 10 },
        new MarketShare { Brand = "Vivo", Share = 9 },
        new MarketShare { Brand = "Others", Share = 23 },
    };
}
```

![3D pie chart with semi-transparent slices](images/pie-and-donut/blazor-3d-circular-chart-series-opacity.webp)

## See also

* [Appearance](./appearance)
* [Empty points](./empty-points)
* [Data label](./data-label)
