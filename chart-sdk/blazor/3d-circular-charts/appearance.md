---
layout: post
title: Blazor 3D Circular Chart Appearance | Syncfusion®
description: Customize the Blazor 3D Circular Chart look with themes, slice colors, background, border, margin, depth, tilt, rotation, explode, and titles.
platform: chart-sdk
control: 3D Circular Chart
documentation: ug
keywords: Blazor 3D Circular Chart, SfCircularChart3D, 3D chart depth, 3D chart tilt, 3D chart rotation, Blazor 3D pie chart colors, Blazor 3D chart themes, slice explosion, Syncfusion Blazor Charts
appliesto: UI Component Suite, Chart SDK
---

# Blazor 3D Circular Chart Appearance

## Built-in themes

The 3D Circular Chart ships with built-in themes that control the overall look and feel of the chart, including slice colors, fonts, backgrounds, and supporting elements such as tooltips and legends. Set `Theme` on `SfCircularChart3D` to one of the available Syncfusion themes, such as `Bootstrap5`, `Tailwind`, `Fluent2`, `Material3`, or `HighContrast`, to match the visual style of your application. The default value is `Bootstrap5`.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="50" Tilt="-30" RotationAngle="20" Theme="Theme.Material3">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@PowerSources" XName="Source" YName="Share" Name="Generation">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DLegendSettings Visible="true"></CircularChart3DLegendSettings>
</SfCircularChart3D>
@code {
    public class PowerSource
    {
        public string Source { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<PowerSource> PowerSources = new List<PowerSource>
    {
        new PowerSource { Source = "Natural Gas", Share = 38 },
        new PowerSource { Source = "Nuclear", Share = 19 },
        new PowerSource { Source = "Coal", Share = 16 },
        new PowerSource { Source = "Wind", Share = 10 },
        new PowerSource { Source = "Hydro", Share = 6 },
        new PowerSource { Source = "Solar", Share = 11 },
    };
}

{% endhighlight %}
{% endtabs %}

![Blazor 3D circular chart rendered with the Material 3 theme](images/appearance/blazor-3d-circular-chart-built-in-themes.webp)

## Custom color palette

The 3D Circular Chart applies colors from the active theme by default. To give each slice a color that matches your brand or data categories, pass an array of color values to the `Palettes` property of `CircularChart3DSeries`. The colors are applied to the slices in order, and the sequence repeats when there are more slices than colors. A 3D Circular Chart contains a single series, so the palette applies to every slice in the chart.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-40" RotationAngle="60">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@PowerSources" XName="Source" YName="Share" Name="Generation" Palettes="@Palettes">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DLegendSettings Visible="true"></CircularChart3DLegendSettings>
</SfCircularChart3D>
@code {
    private string[] Palettes = new string[] { "#498fff", "#ffa060", "#ff68b6", "#81e2a1", "#9c6bff", "#f2c94c" };
    public class PowerSource
    {
        public string Source { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<PowerSource> PowerSources = new List<PowerSource>
    {
        new PowerSource { Source = "Natural Gas", Share = 38 },
        new PowerSource { Source = "Nuclear", Share = 19 },
        new PowerSource { Source = "Coal", Share = 16 },
        new PowerSource { Source = "Wind", Share = 10 },
        new PowerSource { Source = "Hydro", Share = 6 },
        new PowerSource { Source = "Solar", Share = 11 },
    };
}

{% endhighlight %}
{% endtabs %}

![Blazor 3D circular chart with a custom color for each slice](images/appearance/blazor-3d-circular-chart-series-level-palette.webp)

## Chart size

Use the `Width` and `Height` properties of `SfCircularChart3D` to set the size of the chart in pixels (for example, `"600px"`) or as a percentage of the parent element (for example, `"100%"`). The default value of both properties is `100%`. A percentage height needs a parent element with a definite height; otherwise, a height of `450` pixels is used. Changing either value at runtime re-measures and re-renders the chart.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="50" Tilt="-30" RotationAngle="0" Width="600px" Height="400px">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@PowerSources" XName="Source" YName="Share" Name="Generation">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class PowerSource
    {
        public string Source { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<PowerSource> PowerSources = new List<PowerSource>
    {
        new PowerSource { Source = "Natural Gas", Share = 38 },
        new PowerSource { Source = "Nuclear", Share = 19 },
        new PowerSource { Source = "Coal", Share = 16 },
        new PowerSource { Source = "Wind", Share = 10 },
        new PowerSource { Source = "Hydro", Share = 6 },
        new PowerSource { Source = "Solar", Share = 11 },
    };
}

{% endhighlight %}
{% endtabs %}

![Blazor 3D circular chart with a fixed width and height](images/appearance/blazor-3d-circular-chart-chart-size.webp)

## Chart area customization

Customize the background color and border of the 3D Circular Chart by using the `Background` property and the `CircularChart3DBorder` child component. Use the `CircularChart3DMargin` child component to control the spacing between the 3D Circular Chart content and the edges of its container. Margins are specified independently for the `Left`, `Right`, `Top`, and `Bottom` sides, in pixels. The default value is `10` on each side.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="50" Tilt="-30" RotationAngle="25" Background="#e6f2ff">
    <CircularChart3DBorder Color="#498fff" Width="2"></CircularChart3DBorder>
    <CircularChart3DMargin Left="30" Right="30" Top="20" Bottom="20"></CircularChart3DMargin>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@PowerSources" XName="Source" YName="Share" Name="Generation">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class PowerSource
    {
        public string Source { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<PowerSource> PowerSources = new List<PowerSource>
    {
        new PowerSource { Source = "Natural Gas", Share = 38 },
        new PowerSource { Source = "Nuclear", Share = 19 },
        new PowerSource { Source = "Coal", Share = 16 },
        new PowerSource { Source = "Wind", Share = 10 },
        new PowerSource { Source = "Hydro", Share = 6 },
        new PowerSource { Source = "Solar", Share = 11 },
    };
}

{% endhighlight %}
{% endtabs %}

![Blazor 3D circular chart with a light blue chart background](images/appearance/blazor-3d-circular-chart-background-and-border-color.webp)

## Depth, tilt, and rotation angle

The 3D view of the chart is controlled by the `Depth`, `Tilt`, and `RotationAngle` properties of `SfCircularChart3D`. Together these properties define the thickness of the slices and the angle from which the chart is viewed.

* `Depth`: Specifies the thickness of the slices in pixels. The default value is `50`. Setting it to `0` renders a flat equivalent of the chart.
* `Tilt`: Specifies the tilt angle in degrees about the horizontal axis. The default value is `0`, which looks straight at the top face. A negative value tilts the chart so that you see the top face and the front edge of the slices.
* `RotationAngle`: Specifies the rotation angle in degrees about the central axis. The default value is `0`.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="100" Tilt="-50" RotationAngle="40">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@PowerSources" XName="Source" YName="Share" Name="Generation">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class PowerSource
    {
        public string Source { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<PowerSource> PowerSources = new List<PowerSource>
    {
        new PowerSource { Source = "Natural Gas", Share = 38 },
        new PowerSource { Source = "Nuclear", Share = 19 },
        new PowerSource { Source = "Coal", Share = 16 },
        new PowerSource { Source = "Wind", Share = 10 },
        new PowerSource { Source = "Hydro", Share = 6 },
        new PowerSource { Source = "Solar", Share = 11 },
    };
}

{% endhighlight %}
{% endtabs %}

![Blazor 3D circular chart with custom depth, tilt, and rotation angle](images/appearance/blazor-3d-circular-chart-depth-tilt-and-rotation-angle.webp)

## Interactive 3D rotation

Rotate the chart in any direction to explore your data from different perspectives. Set the `EnableRotation` property of `SfCircularChart3D` to `true` to enable this. The default value is `false`.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="70" Tilt="-30" RotationAngle="0" EnableRotation="true">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@PowerSources" XName="Source" YName="Share" Name="Generation">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class PowerSource
    {
        public string Source { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<PowerSource> PowerSources = new List<PowerSource>
    {
        new PowerSource { Source = "Natural Gas", Share = 38 },
        new PowerSource { Source = "Nuclear", Share = 19 },
        new PowerSource { Source = "Coal", Share = 16 },
        new PowerSource { Source = "Wind", Share = 10 },
        new PowerSource { Source = "Hydro", Share = 6 },
        new PowerSource { Source = "Solar", Share = 11 },
    };
}

{% endhighlight %}
{% endtabs %}

## Slice explosion

Slices can be moved outward from the center to emphasize them. Configure this behavior using the following properties of `CircularChart3DSeries`:

* `Explode`: When `true`, a slice explodes when it is clicked, and clicking it again collapses it. The default value is `false`.
* `ExplodeIndex`: Specifies the zero-based index of the slice to be exploded initially. The default value is `null`.
* `ExplodeAll`: When `true`, all the slices are exploded simultaneously. The default value is `false`.
* `ExplodeOffset`: Specifies the distance by which the exploded slices are moved, as a percentage of the series radius (for example, `20%`) or in pixels (for example, `20` or `20px`). The default value is `30%`.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-35" RotationAngle="30">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@PowerSources" XName="Source" YName="Share" Name="Generation"
                               Explode="true" ExplodeIndex="0" ExplodeOffset="20%">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class PowerSource
    {
        public string Source { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<PowerSource> PowerSources = new List<PowerSource>
    {
        new PowerSource { Source = "Natural Gas", Share = 38 },
        new PowerSource { Source = "Nuclear", Share = 19 },
        new PowerSource { Source = "Coal", Share = 16 },
        new PowerSource { Source = "Wind", Share = 10 },
        new PowerSource { Source = "Hydro", Share = 6 },
        new PowerSource { Source = "Solar", Share = 11 },
    };
}

{% endhighlight %}
{% endtabs %}

![Blazor 3D circular chart with slice explosion](images/appearance/blazor-3d-circular-chart-slice-explosion.webp)

## Animation

Use the `CircularChart3DAnimation` child component to customize the animation of a series. The `Enable` property turns the animation on or off, the `Duration` property sets how long the animation runs, and the `Delay` property sets how long to wait before the animation starts. Both values are in milliseconds.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="50" Tilt="-45">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@PowerSources" XName="Source" YName="Share" Name="Generation">
            <CircularChart3DAnimation Enable="true" Duration="2000" Delay="500"></CircularChart3DAnimation>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class PowerSource
    {
        public string Source { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<PowerSource> PowerSources = new List<PowerSource>
    {
        new PowerSource { Source = "Natural Gas", Share = 38 },
        new PowerSource { Source = "Nuclear", Share = 19 },
        new PowerSource { Source = "Coal", Share = 16 },
        new PowerSource { Source = "Wind", Share = 10 },
        new PowerSource { Source = "Hydro", Share = 6 },
        new PowerSource { Source = "Solar", Share = 11 },
    };
}

{% endhighlight %}
{% endtabs %}

## Title and subtitle

The 3D Circular Chart exposes a chart heading through the `Title` property and an optional secondary line through the `SubTitle` property on `SfCircularChart3D`. These strings default to empty, so the chart renders without a heading unless one is supplied. Use title text to identify the data being shown and subtitle text to add a reporting period, source, or other context.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Electricity Generation by Source" SubTitle="Share of total generation (%)" Depth="60" Tilt="-35" RotationAngle="20">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@PowerSources" XName="Source" YName="Share" Name="Generation">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class PowerSource
    {
        public string Source { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<PowerSource> PowerSources = new List<PowerSource>
    {
        new PowerSource { Source = "Natural Gas", Share = 38 },
        new PowerSource { Source = "Nuclear", Share = 19 },
        new PowerSource { Source = "Coal", Share = 16 },
        new PowerSource { Source = "Wind", Share = 10 },
        new PowerSource { Source = "Hydro", Share = 6 },
        new PowerSource { Source = "Solar", Share = 11 },
    };
}

{% endhighlight %}
{% endtabs %}

![Blazor 3D circular chart with a title and subtitle](images/appearance/blazor-3d-circular-chart-title-and-subtitle.webp)

## Customize the title and subtitle

Use the `CircularChart3DTitleStyle` and `CircularChart3DSubTitleStyle` child components to customize the title and subtitle text. Both components have the same properties. When a property is not set, the active theme value is used.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Electricity Generation by Source" SubTitle="Share of total generation (%)" Depth="60" Tilt="-35" RotationAngle="20">
    <CircularChart3DTitleStyle Size="22px" Color="#2c3e50" FontFamily="Segoe UI" FontWeight="Bold" FontStyle="normal"></CircularChart3DTitleStyle>
    <CircularChart3DSubTitleStyle Size="14px" Color="#7f8c8d" FontFamily="Arial, sans-serif" FontWeight="600" FontStyle="normal"></CircularChart3DSubTitleStyle>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@PowerSources" XName="Source" YName="Share" Name="Generation">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class PowerSource
    {
        public string Source { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<PowerSource> PowerSources = new List<PowerSource>
    {
        new PowerSource { Source = "Natural Gas", Share = 38 },
        new PowerSource { Source = "Nuclear", Share = 19 },
        new PowerSource { Source = "Coal", Share = 16 },
        new PowerSource { Source = "Wind", Share = 10 },
        new PowerSource { Source = "Hydro", Share = 6 },
        new PowerSource { Source = "Solar", Share = 11 },
    };
}

{% endhighlight %}
{% endtabs %}

![Blazor 3D circular chart with a styled title and subtitle](images/appearance/blazor-3d-circular-chart-title-subtitle-custom.webp)

## See also

* [Pie and Doughnut](./pie-and-donut)
* [Empty points](./working-with-data#empty-points)
* [Blazor 3D Chart appearance](../3d-charts/appearance)
