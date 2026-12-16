---
layout: post
title: Blazor 3D Circular Chart Data Labels | Syncfusion®
description: Add and customize data labels in the Blazor 3D Circular Chart, including position, format, smart labels, connector lines, styling, and templates.
platform: chart-sdk
control: 3D Circular Chart
documentation: ug
keywords: Blazor 3D Circular Chart, SfCircularChart3D, data label, label position, smart labels, connector, label template, Syncfusion Blazor Charts
appliesto: UI Component Suite, Chart SDK
---

# Blazor 3D Circular Chart Data Label

Data labels display information about the data points directly on the slices of the Blazor 3D Circular Chart, such as the category name, the value, or the percentage share. You can show the labels inside or outside the slices, format their content, avoid collisions with smart labels, style the connector lines, and customize the label appearance or replace it completely with a template.

Data labels are configured through the `CircularChart3DDataLabelSettings` child component of `CircularChart3DSeries`. The connector, font, and border of the labels are configured through the `CircularChart3DConnector`, `CircularChart3DDataLabelFont`, and `CircularChart3DDataLabelBorder` components inside the data label settings.

N> **Default values:** `Visible` is `false`, `Position` is `CircularChart3DLabelPosition.Inside`, `Fill` is `transparent`, `EnableRotation` is `false`, `Angle` is `0`, and `MaxWidth` is `0`, which means the label width is not restricted.

## Data labels

Set the `Visible` property of `CircularChart3DDataLabelSettings` to `true` to display a data label for each slice. By default, the label shows the Y value of the point.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-20">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@RevenueData" XName="Region" YName="Revenue" Name="Revenue">
            <CircularChart3DDataLabelSettings Visible="true"></CircularChart3DDataLabelSettings>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class RegionRevenue
    {
        public string Region { get; set; } = string.Empty;
        public double Revenue { get; set; }
    }
    private List<RegionRevenue> RevenueData = new List<RegionRevenue>
    {
        new RegionRevenue { Region = "North America", Revenue = 3000 },
        new RegionRevenue { Region = "Europe", Revenue = 2400 },
        new RegionRevenue { Region = "Asia Pacific", Revenue = 2000 },
        new RegionRevenue { Region = "Latin America", Revenue = 700 },
        new RegionRevenue { Region = "Middle East", Revenue = 600 },
        new RegionRevenue { Region = "Africa", Revenue = 400 },
        new RegionRevenue { Region = "Central Asia", Revenue = 500 },
        new RegionRevenue { Region = "Oceania", Revenue = 400 },
    };
}
```

![3D circular chart with data labels on the slices](images/data-label/blazor-3d-circular-chart-data-labels.webp)

## Label position

The `Position` property of `CircularChart3DDataLabelSettings` places the data labels either `Inside` or `Outside` of the slices by using the `CircularChart3DLabelPosition` enum. The default value is `Inside`.

### Outside

Set `Position` to `Outside` to place the labels around the chart. Outside labels are connected to their slices with connector lines.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-20">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@RevenueData" XName="Region" YName="Revenue" Name="Revenue">
            <CircularChart3DDataLabelSettings Visible="true" Position="CircularChart3DLabelPosition.Outside"></CircularChart3DDataLabelSettings>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class RegionRevenue
    {
        public string Region { get; set; } = string.Empty;
        public double Revenue { get; set; }
    }
    private List<RegionRevenue> RevenueData = new List<RegionRevenue>
    {
        new RegionRevenue { Region = "North America", Revenue = 3000 },
        new RegionRevenue { Region = "Europe", Revenue = 2400 },
        new RegionRevenue { Region = "Asia Pacific", Revenue = 2000 },
        new RegionRevenue { Region = "Latin America", Revenue = 700 },
        new RegionRevenue { Region = "Middle East", Revenue = 600 },
        new RegionRevenue { Region = "Africa", Revenue = 400 },
        new RegionRevenue { Region = "Central Asia", Revenue = 500 },
        new RegionRevenue { Region = "Oceania", Revenue = 400 },
    };
}
```

![3D circular chart with data labels outside the slices](images/data-label/blazor-3d-circular-chart-outside.webp)

## Label content and formatting

### Custom text mapping

