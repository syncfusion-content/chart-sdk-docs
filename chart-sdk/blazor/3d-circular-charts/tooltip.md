---
layout: post
title: Blazor 3D Circular Chart Tooltip Examples | Syncfusion®
description: Learn how to enable and customize tooltips in the Blazor 3D Circular Chart, including format, header, text mapping, animation, styling, and templates.
platform: chart-sdk
control: 3D Circular Chart
documentation: ug
keywords: Blazor 3D Circular Chart, SfCircularChart3D, tooltip, tooltip format, tooltip header, tooltip template, tooltip mapping, Syncfusion Blazor Charts
appliesto: UI Component Suite, Chart SDK
---

# Blazor 3D Circular Chart Tooltip

The tooltip of the `Blazor 3D Circular Chart` displays information about a slice when you hover over it. You can enable it, format its content and header, map custom text from the data source, customize its appearance and animation, or replace the content with a custom template.

The tooltip is configured through the `CircularChart3DTooltipSettings` child component of `SfCircularChart3D`. Its text style and border are configured through the `CircularChart3DTooltipTextStyle` and `CircularChart3DBorder` components.

N> **Default values:** `Enable` is `false`, `Format` is empty, which uses `${point.x} : <b>${point.y}</b>`, `Opacity` is `null`, which uses the theme value, `EnableAnimation` is `true`, `Duration` is `300`, `FadeOutDuration` is `1000`, `EnableTextWrap` is `false`, and `EnableMarker` is `true`.

## Enabling tooltips

Set the `Enable` property of `CircularChart3DTooltipSettings` to `true` to display the tooltip when you hover over a slice.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Website Traffic Sources" Depth="60" Tilt="-35" RotationAngle="20">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@TrafficData" XName="Source" YName="Visits" Name="Traffic">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DTooltipSettings Enable="true"></CircularChart3DTooltipSettings>
</SfCircularChart3D>
@code {
    public class TrafficSource
    {
        public string Source { get; set; }
        public double Visits { get; set; }
    }
    public List<TrafficSource> TrafficData = new List<TrafficSource>
    {
        new TrafficSource { Source = "Organic Search", Visits = 45 },
        new TrafficSource { Source = "Direct", Visits = 25 },
        new TrafficSource { Source = "Social Media", Visits = 15 },
        new TrafficSource { Source = "Referral", Visits = 10 },
        new TrafficSource { Source = "Email", Visits = 5 },
    };
}
```

![Blazor 3D Circular Chart - Enabling tooltips](images/tooltip/blazor-3d-circular-chart-enabling-tooltips.webp)

## Tooltip formatting and header

### Format

The `Format` property customizes the tooltip content by using the following tokens:

| Token | Description |
|-------|-------------|
| `${point.x}` | X value of the point, which is the category name. |
| `${point.y}` | Y value of the point. |
| `${point.percentage}` | Percentage share of the point in the total of the visible slices. |
| `${point.tooltip}` | Text mapped through the `TooltipMappingName` property of the series. |
| `${series.name}` | Name of the series. |

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Website Traffic Sources" Depth="60" Tilt="-40" RotationAngle="35">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@TrafficData" XName="Source" YName="Visits" Name="Traffic">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DTooltipSettings Enable="true" Format="${series.name} - ${point.x}<br/>Visits: <b>${point.y}</b> (${point.percentage}%)"></CircularChart3DTooltipSettings>
</SfCircularChart3D>
@code {
    public class TrafficSource
    {
        public string Source { get; set; }
        public double Visits { get; set; }
    }
    public List<TrafficSource> TrafficData = new List<TrafficSource>
    {
        new TrafficSource { Source = "Organic Search", Visits = 45 },
        new TrafficSource { Source = "Direct", Visits = 25 },
        new TrafficSource { Source = "Social Media", Visits = 15 },
        new TrafficSource { Source = "Referral", Visits = 10 },
        new TrafficSource { Source = "Email", Visits = 5 },
    };
}
```

![Blazor 3D Circular Chart - Format](images/tooltip/blazor-3d-circular-chart-format.webp)

### Tooltip text mapping

