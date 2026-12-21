---
layout: post
title: Blazor 3D Circular Chart Events | Syncfusion®
description: Handle the loading, rendering, click, selection, export, and print events of the Blazor 3D Circular Chart with examples and argument details.
platform: chart-sdk
control: 3D Circular Chart
documentation: ug
keywords: Blazor 3D Circular Chart, SfCircularChart3D, events, Loaded, SizeChanged, PointRendering, DataLabelRendering, TooltipRendering, LegendItemRendering, PointClick, LegendClick, SelectionChanged, ExportCompleted, Syncfusion Blazor Charts
appliesto: UI Component Suite, Chart SDK
---

# Blazor 3D Circular Chart Events

This section lists the events of the Blazor 3D Circular Chart and shows how to handle them. The events are available as parameters of the [SfCircularChart3D](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html) component, and each handler receives an argument object that describes the action.

Event Name | Argument Type
-----|-----
[Loaded](#loaded) | [CircularChart3DLoadedEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLoadedEventArgs.html)
[SizeChanged](#sizechanged) | [CircularChart3DResizedEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DResizedEventArgs.html)
[SeriesRendering](#seriesrendering) | [CircularChart3DSeriesRenderEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSeriesRenderEventArgs.html)
[PointRendering](#pointrendering) | [CircularChart3DPointRenderEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DPointRenderEventArgs.html)
[DataLabelRendering](#datalabelrendering) | [CircularChart3DDataLabelRenderEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelRenderEventArgs.html)
[TooltipRendering](#tooltiprendering) | [CircularChart3DTooltipRenderEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DTooltipRenderEventArgs.html)
[LegendItemRendering](#legenditemrendering) | [CircularChart3DLegendRenderEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendRenderEventArgs.html)
[PointClick](#pointclick) | [CircularChart3DPointClickEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DPointClickEventArgs.html)
[LegendClick](#legendclick) | [CircularChart3DLegendClickEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendClickEventArgs.html)
[SelectionChanged](#selectionchanged) | [CircularChart3DSelectionChangedEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSelectionChangedEventArgs.html)
[MouseClick](#mouse-events) | [CircularChart3DMouseEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DMouseEventArgs.html)
[MouseDown](#mouse-events) | [CircularChart3DMouseEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DMouseEventArgs.html)
[MouseUp](#mouse-events) | [CircularChart3DMouseEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DMouseEventArgs.html)
[MouseMove](#mouse-events) | [CircularChart3DMouseEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DMouseEventArgs.html)
[ExportCompleted](#exportcompleted) | [CircularChart3DExportedEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DExportedEventArgs.html)
[PrintCompleted](#printcompleted) | No arguments

## Lifecycle and layout events

### Loaded

The [Loaded](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_Loaded) event is raised after the chart completes its initial rendering. The [CircularChart3DLoadedEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLoadedEventArgs.html) provides the [Name](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DCancelEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DCancelEventArgs_Name) property, which holds the name of the event.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<p>@Status</p>
<SfCircularChart3D Depth="50" Tilt="-30" RotationAngle="20" Loaded="@OnLoaded">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@OsShareData" XName="System" YName="Share" Name="Share">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    private string Status = "Rendering";
    public void OnLoaded(CircularChart3DLoadedEventArgs args)
    {
        Status = "Loaded: " + args.Name;
        StateHasChanged();
    }
    public class OsShare
    {
        public string System { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<OsShare> OsShareData = new List<OsShare>
    {
        new OsShare { System = "Android", Share = 43 },
        new OsShare { System = "iOS", Share = 28 },
        new OsShare { System = "Windows", Share = 9 },
        new OsShare { System = "Linux", Share = 4 },
        new OsShare { System = "HarmonyOS", Share = 6 },
        new OsShare { System = "Others", Share = 10 },
    };
}

{% endhighlight %}
{% endtabs %}

### SizeChanged

The [SizeChanged](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_SizeChanged) event is raised when the size of the chart element changes, for example when the browser window is resized.

The [CircularChart3DResizedEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DResizedEventArgs.html) provides the following properties:

* `Chart` : The [SfCircularChart3D](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html) instance.
* [PreviousSize](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DResizedEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DResizedEventArgs_PreviousSize): The size of the chart before the change.
* [CurrentSize](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DResizedEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DResizedEventArgs_CurrentSize): The size of the chart after the change.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<p>@SizeText</p>
<SfCircularChart3D Depth="50" Tilt="-35" RotationAngle="40" SizeChanged="@OnSizeChanged">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@OsShareData" XName="System" YName="Share" Name="Share">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    private string SizeText = string.Empty;
    public void OnSizeChanged(CircularChart3DResizedEventArgs args)
    {
        SizeText = $"From {args.PreviousSize.Width} x {args.PreviousSize.Height} to {args.CurrentSize.Width} x {args.CurrentSize.Height}";
        StateHasChanged();
    }
    public class OsShare
    {
        public string System { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<OsShare> OsShareData = new List<OsShare>
    {
        new OsShare { System = "Android", Share = 43 },
        new OsShare { System = "iOS", Share = 28 },
        new OsShare { System = "Windows", Share = 9 },
        new OsShare { System = "Linux", Share = 4 },
        new OsShare { System = "HarmonyOS", Share = 6 },
        new OsShare { System = "Others", Share = 10 },
    };
}

{% endhighlight %}
{% endtabs %}

## Rendering customization events

The rendering events are raised before an element is drawn. Their argument types derive from the [CircularChart3DCancelEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DCancelEventArgs.html) class, so each one provides a [Cancel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DCancelEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DCancelEventArgs_Cancel) property. Set `Cancel` to `true` to skip the default rendering of that element, or change the style properties of the argument to override how it is drawn.

The [CircularChart3DCancelEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DCancelEventArgs.html) class derives from `EventArgs` and is also the base class of [CircularChart3DLegendClickEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendClickEventArgs.html) and [CircularChart3DMouseEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DMouseEventArgs.html). It provides the following properties:

* [Name](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DCancelEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DCancelEventArgs_Name): The name of the event, for example `PointRendering` or `LegendClick`. For `SeriesRendering`, it is the name of the series.
* [Cancel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DCancelEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DCancelEventArgs_Cancel): Set to `true` to cancel the default action of the event. The default value is `false`. Whether `Cancel` has an effect depends on the event.

### SeriesRendering

The [SeriesRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_SeriesRendering) event is raised before a series is rendered. Use it to inspect the data, or to cancel the rendering of the series.

The [CircularChart3DSeriesRenderEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSeriesRenderEventArgs.html) provides the following properties:

* [Series](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSeriesRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DSeriesRenderEventArgs_Series): The series that is being rendered.
* [Data](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSeriesRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DSeriesRenderEventArgs_Data): The data of the series. This property is read-only.
* [Cancel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DCancelEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DCancelEventArgs_Cancel): Set to `true` to render the series without any points.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-30" RotationAngle="10" SeriesRendering="@OnSeriesRendering">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@OsShareData" XName="System" YName="Share" Name="Share">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public void OnSeriesRendering(CircularChart3DSeriesRenderEventArgs args)
    {
        // args.Data is read-only. Set args.Cancel to true to render the series without points.
        args.Cancel = false;
    }
    public class OsShare
    {
        public string System { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<OsShare> OsShareData = new List<OsShare>
    {
        new OsShare { System = "Android", Share = 43 },
        new OsShare { System = "iOS", Share = 28 },
        new OsShare { System = "Windows", Share = 9 },
        new OsShare { System = "Linux", Share = 4 },
        new OsShare { System = "HarmonyOS", Share = 6 },
        new OsShare { System = "Others", Share = 10 },
    };
}

{% endhighlight %}
{% endtabs %}

### PointRendering

The [PointRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_PointRendering) event is raised before each slice is rendered. Use it to apply conditional styling to individual points.

The [CircularChart3DPointRenderEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DPointRenderEventArgs.html) provides the following properties:

* [Point](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DPointRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DPointRenderEventArgs_Point): The point that is being rendered.
* [Series](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DPointRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DPointRenderEventArgs_Series): The series the point belongs to.
* [SeriesIndex](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DPointRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DPointRenderEventArgs_SeriesIndex): The index of the series.
* [Fill](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DPointRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DPointRenderEventArgs_Fill): The fill color of the slice, which can be changed.
* [BorderColor](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DPointRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DPointRenderEventArgs_BorderColor): The border color of the slice, which can be changed.
* [BorderWidth](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DPointRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DPointRenderEventArgs_BorderWidth): The border width of the slice, which can be changed.
* [Cancel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DCancelEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DCancelEventArgs_Cancel): Set to `true` to cancel the rendering of the slice.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-40" RotationAngle="30" PointRendering="@OnPointRendering">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@OsShareData" XName="System" YName="Share" Name="Share">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public void OnPointRendering(CircularChart3DPointRenderEventArgs args)
    {
        if (args.Point.Y < 15)
        {
            args.Fill = "#ff6b6b";
            args.BorderColor = "#ffffff";
            args.BorderWidth = 2;
        }
    }
    public class OsShare
    {
        public string System { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<OsShare> OsShareData = new List<OsShare>
    {
        new OsShare { System = "Android", Share = 43 },
        new OsShare { System = "iOS", Share = 28 },
        new OsShare { System = "Windows", Share = 9 },
        new OsShare { System = "Linux", Share = 4 },
        new OsShare { System = "HarmonyOS", Share = 6 },
        new OsShare { System = "Others", Share = 10 },
    };
}

{% endhighlight %}
{% endtabs %}

### DataLabelRendering

The [DataLabelRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_DataLabelRendering) event is raised before each data label is rendered. Use it to change the label text and its style, or to cancel the label.

The [CircularChart3DDataLabelRenderEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelRenderEventArgs.html) provides the following properties:

* [Point](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DDataLabelRenderEventArgs_Point): The point of the data label.
* [Series](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DDataLabelRenderEventArgs_Series): The series the point belongs to.
* [SeriesIndex](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DDataLabelRenderEventArgs_SeriesIndex): The index of the series.
* [Text](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DDataLabelRenderEventArgs_Text): The text of the label, which can be changed.
* [Color](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DDataLabelRenderEventArgs_Color): The text color, which can be changed.
* [BorderColor](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DDataLabelRenderEventArgs_BorderColor) and [BorderWidth](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DDataLabelRenderEventArgs_BorderWidth): The border of the label, which can be changed.
* [FontSize](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DDataLabelRenderEventArgs_FontSize), [FontFamily](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DDataLabelRenderEventArgs_FontFamily), [FontWeight](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DDataLabelRenderEventArgs_FontWeight), and [FontStyle](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DDataLabelRenderEventArgs_FontStyle): The font of the label, which can be changed.
* [Cancel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DCancelEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DCancelEventArgs_Cancel): Set to `true` to cancel the rendering of the label.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="45" Tilt="-30" RotationAngle="50" DataLabelRendering="@OnDataLabelRendering">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@OsShareData" XName="System" YName="Share" Name="Share">
            <CircularChart3DDataLabelSettings Visible="true"></CircularChart3DDataLabelSettings>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public void OnDataLabelRendering(CircularChart3DDataLabelRenderEventArgs args)
    {
        args.Text = args.Point.X + " - " + args.Point.Y + "%";
        args.Color = "#ffffff";
    }
    public class OsShare
    {
        public string System { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<OsShare> OsShareData = new List<OsShare>
    {
        new OsShare { System = "Android", Share = 43 },
        new OsShare { System = "iOS", Share = 28 },
        new OsShare { System = "Windows", Share = 9 },
        new OsShare { System = "Linux", Share = 4 },
        new OsShare { System = "HarmonyOS", Share = 6 },
        new OsShare { System = "Others", Share = 10 },
    };
}

{% endhighlight %}
{% endtabs %}

### TooltipRendering

The [TooltipRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_TooltipRendering) event is raised before the tooltip is displayed. Use it to change the header and text of the tooltip or its text style.

The [CircularChart3DTooltipRenderEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DTooltipRenderEventArgs.html) provides the following properties:

* [Point](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DTooltipRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DTooltipRenderEventArgs_Point): The point for which the tooltip is shown.
* [Series](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DTooltipRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DTooltipRenderEventArgs_Series): The series the point belongs to.
* [SeriesIndex](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DTooltipRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DTooltipRenderEventArgs_SeriesIndex): The index of the series.
* [HeaderText](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DTooltipRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DTooltipRenderEventArgs_HeaderText): The header of the tooltip, which can be changed.
* [Text](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DTooltipRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DTooltipRenderEventArgs_Text): The text of the tooltip, which can be changed.
* [Data](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DTooltipRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DTooltipRenderEventArgs_Data): The data object of the point.
* [TextStyle](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DTooltipRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DTooltipRenderEventArgs_TextStyle): The text style of the tooltip.
* [Cancel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DCancelEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DCancelEventArgs_Cancel): Set to `true` to prevent the tooltip from being shown.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="70" Tilt="-35" RotationAngle="15" TooltipRendering="@OnTooltipRendering">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@OsShareData" XName="System" YName="Share" Name="Share">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DTooltipSettings Enable="true"></CircularChart3DTooltipSettings>
</SfCircularChart3D>
@code {
    public void OnTooltipRendering(CircularChart3DTooltipRenderEventArgs args)
    {
        args.HeaderText = "OS share";
        args.Text = args.Point.X + ": " + args.Point.Y + "%";
    }
    public class OsShare
    {
        public string System { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<OsShare> OsShareData = new List<OsShare>
    {
        new OsShare { System = "Android", Share = 43 },
        new OsShare { System = "iOS", Share = 28 },
        new OsShare { System = "Windows", Share = 9 },
        new OsShare { System = "Linux", Share = 4 },
        new OsShare { System = "HarmonyOS", Share = 6 },
        new OsShare { System = "Others", Share = 10 },
    };
}

{% endhighlight %}
{% endtabs %}

### LegendItemRendering

The [LegendItemRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_LegendItemRendering) event is raised before each legend item is rendered. Use it to change the text, color, or shape of a legend item, or to cancel it.

The [CircularChart3DLegendRenderEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendRenderEventArgs.html) provides the following properties:

* [Series](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendRenderEventArgs_Series): The series of the legend item.
* [PointIndex](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendRenderEventArgs_PointIndex): The index of the point that the legend item represents.
* [Text](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendRenderEventArgs_Text): The text of the legend item, which can be changed.
* [Fill](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendRenderEventArgs_Fill): The color of the legend shape, which can be changed.
* [Shape](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendRenderEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendRenderEventArgs_Shape): The shape of the legend item, which can be changed.
* [Cancel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DCancelEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DCancelEventArgs_Cancel): Set to `true` to cancel the rendering of the legend item.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="55" Tilt="-40" RotationAngle="25" LegendItemRendering="@OnLegendItemRendering">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@OsShareData" XName="System" YName="Share" Name="Share">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DLegendSettings Visible="true"></CircularChart3DLegendSettings>
</SfCircularChart3D>
@code {
    public void OnLegendItemRendering(CircularChart3DLegendRenderEventArgs args)
    {
        if (args.PointIndex == 3)
        {
            args.Cancel = true;
        }
        else
        {
            args.Shape = LegendShape.Diamond;
        }
    }
    public class OsShare
    {
        public string System { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<OsShare> OsShareData = new List<OsShare>
    {
        new OsShare { System = "Android", Share = 43 },
        new OsShare { System = "iOS", Share = 28 },
        new OsShare { System = "Windows", Share = 9 },
        new OsShare { System = "Linux", Share = 4 },
        new OsShare { System = "HarmonyOS", Share = 6 },
        new OsShare { System = "Others", Share = 10 },
    };
}

{% endhighlight %}
{% endtabs %}

## Interaction and export events

### PointClick

The [PointClick](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_PointClick) event is raised when a slice is clicked.

The [CircularChart3DPointClickEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DPointClickEventArgs.html) provides the following properties:

* [Point](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DPointClickEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DPointClickEventArgs_Point): The clicked point.
* [Series](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DPointClickEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DPointClickEventArgs_Series): The series the point belongs to.
* `Chart`: The [SfCircularChart3D](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html) instance.
* [SeriesIndex](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DPointClickEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DPointClickEventArgs_SeriesIndex) and [PointIndex](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DPointClickEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DPointClickEventArgs_PointIndex): The indexes of the series and the point.
* [X](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DPointClickEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DPointClickEventArgs_X) and [Y](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DPointClickEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DPointClickEventArgs_Y): The coordinates of the pointer relative to the chart.
* [PageX](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DPointClickEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DPointClickEventArgs_PageX) and [PageY](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DPointClickEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DPointClickEventArgs_PageY): The coordinates of the pointer relative to the page.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="50" Tilt="-30" RotationAngle="35" PointClick="@OnPointClick">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@OsShareData" XName="System" YName="Share" Name="Share">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public void OnPointClick(CircularChart3DPointClickEventArgs args)
    {
        // args.PointIndex identifies the clicked slice.
    }
    public class OsShare
    {
        public string System { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<OsShare> OsShareData = new List<OsShare>
    {
        new OsShare { System = "Android", Share = 43 },
        new OsShare { System = "iOS", Share = 28 },
        new OsShare { System = "Windows", Share = 9 },
        new OsShare { System = "Linux", Share = 4 },
        new OsShare { System = "HarmonyOS", Share = 6 },
        new OsShare { System = "Others", Share = 10 },
    };
}

{% endhighlight %}
{% endtabs %}

### LegendClick

The [LegendClick](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_LegendClick) event is raised when a legend item is clicked.

The [CircularChart3DLegendClickEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendClickEventArgs.html) provides the following properties:

* `Chart`: The [SfCircularChart3D](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html) instance.
* [Series](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendClickEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendClickEventArgs_Series): The series of the legend item.
* [Point](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendClickEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendClickEventArgs_Point): The point that the legend item represents.
* [PointIndex](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendClickEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendClickEventArgs_PointIndex): The index of the point.
* [Text](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendClickEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendClickEventArgs_Text): The text of the legend item.
* [IsPointVisible](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendClickEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendClickEventArgs_IsPointVisible): Indicates whether the point is visible.
* [LegendShape](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendClickEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendClickEventArgs_LegendShape): The shape of the legend item.
* [Cancel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DCancelEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DCancelEventArgs_Cancel): Set to `true` to cancel the default toggle of the slice.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="65" Tilt="-35" RotationAngle="0" LegendClick="@OnLegendClick">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@OsShareData" XName="System" YName="Share" Name="Share">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DLegendSettings Visible="true"></CircularChart3DLegendSettings>
</SfCircularChart3D>
@code {
    public void OnLegendClick(CircularChart3DLegendClickEventArgs args)
    {
        // Set args.Cancel to true to keep the slice visible.
    }
    public class OsShare
    {
        public string System { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<OsShare> OsShareData = new List<OsShare>
    {
        new OsShare { System = "Android", Share = 43 },
        new OsShare { System = "iOS", Share = 28 },
        new OsShare { System = "Windows", Share = 9 },
        new OsShare { System = "Linux", Share = 4 },
        new OsShare { System = "HarmonyOS", Share = 6 },
        new OsShare { System = "Others", Share = 10 },
    };
}

{% endhighlight %}
{% endtabs %}

### SelectionChanged

The [SelectionChanged](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_SelectionChanged) event is raised after the selection of slices changes.

The [CircularChart3DSelectionChangedEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSelectionChangedEventArgs.html) provides the following properties:

* [SelectedDataIndexes](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSelectionChangedEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DSelectionChangedEventArgs_SelectedDataIndexes): The series and point indexes of the selected slices. Each item is a [CircularChart3DSelectedDataIndex](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSelectedDataIndex.html) with the [Series](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSelectedDataIndex.html#Syncfusion_Blazor_Chart3D_CircularChart3DSelectedDataIndex_Series) and [Point](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSelectedDataIndex.html#Syncfusion_Blazor_Chart3D_CircularChart3DSelectedDataIndex_Point) properties, which are the zero-based indexes of the series and the point.
* [SelectedDataValues](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSelectionChangedEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DSelectionChangedEventArgs_SelectedDataValues): The values of the selected slices. Each item is a [CircularChart3DSelectedDataValue](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSelectedDataValue.html), which provides the following properties:
    * [X](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSelectedDataValue.html#Syncfusion_Blazor_Chart3D_CircularChart3DSelectedDataValue_X): The x value (category) of the selected point.
    * [Y](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSelectedDataValue.html#Syncfusion_Blazor_Chart3D_CircularChart3DSelectedDataValue_Y): The y value of the selected point.
    * [SeriesIndex](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSelectedDataValue.html#Syncfusion_Blazor_Chart3D_CircularChart3DSelectedDataValue_SeriesIndex): The zero-based index of the series.
    * [PointIndex](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSelectedDataValue.html#Syncfusion_Blazor_Chart3D_CircularChart3DSelectedDataValue_PointIndex): The zero-based index of the point.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-30" RotationAngle="45" SelectionChanged="@OnSelectionChanged" EnableSelection="true">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@OsShareData" XName="System" YName="Share" Name="Share">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public void OnSelectionChanged(CircularChart3DSelectionChangedEventArgs args)
    {
        // args.SelectedDataIndexes lists the selected slices.
    }
    public class OsShare
    {
        public string System { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<OsShare> OsShareData = new List<OsShare>
    {
        new OsShare { System = "Android", Share = 43 },
        new OsShare { System = "iOS", Share = 28 },
        new OsShare { System = "Windows", Share = 9 },
        new OsShare { System = "Linux", Share = 4 },
        new OsShare { System = "HarmonyOS", Share = 6 },
        new OsShare { System = "Others", Share = 10 },
    };
}

{% endhighlight %}
{% endtabs %}

### Mouse events

The [MouseClick](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_MouseClick), [MouseDown](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_MouseDown), [MouseUp](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_MouseUp), and [MouseMove](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_MouseMove) events are raised when the pointer interacts with the chart surface. They share the [CircularChart3DMouseEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DMouseEventArgs.html) argument type, which provides the following properties:

* [Target](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DMouseEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DMouseEventArgs_Target): The id of the element under the pointer.
* [X](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DMouseEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DMouseEventArgs_X) and [Y](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DMouseEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DMouseEventArgs_Y): The coordinates of the pointer relative to the chart.
* [Cancel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DCancelEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DCancelEventArgs_Cancel): Has no effect, because the event is raised after the pointer action.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="50" Tilt="-40" RotationAngle="20" MouseClick="@OnMouseClick" MouseMove="@OnMouseMove">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@OsShareData" XName="System" YName="Share" Name="Share">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public void OnMouseClick(CircularChart3DMouseEventArgs args)
    {
        // args.Target, args.X, and args.Y describe the click.
    }
    public void OnMouseMove(CircularChart3DMouseEventArgs args)
    {
        // Runs while the pointer moves over the chart.
    }
    public class OsShare
    {
        public string System { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<OsShare> OsShareData = new List<OsShare>
    {
        new OsShare { System = "Android", Share = 43 },
        new OsShare { System = "iOS", Share = 28 },
        new OsShare { System = "Windows", Share = 9 },
        new OsShare { System = "Linux", Share = 4 },
        new OsShare { System = "HarmonyOS", Share = 6 },
        new OsShare { System = "Others", Share = 10 },
    };
}

{% endhighlight %}
{% endtabs %}

### ExportCompleted

The [ExportCompleted](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_ExportCompleted) event is raised after the chart is exported by the [ExportAsync](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_ExportAsync_Syncfusion_Blazor_Chart3D_ExportType_System_String_System_Nullable_Syncfusion_PdfExport_PdfPageOrientation__System_Boolean_System_Boolean_) method. The [CircularChart3DExportedEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DExportedEventArgs.html) provides the [Type](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DExportedEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DExportedEventArgs_Type), [FileName](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DExportedEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DExportedEventArgs_FileName), [DataUrl](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DExportedEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DExportedEventArgs_DataUrl), and [Base64](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DExportedEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DExportedEventArgs_Base64) properties.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
@using Syncfusion.Blazor.Buttons
<SfCircularChart3D @ref="Chart" Depth="70" Tilt="-30" RotationAngle="30" ExportCompleted="@OnExportCompleted">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@OsShareData" XName="System" YName="Share" Name="Share">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
<SfButton Content="Export" IsPrimary="true" CssClass="e-flat" @onclick="ExportChart"></SfButton>
@code {
    private SfCircularChart3D Chart = null!;
    private async Task ExportChart()
    {
        await Chart.ExportAsync(ExportType.PNG, "ShareChart");
    }
    public void OnExportCompleted(CircularChart3DExportedEventArgs args)
    {
        // args.FileName and args.Type describe the exported file.
    }
    public class OsShare
    {
        public string System { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<OsShare> OsShareData = new List<OsShare>
    {
        new OsShare { System = "Android", Share = 43 },
        new OsShare { System = "iOS", Share = 28 },
        new OsShare { System = "Windows", Share = 9 },
        new OsShare { System = "Linux", Share = 4 },
        new OsShare { System = "HarmonyOS", Share = 6 },
        new OsShare { System = "Others", Share = 10 },
    };
}

{% endhighlight %}
{% endtabs %}

### PrintCompleted

The [PrintCompleted](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_PrintCompleted) event is raised after the chart is printed by the [PrintAsync](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_PrintAsync_Microsoft_AspNetCore_Components_ElementReference_) method. It has no arguments.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
@using Syncfusion.Blazor.Buttons
<SfCircularChart3D @ref="Chart" Depth="55" Tilt="-35" RotationAngle="10" PrintCompleted="@OnPrintCompleted">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@OsShareData" XName="System" YName="Share" Name="Share">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
<SfButton Content="Print" IsPrimary="true" CssClass="e-flat" @onclick="PrintChart"></SfButton>
@code {
    private SfCircularChart3D Chart = null!;
    private async Task PrintChart()
    {
        await Chart.PrintAsync();
    }
    public void OnPrintCompleted()
    {
        // Runs after printing completes.
    }
    public class OsShare
    {
        public string System { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<OsShare> OsShareData = new List<OsShare>
    {
        new OsShare { System = "Android", Share = 43 },
        new OsShare { System = "iOS", Share = 28 },
        new OsShare { System = "Windows", Share = 9 },
        new OsShare { System = "Linux", Share = 4 },
        new OsShare { System = "HarmonyOS", Share = 6 },
        new OsShare { System = "Others", Share = 10 },
    };
}

{% endhighlight %}
{% endtabs %}

## See also

* [Selection and highlighting](./selection-and-highlighting)
* [Print and export](./print-and-export)
* [Data label](./data-label)
* [Legend](./legend)
* [Tooltip](./tooltip)