The `Name` property of `CircularChart3DDataLabelSettings` maps a property from the data source that supplies the label text. The mapped text is available as the `${point.text}` token. In the following example, the `Text` property of the data source is displayed as the label.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="50" Tilt="-30" RotationAngle="0">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@RevenueData" XName="Region" YName="Revenue" Name="Revenue">
            <CircularChart3DDataLabelSettings Visible="true" Name="Text" Position="CircularChart3DLabelPosition.Outside"></CircularChart3DDataLabelSettings>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class RegionRevenue
    {
        public string Region { get; set; } = string.Empty;
        public double Revenue { get; set; }
        public string Text { get; set; } = string.Empty;
    }
    private List<RegionRevenue> RevenueData = new List<RegionRevenue>
    {
        new RegionRevenue { Region = "North America", Revenue = 3200, Text = "North America: 32%" },
        new RegionRevenue { Region = "Europe", Revenue = 2400, Text = "Europe: 24%" },
        new RegionRevenue { Region = "Asia Pacific", Revenue = 2200, Text = "Asia Pacific: 22%" },
        new RegionRevenue { Region = "Latin America", Revenue = 700, Text = "Latin America: 7%" },
        new RegionRevenue { Region = "Middle East", Revenue = 600, Text = "Middle East: 6%" },
        new RegionRevenue { Region = "Africa", Revenue = 400, Text = "Africa: 4%" },
        new RegionRevenue { Region = "Central Asia", Revenue = 300, Text = "Central Asia: 3%" },
        new RegionRevenue { Region = "Oceania", Revenue = 200, Text = "Oceania: 2%" },
    };
}
```

![3D circular chart with data labels that show custom text from the data](images/data-label/blazor-3d-circular-chart-custom-text-mapping.webp)

### Label format

The `Format` property customizes the label content by using the following tokens:

| Token | Description |
|-------|-------------|
| `${point.x}` | X value of the point, which is the category name. |
| `${point.y}` | Y value of the point. |
| `${point.percentage}` | Percentage share of the point in the total of the visible slices. |
| `${point.text}` | Text mapped through the `Name` property. |

```cshtml
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="50" Tilt="-30" RotationAngle="15">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@RevenueData" XName="Region" YName="Revenue" Name="Revenue">
            <CircularChart3DDataLabelSettings Visible="true" Position="CircularChart3DLabelPosition.Outside" Format="${point.x} : ${point.y} (${point.percentage}%)"></CircularChart3DDataLabelSettings>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class RegionRevenue
    {
        public string Region { get; set; } = string.Empty;
        public double Revenue { get; set; }
    }
    private List<RegionRevenue> RevenueData = new List<RegionRevenue>
    {
        new RegionRevenue { Region = "North America", Revenue = 3200 },
        new RegionRevenue { Region = "Europe", Revenue = 2400 },
        new RegionRevenue { Region = "Asia Pacific", Revenue = 2200 },
        new RegionRevenue { Region = "Latin America", Revenue = 700 },
        new RegionRevenue { Region = "Middle East", Revenue = 600 },
        new RegionRevenue { Region = "Africa", Revenue = 400 },
        new RegionRevenue { Region = "Central Asia", Revenue = 300 },
        new RegionRevenue { Region = "Oceania", Revenue = 200 },
    };
}
```

![3D circular chart with formatted data labels](images/data-label/blazor-3d-circular-chart-label-format.webp)

### Maximum label width

When the label text is longer than the available space, use the `MaxWidth` property to restrict the label width in pixels. Text that exceeds the width is wrapped or trimmed based on the `TextOverflow` property of `CircularChart3DDataLabelFont`.

```cshtml
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="45" Tilt="-30" RotationAngle="10">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@RevenueData" XName="Region" YName="Revenue" Name="Revenue">
            <CircularChart3DDataLabelSettings Visible="true" Name="Text" Position="CircularChart3DLabelPosition.Outside" MaxWidth="80"></CircularChart3DDataLabelSettings>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class RegionRevenue
    {
        public string Region { get; set; } = string.Empty;
        public double Revenue { get; set; }
        public string Text { get; set; } = string.Empty;
    }
    private List<RegionRevenue> RevenueData = new List<RegionRevenue>
    {
        new RegionRevenue { Region = "North America", Revenue = 3200, Text = "North America region revenue: 32%" },
        new RegionRevenue { Region = "Europe", Revenue = 2400, Text = "Europe region revenue: 24%" },
        new RegionRevenue { Region = "Asia Pacific", Revenue = 2200, Text = "Asia Pacific region revenue: 22%" },
        new RegionRevenue { Region = "Latin America", Revenue = 700, Text = "Latin America region revenue: 7%" },
        new RegionRevenue { Region = "Middle East", Revenue = 600, Text = "Middle East region revenue: 6%" },
        new RegionRevenue { Region = "Africa", Revenue = 400, Text = "Africa region revenue: 4%" },
        new RegionRevenue { Region = "Central Asia", Revenue = 300, Text = "Central Asia region revenue: 3%" },
        new RegionRevenue { Region = "Oceania", Revenue = 200, Text = "Oceania region revenue: 2%" },
    };
}
```

![3D circular chart with wrapped data labels](images/data-label/blazor-3d-circular-chart-maximum-label-width.webp)

## Smart labels and connectors

### Smart labels

When the slices are small or close to each other, the outside labels can overlap. Set the `EnableSmartLabels` property of `SfCircularChart3D` to `true` to arrange the labels without overlapping with each other, with the slices, or with the legend.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D

<SfCircularChart3D Depth="45" Tilt="-45" EnableSmartLabels="false">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@RevenueData" XName="Region" YName="Revenue" Name="Revenue">
            <CircularChart3DDataLabelSettings Visible="true" Name="Region" Position="CircularChart3DLabelPosition.Outside">
            </CircularChart3DDataLabelSettings>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>

@code {
    public class RegionRevenue
    {
        public string Region { get; set; } = string.Empty;
        public double Revenue { get; set; }
    }

    private List<RegionRevenue> RevenueData = new List<RegionRevenue>
    {
        new RegionRevenue { Region = "North America", Revenue = 3000 },
        new RegionRevenue { Region = "Europe", Revenue = 2000 },
        new RegionRevenue { Region = "Asia Pacific", Revenue = 2200 },
        new RegionRevenue { Region = "Latin America", Revenue = 700 },
        new RegionRevenue { Region = "Middle East", Revenue = 600 },
        new RegionRevenue { Region = "Africa", Revenue = 400 },
        new RegionRevenue { Region = "Central Asia", Revenue = 300 },
        new RegionRevenue { Region = "Oceania", Revenue = 200 },
        new RegionRevenue { Region = "Caribbean", Revenue = 150 },
        new RegionRevenue { Region = "Eastern Europe", Revenue = 130 },
        new RegionRevenue { Region = "South Asia", Revenue = 110 },
        new RegionRevenue { Region = "Southeast Asia", Revenue = 230 },
        new RegionRevenue { Region = "Northern Europe", Revenue = 105 },
        new RegionRevenue { Region = "Western Africa", Revenue = 120 },
        new RegionRevenue { Region = "Central America", Revenue = 109 },
        new RegionRevenue { Region = "Pacific Islands", Revenue = 152 }
    };
}
```