The `TooltipMappingName` property of `CircularChart3DSeries` maps a property from the data source that supplies custom tooltip text. Use the `${point.tooltip}` token in the `Format` property to show the mapped text.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Website Traffic Sources" Depth="50" Tilt="-30" RotationAngle="50">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@TrafficData" XName="Source" YName="Visits" Name="Traffic" TooltipMappingName="Description">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DTooltipSettings Enable="true" Format="${point.tooltip}"></CircularChart3DTooltipSettings>
</SfCircularChart3D>
@code {
    public class TrafficSource
    {
        public string Source { get; set; }
        public double Visits { get; set; }
        public string Description { get; set; }
    }
    public List<TrafficSource> TrafficData = new List<TrafficSource>
    {
        new TrafficSource { Source = "Organic Search", Visits = 45, Description = "Organic Search drives the most visits" },
        new TrafficSource { Source = "Direct", Visits = 25, Description = "Direct visits from typed URLs and bookmarks" },
        new TrafficSource { Source = "Social Media", Visits = 15, Description = "Visits from social media platforms" },
        new TrafficSource { Source = "Referral", Visits = 10, Description = "Visits from links on other websites" },
        new TrafficSource { Source = "Email", Visits = 5, Description = "Visits from email campaigns" },
    };
}
```

![Blazor 3D Circular Chart - Tooltip text mapping](images/tooltip/blazor-3d-circular-chart-tooltip-text-mapping.webp)

### Header

The `Header` property sets the header text of the tooltip. By default, the series name is shown as the header. To hide the header, set the property to a single space.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Website Traffic Sources" Depth="70" Tilt="-35" RotationAngle="15">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@TrafficData" XName="Source" YName="Visits" Name="Traffic">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DTooltipSettings Enable="true" Header="Traffic source"></CircularChart3DTooltipSettings>
</SfCircularChart3D>
@code {
    public class TrafficSource
    {
        public string Source { get; set; }
        public double Visits { get; set; }
    }
    public List<TrafficSource> TrafficData = new List<TrafficSource>
    {
        new TrafficSource { Source = "Organic Search", Visits = 45 },
        new TrafficSource { Source = "Direct", Visits = 25 },
        new TrafficSource { Source = "Social Media", Visits = 15 },
        new TrafficSource { Source = "Referral", Visits = 10 },
        new TrafficSource { Source = "Email", Visits = 5 },
    };
}
```

![Blazor 3D Circular Chart - Header](images/tooltip/blazor-3d-circular-chart-header.webp)

## Tooltip customization and templates

### Appearance

Use the following properties of `CircularChart3DTooltipSettings` to customize the appearance of the tooltip:

* `Fill` - Sets the background color of the tooltip. When it is empty, the theme color is used.
* `Opacity` - Sets the opacity of the tooltip background.
* `EnableMarker` - Shows or hides the marker that has the color of the slice.
* `EnableTextWrap` - Wraps long tooltip text into multiple lines.

The `CircularChart3DTooltipTextStyle` component customizes the tooltip text through the `Size`, `Color`, `FontFamily`, `FontWeight`, `FontStyle`, and `Opacity` properties, and the `CircularChart3DBorder` component adds a border through the `Color` and `Width` properties.

N> The `CircularChart3DTooltipBorder` component can also be used inside `CircularChart3DTooltipSettings` instead of `CircularChart3DBorder`. It derives from `CircularChart3DBorder` and has the same `Color` (default is an empty string) and `Width` (default is `0`) properties.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Website Traffic Sources" Depth="60" Tilt="-30" RotationAngle="40">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@TrafficData" XName="Source" YName="Visits" Name="Traffic">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DTooltipSettings Enable="true" Fill="#498fff" Opacity="0.85" EnableMarker="false" EnableTextWrap="true">
        <CircularChart3DTooltipTextStyle Size="14px" Color="#ffffff" FontWeight="600"></CircularChart3DTooltipTextStyle>
        <CircularChart3DBorder Color="#1f4fb3" Width="2"></CircularChart3DBorder>
    </CircularChart3DTooltipSettings>
