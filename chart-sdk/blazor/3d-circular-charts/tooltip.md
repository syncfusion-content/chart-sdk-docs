---
layout: post
title: Blazor 3D Circular Chart Tooltip | Syncfusion®
description: Enable and customize tooltips in the Blazor 3D Circular Chart, including format, header, text mapping, animation, styling, and templates.
platform: chart-sdk
control: 3D Circular Chart
documentation: ug
keywords: Blazor 3D Circular Chart, SfCircularChart3D, tooltip, tooltip format, tooltip header, tooltip template, tooltip mapping, Syncfusion Blazor Charts
appliesto: UI Component Suite, Chart SDK
---

# Blazor 3D Circular Chart Tooltip

The tooltip of the Blazor 3D Circular Chart displays information about a slice when you hover over it. You can enable it, format its content and header, map custom text from the data source, customize its appearance and animation, or replace the content with a custom template.

## Default tooltip

By default, the tooltip is hidden. Set the [Enable](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DTooltipSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DTooltipSettings_Enable) property of [CircularChart3DTooltipSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DTooltipSettings.html) to `true` to display the tooltip when you hover over a slice.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-35" RotationAngle="20">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@TrafficData" XName="Source" YName="Visits" Name="Traffic">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DTooltipSettings Enable="true"></CircularChart3DTooltipSettings>
</SfCircularChart3D>
@code {
    public class TrafficSource
    {
        public string Source { get; set; } = string.Empty;
        public double Visits { get; set; }
    }
    private List<TrafficSource> TrafficData = new List<TrafficSource>
    {
        new TrafficSource { Source = "Organic Search", Visits = 45 },
        new TrafficSource { Source = "Direct", Visits = 25 },
        new TrafficSource { Source = "Social Media", Visits = 15 },
        new TrafficSource { Source = "Referral", Visits = 10 },
        new TrafficSource { Source = "Email", Visits = 5 },
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/LDhdWLCEdArQOhAC?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with a tooltip on a hovered slice](images/tooltip/blazor-3d-circular-chart-enabling-tooltips.webp)" %}

## Format the tooltip

The [Format](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DTooltipSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DTooltipSettings_Format) property customizes the tooltip content by using the following tokens:

| Token | Description |
|-------|-------------|
| `${point.x}` | X value of the point, which is the category name. |
| `${point.y}` | Y value of the point. |
| `${point.percentage}` | Percentage share of the point in the total of the visible slices. |
| `${point.tooltip}` | Text mapped through the [TooltipMappingName](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSeries.html#Syncfusion_Blazor_Chart3D_CircularChart3DSeries_TooltipMappingName) property of the series. |
| `${series.name}` | Name of the series. |

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-40" RotationAngle="35">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@TrafficData" XName="Source" YName="Visits" Name="Traffic">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DTooltipSettings Enable="true" Format="${series.name} - ${point.x}<br/>Visits: <b>${point.y}</b> (${point.percentage}%)"></CircularChart3DTooltipSettings>
</SfCircularChart3D>
@code {
    public class TrafficSource
    {
        public string Source { get; set; } = string.Empty;
        public double Visits { get; set; }
    }
    private List<TrafficSource> TrafficData = new List<TrafficSource>
    {
        new TrafficSource { Source = "Organic Search", Visits = 45 },
        new TrafficSource { Source = "Direct", Visits = 25 },
        new TrafficSource { Source = "Social Media", Visits = 15 },
        new TrafficSource { Source = "Referral", Visits = 10 },
        new TrafficSource { Source = "Email", Visits = 5 },
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/BNrxshiunNpVURUi?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with a formatted tooltip](images/tooltip/blazor-3d-circular-chart-format.webp)" %}

## Customize the appearance of tooltip

Use the [Fill](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DTooltipSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DTooltipSettings_Fill) and [Opacity](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DTooltipSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DTooltipSettings_Opacity) properties of [CircularChart3DTooltipSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DTooltipSettings.html) to set the background color and transparency of the tooltip. Use the [CircularChart3DTooltipBorder](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DTooltipBorder.html) child component to add a border and the [CircularChart3DTooltipTextStyle](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DTooltipTextStyle.html) child component to style the text. Set [EnableMarker](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DTooltipSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DTooltipSettings_EnableMarker) to show or hide the marker in the tooltip, and set [EnableTextWrap](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DTooltipSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DTooltipSettings_EnableTextWrap) to wrap long text.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-30" RotationAngle="40">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@TrafficData" XName="Source" YName="Visits" Name="Traffic">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DTooltipSettings Enable="true" Fill="#498fff" Opacity="0.85" EnableMarker="false" EnableTextWrap="true">
        <CircularChart3DTooltipTextStyle Size="14px" Color="#ffffff" FontWeight="600"></CircularChart3DTooltipTextStyle>
        <CircularChart3DTooltipBorder Color="#1f4fb3" Width="2"></CircularChart3DTooltipBorder>
    </CircularChart3DTooltipSettings>
</SfCircularChart3D>
@code {
    public class TrafficSource
    {
        public string Source { get; set; } = string.Empty;
        public double Visits { get; set; }
    }
    private List<TrafficSource> TrafficData = new List<TrafficSource>
    {
        new TrafficSource { Source = "Organic Search", Visits = 45 },
        new TrafficSource { Source = "Direct", Visits = 25 },
        new TrafficSource { Source = "Social Media", Visits = 15 },
        new TrafficSource { Source = "Referral", Visits = 10 },
        new TrafficSource { Source = "Email", Visits = 5 },
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/LZhRCVsaJUxXvmpt?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with a customized tooltip appearance](images/tooltip/blazor-3d-circular-chart-appearance.webp)" %}

## Fixed tooltip

Add the [CircularChart3DLocation](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLocation.html) component inside [CircularChart3DTooltipSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DTooltipSettings.html) to show the tooltip at a fixed position. The tooltip is then placed at the [X](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLocation.html#Syncfusion_Blazor_Chart3D_CircularChart3DLocation_X) and [Y](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLocation.html#Syncfusion_Blazor_Chart3D_CircularChart3DLocation_Y) coordinates, which are specified in pixels. The default value of both properties is `0`.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-35" RotationAngle="0">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@TrafficData" XName="Source" YName="Visits" Name="Traffic">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DTooltipSettings Enable="true">
        <CircularChart3DLocation X="280" Y="200"></CircularChart3DLocation>
    </CircularChart3DTooltipSettings>
</SfCircularChart3D>
@code {
    public class TrafficSource
    {
        public string Source { get; set; } = string.Empty;
        public double Visits { get; set; }
    }
    private List<TrafficSource> TrafficData = new List<TrafficSource>
    {
        new TrafficSource { Source = "Organic Search", Visits = 45 },
        new TrafficSource { Source = "Direct", Visits = 25 },
        new TrafficSource { Source = "Social Media", Visits = 15 },
        new TrafficSource { Source = "Referral", Visits = 10 },
        new TrafficSource { Source = "Email", Visits = 5 },
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/LtBdsVWkyVUvoNPf?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with a tooltip at a fixed location](images/tooltip/blazor-3d-circular-chart-tooltip-location.webp)" %}

## Tooltip template

The [Template](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DTooltipSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DTooltipSettings_Template) property of [CircularChart3DTooltipSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DTooltipSettings.html) replaces the default tooltip with custom HTML content. The template receives the point information as `context`, and you can use the `X`, `Y`, and `Percentage` members of the point to build the content.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="45" Tilt="-45">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@TrafficData" XName="Source" YName="Visits" Name="Traffic">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DTooltipSettings Enable="true">
        <Template>
            <div>
                <table style="width:100%;  border: 2px solid black; padding: 3px;">
                    <tr><td bgcolor="#00FFFF">@context.X:</td><td bgcolor="#00FFFF">@context.Percentage</td></tr>
                </table>
            </div>
        </Template>
    </CircularChart3DTooltipSettings>
</SfCircularChart3D>
@code {
    public class TrafficSource
    {
        public string Source { get; set; } = string.Empty;
        public double Visits { get; set; }
    }
    private List<TrafficSource> TrafficData = new List<TrafficSource>
    {
        new TrafficSource { Source = "Organic Search", Visits = 45 },
        new TrafficSource { Source = "Direct", Visits = 25 },
        new TrafficSource { Source = "Social Media", Visits = 15 },
        new TrafficSource { Source = "Referral", Visits = 10 },
        new TrafficSource { Source = "Email", Visits = 5 },
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/VthHihWOCGdjRITm?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with a templated tooltip](images/tooltip/blazor-3d-circular-chart-tooltip-template.webp)" %}

## See also

* [Appearance](./appearance)
* [Pie and doughnut](./pie-and-donut)
* [Empty points](./working-with-data#empty-points)
* [Data label](./data-label)
* [Legend](./legend)
* [Blazor 3D Chart tooltip](../3d-charts/tool-tip)