![3D circular chart with data labels arranged to avoid overlap](images/data-label/blazor-3d-circular-chart-smart-labels.webp)

### Connector lines

The `CircularChart3DConnector` component customizes the lines that connect the outside labels to the slices. Use the following properties:

* `Color` - Sets the color of the line. When it is empty, the color of the point is used.
* `Width` - Sets the width of the line in pixels. The default value is `1`.
* `Length` - Sets the length of the line, for example `20px`. When it is not set, a length of 16 pixels is used.
* `DashArray` - Sets the SVG dash pattern of the line, for example `4,2`.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="50" Tilt="-40">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@RevenueData" XName="Region" YName="Revenue" Name="Revenue">
            <CircularChart3DDataLabelSettings Visible="true" Name="Region" Position="CircularChart3DLabelPosition.Outside">
                <CircularChart3DConnector Color="#6c757d" Width="2" Length="30px" DashArray="4,2"></CircularChart3DConnector>
            </CircularChart3DDataLabelSettings>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class RegionRevenue
    {
        public string Region { get; set; } = string.Empty;
        public double Revenue { get; set; }
    }
    private List<RegionRevenue> RevenueData = new List<RegionRevenue>
    {
        new RegionRevenue { Region = "North America", Revenue = 3200 },
        new RegionRevenue { Region = "Europe", Revenue = 2400 },
        new RegionRevenue { Region = "Asia Pacific", Revenue = 2200 },
        new RegionRevenue { Region = "Latin America", Revenue = 700 },
        new RegionRevenue { Region = "Middle East", Revenue = 600 },
        new RegionRevenue { Region = "Africa", Revenue = 400 },
        new RegionRevenue { Region = "Central Asia", Revenue = 300 },
        new RegionRevenue { Region = "Oceania", Revenue = 200 },
    };
}
```

![3D circular chart with connector lines from slices to outside labels](images/data-label/blazor-3d-circular-chart-connector-lines.webp)

## Label styling, rotation, and templates

### Background and border

The `Fill` property of `CircularChart3DDataLabelSettings` sets the background color of the label. The `CircularChart3DDataLabelBorder` component adds a border to the label through its `Color` and `Width` properties.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="50" Tilt="-30" RotationAngle="20">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@RevenueData" XName="Region" YName="Revenue" Name="Revenue">
            <CircularChart3DDataLabelSettings Visible="true" Name="Region" Fill="#f0f4ff" Position="CircularChart3DLabelPosition.Outside">
                <CircularChart3DDataLabelBorder Color="#498fff" Width="2"></CircularChart3DDataLabelBorder>
            </CircularChart3DDataLabelSettings>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class RegionRevenue
    {
        public string Region { get; set; } = string.Empty;
        public double Revenue { get; set; }
    }
    private List<RegionRevenue> RevenueData = new List<RegionRevenue>
    {
        new RegionRevenue { Region = "North America", Revenue = 3200 },
        new RegionRevenue { Region = "Europe", Revenue = 2400 },
        new RegionRevenue { Region = "Asia Pacific", Revenue = 2200 },
        new RegionRevenue { Region = "Latin America", Revenue = 700 },
        new RegionRevenue { Region = "Middle East", Revenue = 600 },
        new RegionRevenue { Region = "Africa", Revenue = 400 },
        new RegionRevenue { Region = "Central Asia", Revenue = 300 },
        new RegionRevenue { Region = "Oceania", Revenue = 200 },
    };
}
```