</SfCircularChart3D>
@code {
    public class TrafficSource
    {
        public string Source { get; set; }
        public double Visits { get; set; }
    }
    public List<TrafficSource> TrafficData = new List<TrafficSource>
    {
        new TrafficSource { Source = "Organic Search", Visits = 45 },
        new TrafficSource { Source = "Direct", Visits = 25 },
        new TrafficSource { Source = "Social Media", Visits = 15 },
        new TrafficSource { Source = "Referral", Visits = 10 },
        new TrafficSource { Source = "Email", Visits = 5 },
    };
}
```

![Blazor 3D Circular Chart - Appearance](images/tooltip/blazor-3d-circular-chart-appearance.webp)

### Animation

The tooltip moves smoothly between slices when `EnableAnimation` is `true`. The `Duration` property sets the duration of the movement in milliseconds, and the `FadeOutDuration` property sets the time in milliseconds that the tooltip takes to fade out after the pointer leaves the chart.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Website Traffic Sources" Depth="55" Tilt="-40" RotationAngle="25">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@TrafficData" XName="Source" YName="Visits" Name="Traffic">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DTooltipSettings Enable="true" EnableAnimation="true" Duration="500" FadeOutDuration="2000"></CircularChart3DTooltipSettings>
</SfCircularChart3D>
@code {
    public class TrafficSource
    {
        public string Source { get; set; }
        public double Visits { get; set; }
    }
    public List<TrafficSource> TrafficData = new List<TrafficSource>
    {
        new TrafficSource { Source = "Organic Search", Visits = 45 },
        new TrafficSource { Source = "Direct", Visits = 25 },
        new TrafficSource { Source = "Social Media", Visits = 15 },
        new TrafficSource { Source = "Referral", Visits = 10 },
        new TrafficSource { Source = "Email", Visits = 5 },
    };
}
```

![Blazor 3D Circular Chart - Animation](images/tooltip/blazor-3d-circular-chart-animation.gif)

### Tooltip location

The `CircularChart3DLocation` component is also accepted inside `CircularChart3DTooltipSettings`. The tooltip is then placed at the `X` and `Y` coordinates, which are specified in pixels. The default value of both properties is `0`.

```cshtml
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Website Traffic Sources" Depth="60" Tilt="-35" RotationAngle="0">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@TrafficData" XName="Source" YName="Visits" Name="Traffic">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DTooltipSettings Enable="true">
        <CircularChart3DLocation X="100" Y="40"></CircularChart3DLocation>
    </CircularChart3DTooltipSettings>
</SfCircularChart3D>
@code {
    public class TrafficSource
    {
        public string Source { get; set; }
        public double Visits { get; set; }
    }
    public List<TrafficSource> TrafficData = new List<TrafficSource>
    {
        new TrafficSource { Source = "Organic Search", Visits = 45 },
        new TrafficSource { Source = "Direct", Visits = 25 },
        new TrafficSource { Source = "Social Media", Visits = 15 },
        new TrafficSource { Source = "Referral", Visits = 10 },
        new TrafficSource { Source = "Email", Visits = 5 },
    };
}
```

![Blazor 3D Circular Chart - Tooltip location](images/tooltip/blazor-3d-circular-chart-tooltip-location.webp)

### Tooltip template

The `Template` property of `CircularChart3DTooltipSettings` replaces the default tooltip with custom HTML content. The template receives the point information as `context`, and you can use the `X`, `Y`, and `Percentage` members of the point to build the content.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Website Traffic Sources" Depth="65" Tilt="-30" RotationAngle="30">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@TrafficData" XName="Source" YName="Visits" Name="Traffic">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DTooltipSettings Enable="true">
        <Template>
            <div style="padding: 6px 10px;">
                <h4 style="margin: 0 0 4px 0;">@context.X</h4>
                <p style="margin: 0;">Visits: <strong>@context.Y</strong> (@context.Percentage.ToString("F1")%)</p>
            </div>
        </Template>
    </CircularChart3DTooltipSettings>
</SfCircularChart3D>
@code {
    public class TrafficSource
    {
        public string Source { get; set; }
        public double Visits { get; set; }
    }
    public List<TrafficSource> TrafficData = new List<TrafficSource>
    {
        new TrafficSource { Source = "Organic Search", Visits = 45 },
        new TrafficSource { Source = "Direct", Visits = 25 },
        new TrafficSource { Source = "Social Media", Visits = 15 },
        new TrafficSource { Source = "Referral", Visits = 10 },
        new TrafficSource { Source = "Email", Visits = 5 },
    };
}
```

![Blazor 3D Circular Chart - Tooltip template](images/tooltip/blazor-3d-circular-chart-tooltip-template.webp)

## See also

* [Appearance](./appearance)
* [Pie and doughnut](./pie-and-donut)
* [Empty points](./empty-points)
* [Data label](./data-label)
* [Legend](./legend)
* [Getting started with Blazor Web App](./getting-started-with-web-app)
