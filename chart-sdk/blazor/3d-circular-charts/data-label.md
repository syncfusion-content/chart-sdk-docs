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

## Data labels

Set the [Visible](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DDataLabelSettings_Visible) property of [CircularChart3DDataLabelSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelSettings.html) to `true` to display a data label for each slice. By default, the label shows the Y value of the point.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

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

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/rNhHiVWaFesaFVqs?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with data labels on the slices](images/data-label/blazor-3d-circular-chart-data-labels.webp)" %}

## Position

The [Position](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DDataLabelSettings_Position) property of [CircularChart3DDataLabelSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelSettings.html) places the data labels either `Inside` or `Outside` of the slices by using the [CircularChart3DLabelPosition](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLabelPosition.html) enum. The default value is `Inside`. Outside labels are connected to their slices with connector lines, which the [CircularChart3DConnector](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DConnector.html) component customizes. Use the following properties:

* [Color](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DConnector.html#Syncfusion_Blazor_Chart3D_CircularChart3DConnector_Color) - Sets the color of the line. When it is empty, the color of the point is used.
* [Width](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DConnector.html#Syncfusion_Blazor_Chart3D_CircularChart3DConnector_Width) - Sets the width of the line in pixels. The default value is `1`.
* [Length](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DConnector.html#Syncfusion_Blazor_Chart3D_CircularChart3DConnector_Length) - Sets the length of the line, for example `20px`. When it is not set, a length of 16 pixels is used.
* [DashArray](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DConnector.html#Syncfusion_Blazor_Chart3D_CircularChart3DConnector_DashArray) - Sets the SVG dash pattern of the line, for example `4,2`.

The following sample sets `Position` to `Outside` to place the labels around the chart.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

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

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/hDrRMrCkCZkWnSUC?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with connector lines from slices to outside labels](images/data-label/blazor-3d-circular-chart-connector-lines.webp)" %}

## Template

The [Template](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DDataLabelSettings_Template) property of [CircularChart3DDataLabelSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelSettings.html) replaces the default label with custom HTML content. The template receives the point information as `context`, and you can use the `X`, `Y`, and `Percentage` members of the point to build the content.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-45">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@RevenueData" XName="Region" YName="Revenue" Name="Revenue">
            <CircularChart3DDataLabelSettings Visible="true" Position="CircularChart3DLabelPosition.Outside">
                <Template>
                    <td align="center" style="background-color: #C1272D; font-size: 16px; color: #E7C554; font-weight: bold; padding: 5px"> @context.X :</td>
                    <td align="center" style="background-color: #C1272D; font-size: 16px; color: whitesmoke; font-weight: bold; padding: 5px"> @context.Percentage.ToString("F1")</td>
                </Template>
                <ChildContent>
                    <CircularChart3DConnector Width="2" Color="#C1272D" DashArray="4,2"></CircularChart3DConnector>
                </ChildContent>
            </CircularChart3DDataLabelSettings>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class RegionRevenue
    {
        public string Region { get; set; }
        public double Revenue { get; set; }
    }
    public List<RegionRevenue> RevenueData = new List<RegionRevenue>
    {
        new RegionRevenue { Region = "North America", Revenue = 3200 },
        new RegionRevenue { Region = "Europe", Revenue = 2400 },
        new RegionRevenue { Region = "Asia Pacific", Revenue = 2200 },
        new RegionRevenue { Region = "Latin America", Revenue = 700 },
        new RegionRevenue { Region = "Middle East", Revenue = 600 },
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/VZrRCBskVlGlnshf?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with templated data labels](images/data-label/blazor-3d-circular-chart-label-template.webp)" %}

## Text mapping

The [Name](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DDataLabelSettings_Name) property of [CircularChart3DDataLabelSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelSettings.html) maps a property from the data source that supplies the label text.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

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
        new RegionRevenue { Region = "North America", Revenue = 3200, Text = "NA" },
        new RegionRevenue { Region = "Europe", Revenue = 2400, Text = "EU" },
        new RegionRevenue { Region = "Asia Pacific", Revenue = 2200, Text = "APAC" },
        new RegionRevenue { Region = "Latin America", Revenue = 700, Text = "LATAM" },
        new RegionRevenue { Region = "Middle East", Revenue = 600, Text = "ME" },
        new RegionRevenue { Region = "Africa", Revenue = 400, Text = "AFR" },
        new RegionRevenue { Region = "Central Asia", Revenue = 300, Text = "CA" },
        new RegionRevenue { Region = "Oceania", Revenue = 200, Text = "OCE" },
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/VDhHiLikwMcUfbQH?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with data labels that show custom text from the data](images/data-label/blazor-3d-circular-chart-custom-text-mapping.webp)" %}

## Format

The [Format](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DDataLabelSettings_Format) property customizes the label content by using the following tokens:

| Token | Description |
|-------|-------------|
| `${point.x}` | X value of the point, which is the category name. |
| `${point.y}` | Y value of the point. |
| `${point.percentage}` | Percentage share of the point in the total of the visible slices. |
| `${point.text}` | Text mapped through the [Name](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DDataLabelSettings_Name) property. |

When `Format` is a standard numeric format string, such as `N1` (number), `P1` (percentage), or `C1` (currency), it is applied to the Y value of the point.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="50" Tilt="-30" RotationAngle="15">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@RevenueData" XName="Region" YName="Revenue" Name="Revenue">
            <CircularChart3DDataLabelSettings Visible="true" Position="CircularChart3DLabelPosition.Outside" Format="C1"></CircularChart3DDataLabelSettings>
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

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/BXLxihMaYRGjVayJ?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with formatted data labels](images/data-label/blazor-3d-circular-chart-label-format.webp)" %}

## Smart labels

When the slices are small or close to each other, the outside labels can overlap. Set the [EnableSmartLabels](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_EnableSmartLabels) property of [SfCircularChart3D](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html) to `true` to arrange the labels without overlapping with each other, with the slices, or with the legend.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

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

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/VtVxsLMaCSdLWeyI?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with data labels arranged to avoid overlap](images/data-label/blazor-3d-circular-chart-smart-labels.webp)" %}

## Customization

The [Fill](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DDataLabelSettings_Fill) property of [CircularChart3DDataLabelSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelSettings.html) sets the background color of the label. The [CircularChart3DDataLabelBorder](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelBorder.html) component adds a border to the label through its [Color](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelBorder.html#Syncfusion_Blazor_Chart3D_CircularChart3DDataLabelBorder_Color) and [Width](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelBorder.html#Syncfusion_Blazor_Chart3D_CircularChart3DDataLabelBorder_Width) properties.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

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

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/hjVHWBCkAAOEdEwm?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with data labels that have a background and border](images/data-label/blazor-3d-circular-chart-background-and-border.webp)" %}

## See also

* [Legend](./legend)
* [Tooltip](./tooltip)
* [Blazor 3D Chart data labels](../3d-charts/data-labels)