![3D circular chart with data labels that have a background and border](images/data-label/blazor-3d-circular-chart-background-and-border.webp)

### Font

The `CircularChart3DDataLabelFont` component customizes the label text through the `Size`, `Color`, `FontFamily`, `FontWeight`, `FontStyle`, and `Opacity` properties. It also provides the following properties:

* `TextAlignment`: Specifies the alignment of the text lines within a multi-line data label by using the `Alignment` enum. The default value is `Alignment.Center`. The available values are:
    * `Near` - Aligns the text to the near (start) edge.
    * `Center` - Aligns the text to the center.
    * `Far` - Aligns the text to the far (end) edge.
* `TextOverflow`: Specifies how data label text that exceeds the available width is handled by using the `TextOverflow` enum. The default value is `TextOverflow.Wrap`. The available values are:
    * `None` - Displays the text as it is, even when it exceeds the available width.
    * `Trim` - Trims the text that exceeds the available width.
    * `Wrap` - Wraps the text onto multiple lines when it exceeds the available width.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="80" Tilt="-30" RotationAngle="10">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@RevenueData" XName="Region" YName="Revenue" Name="Revenue">
            <CircularChart3DDataLabelSettings Visible="true" Name="Region" Position="CircularChart3DLabelPosition.Inside">
                <CircularChart3DDataLabelFont Size="14px" Color="#ffffff" FontWeight="600" FontStyle="italic"></CircularChart3DDataLabelFont>
            </CircularChart3DDataLabelSettings>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class RegionRevenue
    {
        public string Region { get; set; } = string.Empty;
        public double Revenue { get; set; }
    }
    private List<RegionRevenue> RevenueData = new List<RegionRevenue>
    {
        new RegionRevenue { Region = "North America", Revenue = 3200 },
        new RegionRevenue { Region = "Europe", Revenue = 2400 },
        new RegionRevenue { Region = "Asia Pacific", Revenue = 2200 },
        new RegionRevenue { Region = "Latin America", Revenue = 700 },
        new RegionRevenue { Region = "Middle East", Revenue = 600 },
        new RegionRevenue { Region = "Africa", Revenue = 400 },
        new RegionRevenue { Region = "Central Asia", Revenue = 300 },
        new RegionRevenue { Region = "Oceania", Revenue = 200 },
    };
}
```

![3D circular chart with styled data label text](images/data-label/blazor-3d-circular-chart-font.webp)

### Label rotation

Set the `EnableRotation` property of `CircularChart3DDataLabelSettings` to `true` to rotate the labels. Use the `Angle` property to specify the rotation angle in degrees.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="70" Tilt="-25" RotationAngle="0">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@RevenueData" XName="Region" YName="Revenue" Name="Revenue">
            <CircularChart3DDataLabelSettings Visible="true" Name="Region" EnableRotation="true" Angle="45" Position="CircularChart3DLabelPosition.Inside"></CircularChart3DDataLabelSettings>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class RegionRevenue
    {
        public string Region { get; set; } = string.Empty;
        public double Revenue { get; set; }
    }
    private List<RegionRevenue> RevenueData = new List<RegionRevenue>
    {
        new RegionRevenue { Region = "North America", Revenue = 3200 },
        new RegionRevenue { Region = "Europe", Revenue = 2400 },
        new RegionRevenue { Region = "Asia Pacific", Revenue = 2200 },
        new RegionRevenue { Region = "Latin America", Revenue = 700 },
        new RegionRevenue { Region = "Middle East", Revenue = 600 },
        new RegionRevenue { Region = "Africa", Revenue = 400 },
        new RegionRevenue { Region = "Central Asia", Revenue = 300 },
        new RegionRevenue { Region = "Oceania", Revenue = 200 },
    };
}
```

![3D circular chart with rotated data labels](images/data-label/blazor-3d-circular-chart-label-rotation.webp)

### Label template

The `Template` property of `CircularChart3DDataLabelSettings` replaces the default label with custom HTML content. The template receives the point information as `context`, and you can use the `X`, `Y`, and `Percentage` members of the point to build the content.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-30" RotationAngle="25">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@RevenueData" XName="Region" YName="Revenue" Name="Revenue">
            <CircularChart3DDataLabelSettings Visible="true" Position="CircularChart3DLabelPosition.Outside">
                <Template>
                    <div style="padding: 2px 6px; border-radius: 4px; background-color: #498fff; color: #ffffff;">
                        <span>@context.X: @context.Percentage.ToString("F1")%</span>
                    </div>
                </Template>
            </CircularChart3DDataLabelSettings>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class RegionRevenue
    {
        public string Region { get; set; } = string.Empty;
        public double Revenue { get; set; }
    }
    private List<RegionRevenue> RevenueData = new List<RegionRevenue>
    {
        new RegionRevenue { Region = "North America", Revenue = 3200 },
        new RegionRevenue { Region = "Europe", Revenue = 2400 },
        new RegionRevenue { Region = "Asia Pacific", Revenue = 2200 },
        new RegionRevenue { Region = "Latin America", Revenue = 700 },
        new RegionRevenue { Region = "Middle East", Revenue = 600 },
        new RegionRevenue { Region = "Africa", Revenue = 400 },
        new RegionRevenue { Region = "Central Asia", Revenue = 300 },
        new RegionRevenue { Region = "Oceania", Revenue = 200 },
    };
}
```

![3D circular chart with templated data labels](images/data-label/blazor-3d-circular-chart-label-template.webp)

## Grouping separator

Set the `EnableGroupingSeparator` property to `true` to format numeric values in data labels and tooltips with the group separator of the current culture. The default value is `false`.

```cshtml
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-20" EnableGroupingSeparator="true">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@RevenueData" XName="Region" YName="Revenue" Name="Revenue">
            <CircularChart3DDataLabelSettings Visible="true"></CircularChart3DDataLabelSettings>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class RegionRevenue
    {
        public string Region { get; set; } = string.Empty;
        public double Revenue { get; set; }
    }
    private List<RegionRevenue> RevenueData = new List<RegionRevenue>
    {
        new RegionRevenue { Region = "North America", Revenue = 3000 },
        new RegionRevenue { Region = "Europe", Revenue = 2400 },
        new RegionRevenue { Region = "Asia Pacific", Revenue = 2000 },
        new RegionRevenue { Region = "Latin America", Revenue = 700 },
        new RegionRevenue { Region = "Middle East", Revenue = 600 },
        new RegionRevenue { Region = "Africa", Revenue = 400 },
        new RegionRevenue { Region = "Central Asia", Revenue = 500 },
        new RegionRevenue { Region = "Oceania", Revenue = 400 },
    };
}
```

![3D circular chart with grouping separators in label values](images/data-label/blazor-3d-circular-chart-grouping-separator.webp)

## See also

* [Appearance](./appearance)
* [Pie and doughnut](./pie-and-donut)
* [Empty points](./empty-points)
* [Legend](./legend)
* [Tooltip](./tooltip)
