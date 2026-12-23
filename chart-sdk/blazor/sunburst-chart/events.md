---
layout: post
title: Blazor Sunburst Chart Events | Syncfusion®
description: Learn how to subscribe to and customize event callbacks on the Blazor Sunburst Chart, including drill and rendering hooks.
platform: chart-sdk
control: Sunburst Chart
documentation: ug
keywords: Blazor Sunburst Chart events, Sunburst Chart events, chart events, drill down, drill up, DrillDownStarting, DrillUpStarting, PointClick, LegendClick, Hierarchical Data Visualization, Interactive Sunburst Chart, Multi-level Pie Chart
appliesto: UI Component Suite, Chart SDK
---

# Blazor Sunburst Chart Events

Events let you observe and customize the [Blazor Sunburst Chart](https://www.syncfusion.com/blazor-components/blazor-sunburst-chart) at well-defined points during interaction and rendering from clicks and legend toggling to data-label and segment painting. They are also useful for navigating between hierarchy levels with drill-down and drill-up. Use them when you want to intercept a default behavior, perform custom validation, or surface chart interactions in your own UI. These events are particularly valuable for interactive Sunburst Chart implementations where users explore hierarchical data visualization by drilling through multi-level pie chart segments.

The events of the Blazor Sunburst Chart are configured directly on the [SfSunburstChart](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html)  component by assigning the relevant callback parameters.

N> **Default behavior:** No event callbacks are subscribed by default. The chart renders and behaves normally until at least one handler is attached to the relevant callback parameter. Cancelable events (`Cancel = true`) prevent the default action; the rest are observational.

N> **Synchronous callbacks:** [LegendItemRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_LegendItemRendering), [TooltipRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_TooltipRendering), [DataLabelRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_DataLabelRendering), [SegmentRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_SegmentRendering), [Exporting](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Exporting), [ExportCompleted](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_ExportCompleted), and [PrintCompleted](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_PrintCompleted) are exposed as `Action<>` delegates on SfSunburstChart and run synchronously on the Blazor render thread. [Loaded](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Loaded), [LegendClick](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_LegendClick), [PointClick](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_PointClick), [SelectionChanged](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_SelectionChanged), [DrillDownStarting](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_DrillDownStarting), [DrillUpStarting](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_DrillUpStarting), [DrillDownCompleted](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_DrillDownCompleted), and [DrillUpCompleted](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_DrillUpCompleted) are exposed as `EventCallback<>` and follow the standard Blazor asynchronous semantics. Keep `Action<>` handlers short and avoid `async`/`await` inside them, because long-running work delays the next render frame.

## DrillDownStarting

The [DrillDownStarting](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_DrillDownStarting) event is triggered when a user double-clicks a Sunburst segment that has one or more children. Use it to inspect the target segment, perform custom validation, or cancel the drill-down before navigation occurs.

The event fires **after** the chart has confirmed the clicked segment has children and **before** the visual drill-down is applied. The corresponding event arguments are [SunburstDrillStartingEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDrillStartingEventArgs-1.html) (with `EventName = "DrillDownStarting"`).

```cshtml

@using Syncfusion.Blazor.Charts

<SfSunburstChart TItem="RegionData"
                 Title="Population by Region"
                 DataSource="@Regions"
                 IdMemberPath="@nameof(RegionData.Id)"
                 ParentIdMemberPath="@nameof(RegionData.ParentId)"
                 LabelMemberPath="@nameof(RegionData.Label)"
                 ValueMemberPath="@nameof(RegionData.Population)"
                 DrillDownStarting="@OnDrillDown"
                 Width="100%" Height="600px">
    <SunburstDrillSettings Enable="true" />
</SfSunburstChart>

@code {
    public class RegionData
    {
        public string Id { get; set; } = string.Empty;
        public string? ParentId { get; set; }
        public string Label { get; set; } = string.Empty;
        public double Population { get; set; }
    }

    public List<RegionData> Regions = new()
    {
        new RegionData { Id = "USA", ParentId = null, Label = "USA" },
        new RegionData { Id = "India", ParentId = null, Label = "India" },
        new RegionData { Id = "Germany", ParentId = null, Label = "Germany" },

        new RegionData { Id = "USA-California", ParentId = "USA", Label = "California" },
        new RegionData { Id = "USA-Texas", ParentId = "USA", Label = "Texas" },
        new RegionData { Id = "USA-NewYork", ParentId = "USA", Label = "New York" },

        new RegionData { Id = "India-Maharashtra", ParentId = "India", Label = "Maharashtra" },
        new RegionData { Id = "India-TamilNadu", ParentId = "India", Label = "Tamil Nadu" },
        new RegionData { Id = "India-Karnataka", ParentId = "India", Label = "Karnataka" },

        new RegionData { Id = "Germany-Bavaria", ParentId = "Germany", Label = "Bavaria" },
        new RegionData { Id = "Germany-Berlin", ParentId = "Germany", Label = "Berlin" },
        new RegionData { Id = "Germany-Hamburg", ParentId = "Germany", Label = "Hamburg" },

        new RegionData { Id = "USA-California-LosAngeles", ParentId = "USA-California", Label = "Los Angeles", Population = 3898000 },
        new RegionData { Id = "USA-California-SanDiego", ParentId = "USA-California", Label = "San Diego", Population = 1381000 },
        new RegionData { Id = "USA-Texas-Houston", ParentId = "USA-Texas", Label = "Houston", Population = 2304000 },
        new RegionData { Id = "USA-Texas-Dallas", ParentId = "USA-Texas", Label = "Dallas", Population = 1304000 },

        new RegionData { Id = "India-Maharashtra-Mumbai", ParentId = "India-Maharashtra", Label = "Mumbai", Population = 12440000 },
        new RegionData { Id = "India-Maharashtra-Pune", ParentId = "India-Maharashtra", Label = "Pune", Population = 3120000 },
        new RegionData { Id = "India-TamilNadu-Chennai", ParentId = "India-TamilNadu", Label = "Chennai", Population = 4646000 },
        new RegionData { Id = "India-Karnataka-Bengaluru", ParentId = "India-Karnataka", Label = "Bengaluru", Population = 8443000 },

        new RegionData { Id = "Germany-Bavaria-Munich", ParentId = "Germany-Bavaria", Label = "Munich", Population = 1488000 },
        new RegionData { Id = "Germany-Bavaria-Nuremberg", ParentId = "Germany-Bavaria", Label = "Nuremberg", Population = 515000 },
        new RegionData { Id = "Germany-Berlin-BerlinCity", ParentId = "Germany-Berlin", Label = "Berlin", Population = 3664000 },
        new RegionData { Id = "Germany-Hamburg-HamburgCity", ParentId = "Germany-Hamburg", Label = "Hamburg", Population = 1899000 }
    };

    private void OnDrillDown(SunburstDrillStartingEventArgs<RegionData> args)
    {
        // Here, you can customize your code.

        // Set args.Cancel = true to block the drill-down navigation.
    }
}

```
{% previewsample "https://blazorplayground.syncfusion.com/embed/htLdChVCpcEjEchX?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Sunburst Chart DrillDownStarting event](images/events/sunburst-chart-drill-down-starting.gif)" %}

N> Set `args.Cancel = true` to prevent the drill-down when, for example, the target value is below a threshold set by your application. The handler in the example receives `args.EventName`, `args.Point.Label`, `args.Point.ParentLabel`, `args.Point.RootLabel`, and `args.Point.Value`, which mirror the values in [SunburstDrillPointInfo<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDrillPointInfo-1.html).

## DrillUpStarting

The [DrillUpStarting](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_DrillUpStarting) event is triggered when a user double-clicks the currently focused root segment to navigate back to a higher level in the hierarchy. Use it to perform custom logic before navigation occurs or to cancel the drill-up entirely.

The corresponding event arguments are [SunburstDrillStartingEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDrillStartingEventArgs-1.html) (with `EventName = "DrillUpStarting"`). If neither drill handler is attached, the chart performs the navigation by default.

```cshtml

@using Syncfusion.Blazor.Charts

<SfSunburstChart TItem="RegionData"
                 Title="Population by Region"
                 DataSource="@Regions"
                 IdMemberPath="@nameof(RegionData.Id)"
                 ParentIdMemberPath="@nameof(RegionData.ParentId)"
                 LabelMemberPath="@nameof(RegionData.Label)"
                 ValueMemberPath="@nameof(RegionData.Population)"
                 DrillDownStarting="@OnDrillDown"
                 DrillUpStarting="@OnDrillUp"
                 Width="100%" Height="600px">
    <SunburstDrillSettings Enable="true" />
</SfSunburstChart>

@code {
    public class RegionData
    {
        public string Id { get; set; } = string.Empty;
        public string? ParentId { get; set; }
        public string Label { get; set; } = string.Empty;
        public double Population { get; set; }
    }

        public List<RegionData> Regions = new()
    {
        new RegionData { Id = "USA", ParentId = null, Label = "USA" },
        new RegionData { Id = "India", ParentId = null, Label = "India" },
        new RegionData { Id = "Germany", ParentId = null, Label = "Germany" },

        new RegionData { Id = "USA-California", ParentId = "USA", Label = "California" },
        new RegionData { Id = "USA-Texas", ParentId = "USA", Label = "Texas" },
        new RegionData { Id = "USA-NewYork", ParentId = "USA", Label = "New York" },

        new RegionData { Id = "India-Maharashtra", ParentId = "India", Label = "Maharashtra" },
        new RegionData { Id = "India-TamilNadu", ParentId = "India", Label = "Tamil Nadu" },
        new RegionData { Id = "India-Karnataka", ParentId = "India", Label = "Karnataka" },

        new RegionData { Id = "Germany-Bavaria", ParentId = "Germany", Label = "Bavaria" },
        new RegionData { Id = "Germany-Berlin", ParentId = "Germany", Label = "Berlin" },
        new RegionData { Id = "Germany-Hamburg", ParentId = "Germany", Label = "Hamburg" },

        new RegionData { Id = "USA-California-LosAngeles", ParentId = "USA-California", Label = "Los Angeles", Population = 3898000 },
        new RegionData { Id = "USA-California-SanDiego", ParentId = "USA-California", Label = "San Diego", Population = 1381000 },
        new RegionData { Id = "USA-Texas-Houston", ParentId = "USA-Texas", Label = "Houston", Population = 2304000 },
        new RegionData { Id = "USA-Texas-Dallas", ParentId = "USA-Texas", Label = "Dallas", Population = 1304000 },

        new RegionData { Id = "India-Maharashtra-Mumbai", ParentId = "India-Maharashtra", Label = "Mumbai", Population = 12440000 },
        new RegionData { Id = "India-Maharashtra-Pune", ParentId = "India-Maharashtra", Label = "Pune", Population = 3120000 },
        new RegionData { Id = "India-TamilNadu-Chennai", ParentId = "India-TamilNadu", Label = "Chennai", Population = 4646000 },
        new RegionData { Id = "India-Karnataka-Bengaluru", ParentId = "India-Karnataka", Label = "Bengaluru", Population = 8443000 },

        new RegionData { Id = "Germany-Bavaria-Munich", ParentId = "Germany-Bavaria", Label = "Munich", Population = 1488000 },
        new RegionData { Id = "Germany-Bavaria-Nuremberg", ParentId = "Germany-Bavaria", Label = "Nuremberg", Population = 515000 },
        new RegionData { Id = "Germany-Berlin-BerlinCity", ParentId = "Germany-Berlin", Label = "Berlin", Population = 3664000 },
        new RegionData { Id = "Germany-Hamburg-HamburgCity", ParentId = "Germany-Hamburg", Label = "Hamburg", Population = 1899000 }
    };

    private void OnDrillDown(SunburstDrillStartingEventArgs<RegionData> args)
    {
        // Here, you can customize your code.
    }

    private void OnDrillUp(SunburstDrillStartingEventArgs<RegionData> args)
    {
        // Here, you can customize your code.

        // Example: prevent leaving the deepest drilled level.
        // args.Cancel = true;
    }
}

```

{% previewsample "https://blazorplayground.syncfusion.com/embed/hDrRCVrCYDZmnrhR?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Sunburst Chart DrillUpStarting event](images/events/sunburst-chart-drill-up-starting.gif)" %}

## DrillDownCompleted and DrillUpCompleted

The [DrillDownCompleted](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_DrillDownCompleted) and [DrillUpCompleted](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_DrillUpCompleted) callbacks are triggered after the corresponding drill operation completes successfully. These callbacks are not triggered when the starting event is canceled or when the drill transition fails.

Both callbacks use [SunburstDrillEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDrillEventArgs-1.html). The completed events are informational and do not support cancellation.

### SunburstDrillEventArgs properties

| Property | Type | Description |
|---|---|---|
| [EventName](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDrillEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstDrillEventArgs_1_EventName) | `string` | Returns `"DrillDownCompleted"` or `"DrillUpCompleted"` based on the completed drill operation. |
| [Point](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDrillEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstDrillEventArgs_1_Point) | [SunburstDrillPointInfo<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDrillPointInfo-1.html) | Gets information about the completed drill operation and the resulting drill state. |

## SunburstDrillStartingEventArgs properties

[SunburstDrillStartingEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDrillStartingEventArgs-1.html) is the event argument type used by the starting drill-down and drill-up events. It exposes the following properties:

| Property | Type | Description |
|---|---|---|
| [EventName](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDrillEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstDrillEventArgs_1_EventName) | `string` | Returns the literal `"DrillDownStarting"` or `"DrillUpStarting"` so the same handler can distinguish the direction. |
| [Cancel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDrillStartingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstDrillStartingEventArgs_1_Cancel) | `bool` | Set to `true` to prevent the navigation triggered by the click. The default value is `false`. |
| [Point](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDrillEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstDrillEventArgs_1_Point) | [SunburstDrillPointInfo<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDrillPointInfo-1.html) | Information about the segment the user double-clicked. |

SunburstDrillPointInfo<TItem> exposes the following fields:

| Property | Type | Description |
|---|---|---|
| [Label](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDrillPointInfo-1.html#Syncfusion_Blazor_Charts_SunburstDrillPointInfo_1_Label) | `string` | The label of the segment that triggered the drill. |
| [Value](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDrillPointInfo-1.html#Syncfusion_Blazor_Charts_SunburstDrillPointInfo_1_Value) | `double` | The numeric value of the segment that triggered the drill. |
| [ParentLabel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDrillPointInfo-1.html#Syncfusion_Blazor_Charts_SunburstDrillPointInfo_1_ParentLabel) | `string` | The label of the immediate parent segment of the click target. |
| [RootLabel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDrillPointInfo-1.html#Syncfusion_Blazor_Charts_SunburstDrillPointInfo_1_RootLabel) | `string` | The label of the top-level root segment that the click target belongs to. |
| [PreviousRootLabel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDrillPointInfo-1.html#Syncfusion_Blazor_Charts_SunburstDrillPointInfo_1_PreviousRootLabel) | `string` | Gets the label of the root segment that was active before the drill operation completed. It is empty when the previous root is the synthetic chart root. |
| [Source](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDrillPointInfo-1.html#Syncfusion_Blazor_Charts_SunburstDrillPointInfo_1_Source) | `TItem` | Gets the original data item associated with the drill point, or the default value when the point represents the synthetic root. |

## PointClick

The [PointClick](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_PointClick) event is triggered when a user clicks a Sunburst segment. Use it to obtain information about the clicked segment or to perform custom actions based on the interaction.

The corresponding event arguments are [SunburstPointClickEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstPointClickEventArgs-1.html). This event is observational and does not support cancellation.

```cshtml

@using Syncfusion.Blazor.Charts

<SfSunburstChart TItem="RegionData"
                 Title="Population by Region"
                 DataSource="@Regions"
                 IdMemberPath="@nameof(RegionData.Id)"
                 ParentIdMemberPath="@nameof(RegionData.ParentId)"
                 LabelMemberPath="@nameof(RegionData.Label)"
                 ValueMemberPath="@nameof(RegionData.Population)"
                 PointClick="@PointClickHandler"
                 Width="100%" Height="600px">
</SfSunburstChart>

@code {
    public class RegionData
    {
        public string Id { get; set; } = string.Empty;
        public string? ParentId { get; set; }
        public string Label { get; set; } = string.Empty;
        public double Population { get; set; }
    }

    public List<RegionData> Regions = new List<RegionData>
    {
        new RegionData { Id = "USA", ParentId = null, Label = "USA" },
        new RegionData { Id = "India", ParentId = null, Label = "India" },
        new RegionData { Id = "Germany", ParentId = null, Label = "Germany" },

        new RegionData { Id = "USA-California", ParentId = "USA", Label = "California" },
        new RegionData { Id = "USA-Texas", ParentId = "USA", Label = "Texas" },
        new RegionData { Id = "USA-NewYork", ParentId = "USA", Label = "New York" },

        new RegionData { Id = "India-Maharashtra", ParentId = "India", Label = "Maharashtra" },
        new RegionData { Id = "India-TamilNadu", ParentId = "India", Label = "Tamil Nadu" },
        new RegionData { Id = "India-Karnataka", ParentId = "India", Label = "Karnataka" },

        new RegionData { Id = "Germany-Bavaria", ParentId = "Germany", Label = "Bavaria" },
        new RegionData { Id = "Germany-Berlin", ParentId = "Germany", Label = "Berlin" },
        new RegionData { Id = "Germany-Hamburg", ParentId = "Germany", Label = "Hamburg" },

        new RegionData { Id = "USA-California-LosAngeles", ParentId = "USA-California", Label = "Los Angeles", Population = 3898000 },
        new RegionData { Id = "USA-California-SanDiego", ParentId = "USA-California", Label = "San Diego", Population = 1381000 },
        new RegionData { Id = "USA-Texas-Houston", ParentId = "USA-Texas", Label = "Houston", Population = 2304000 },
        new RegionData { Id = "USA-Texas-Dallas", ParentId = "USA-Texas", Label = "Dallas", Population = 1304000 },
        new RegionData { Id = "USA-NewYork-NewYorkCity", ParentId = "USA-NewYork", Label = "New York City", Population = 8336000 },

        new RegionData { Id = "India-Maharashtra-Mumbai", ParentId = "India-Maharashtra", Label = "Mumbai", Population = 12440000 },
        new RegionData { Id = "India-Maharashtra-Pune", ParentId = "India-Maharashtra", Label = "Pune", Population = 3120000 },
        new RegionData { Id = "India-TamilNadu-Chennai", ParentId = "India-TamilNadu", Label = "Chennai", Population = 4646000 },
        new RegionData { Id = "India-Karnataka-Bengaluru", ParentId = "India-Karnataka", Label = "Bengaluru", Population = 8443000 },

        new RegionData { Id = "Germany-Bavaria-Munich", ParentId = "Germany-Bavaria", Label = "Munich", Population = 1488000 },
        new RegionData { Id = "Germany-Bavaria-Nuremberg", ParentId = "Germany-Bavaria", Label = "Nuremberg", Population = 515000 },
        new RegionData { Id = "Germany-Berlin-BerlinCity", ParentId = "Germany-Berlin", Label = "Berlin", Population = 3664000 },
        new RegionData { Id = "Germany-Hamburg-HamburgCity", ParentId = "Germany-Hamburg", Label = "Hamburg", Population = 1899000 }
    };

    private void PointClickHandler(SunburstPointClickEventArgs<RegionData> args)
    {
        // Here, you can customize your code.
    }
}

```

{% previewsample "https://blazorplayground.syncfusion.com/embed/VthxsBhiBSvRWGRi?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Sunburst Chart PointClick event](images/events/sunburst-chart-point-click.webp)" %}

## SunburstPointClickEventArgs properties

[SunburstPointClickEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstPointClickEventArgs-1.html) is supplied to the [PointClick](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_PointClick) callback and exposes the following fields:

| Property | Type | Description |
|---|---|---|
| [EventName](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstPointClickEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstPointClickEventArgs_1_EventName) | `string` | Returns the literal `"PointClick"`. Set by the chart — do not mutate. |
| [Fill](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstPointClickEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstPointClickEventArgs_1_Fill) | `string` | Gets the fill color of the clicked segment. |
| [Point](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstPointClickEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstPointClickEventArgs_1_Point) | [SunburstPointInfo](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstPointInfo.html) | Information about the clicked segment. Exposes [Label](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstPointInfo.html#Syncfusion_Blazor_Charts_SunburstPointInfo_Label) and [Value](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstPointInfo.html#Syncfusion_Blazor_Charts_SunburstPointInfo_Value). Set by the chart — do not reassign. |
| [Font](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstPointClickEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstPointClickEventArgs_1_Font) | [SunburstFontModel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstFontModel.html) | Gets the font style associated with the clicked segment. |
| [Source](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstPointClickEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstPointClickEventArgs_1_Source) | `TItem` | Gets the original data item associated with the clicked segment. |

## SelectionChanged

Use the [SelectionChanged](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_SelectionChanged) callback on [SfSunburstChart](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html)  to respond after the current selection state is committed. This event is raised after the chart updates the selected segment and is useful for reading the active selection state or updating other UI in your application.

The corresponding event arguments are [SunburstSelectionChangedEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSelectionChangedEventArgs-1.html). The callback is observational and does not support cancellation.

```cshtml
@using Syncfusion.Blazor.Charts

<SfSunburstChart TItem="RegionData"
                 Title="Population by Region"
                 DataSource="@Regions"
                 IdMemberPath="@nameof(RegionData.Id)"
                 ParentIdMemberPath="@nameof(RegionData.ParentId)"
                 LabelMemberPath="@nameof(RegionData.Label)"
                 ValueMemberPath="@nameof(RegionData.Population)"
                 SelectionChanged="@SelectionChangedHandler"
                 Width="100%" Height="600px">
    <SunburstSelectionSettings Enable="true" />
</SfSunburstChart>

@code {
    public class RegionData
    {
        public string Id { get; set; } = string.Empty;
        public string? ParentId { get; set; }
        public string Label { get; set; } = string.Empty;
        public double Population { get; set; }
    }

    public List<RegionData> Regions = new List<RegionData>
    {
        new RegionData { Id = "USA", ParentId = null, Label = "USA" },
        new RegionData { Id = "India", ParentId = null, Label = "India" },
        new RegionData { Id = "Germany", ParentId = null, Label = "Germany" },

        new RegionData { Id = "USA-California", ParentId = "USA", Label = "California" },
        new RegionData { Id = "USA-Texas", ParentId = "USA", Label = "Texas" },
        new RegionData { Id = "USA-NewYork", ParentId = "USA", Label = "New York" },

        new RegionData { Id = "India-Maharashtra", ParentId = "India", Label = "Maharashtra" },
        new RegionData { Id = "India-TamilNadu", ParentId = "India", Label = "Tamil Nadu" },
        new RegionData { Id = "India-Karnataka", ParentId = "India", Label = "Karnataka" },

        new RegionData { Id = "Germany-Bavaria", ParentId = "Germany", Label = "Bavaria" },
        new RegionData { Id = "Germany-Berlin", ParentId = "Germany", Label = "Berlin" },
        new RegionData { Id = "Germany-Hamburg", ParentId = "Germany", Label = "Hamburg" },

        new RegionData { Id = "USA-California-LosAngeles", ParentId = "USA-California", Label = "Los Angeles", Population = 3898000 },
        new RegionData { Id = "USA-California-SanDiego", ParentId = "USA-California", Label = "San Diego", Population = 1381000 },
        new RegionData { Id = "USA-Texas-Houston", ParentId = "USA-Texas", Label = "Houston", Population = 2304000 },
        new RegionData { Id = "USA-Texas-Dallas", ParentId = "USA-Texas", Label = "Dallas", Population = 1304000 },
        new RegionData { Id = "USA-NewYork-NewYorkCity", ParentId = "USA-NewYork", Label = "New York City", Population = 8336000 },

        new RegionData { Id = "India-Maharashtra-Mumbai", ParentId = "India-Maharashtra", Label = "Mumbai", Population = 12440000 },
        new RegionData { Id = "India-Maharashtra-Pune", ParentId = "India-Maharashtra", Label = "Pune", Population = 3120000 },
        new RegionData { Id = "India-TamilNadu-Chennai", ParentId = "India-TamilNadu", Label = "Chennai", Population = 4646000 },
        new RegionData { Id = "India-Karnataka-Bengaluru", ParentId = "India-Karnataka", Label = "Bengaluru", Population = 8443000 },

        new RegionData { Id = "Germany-Bavaria-Munich", ParentId = "Germany-Bavaria", Label = "Munich", Population = 1488000 },
        new RegionData { Id = "Germany-Bavaria-Nuremberg", ParentId = "Germany-Bavaria", Label = "Nuremberg", Population = 515000 },
        new RegionData { Id = "Germany-Berlin-BerlinCity", ParentId = "Germany-Berlin", Label = "Berlin", Population = 3664000 },
        new RegionData { Id = "Germany-Hamburg-HamburgCity", ParentId = "Germany-Hamburg", Label = "Hamburg", Population = 1899000 }
    };

    private void SelectionChangedHandler(SunburstSelectionChangedEventArgs<RegionData> args)
    {
        if (args.HasSelection && args.SelectedPoint != null)
        {
            // args.SelectedPoint.Label
            // args.SelectedPoint.Value
        }
    }
}

```

{% previewsample "https://blazorplayground.syncfusion.com/embed/hNVRMVLiCdhhYWrm?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Sunburst Chart SelectionChanged event](images/events/sunburst-chart-selection-changed.webp)" %}

The [SunburstSelectionChangedEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSelectionChangedEventArgs-1.html) instance exposes the current selection state after the interaction completes:

* [EventName](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSelectionChangedEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstSelectionChangedEventArgs_1_EventName) – Returns the literal `"SelectionChanged"`.
* [SelectedPoint](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSelectionChangedEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstSelectionChangedEventArgs_1_SelectedPoint) – The selected segment information, or `null` when the current selection is cleared.
* [PreviousPoint](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSelectionChangedEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstSelectionChangedEventArgs_1_PreviousPoint) – The previously selected segment information, or `null` when there was no prior selection.
* [Source](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSelectionChangedEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstSelectionChangedEventArgs_1_Source) – The data item for the currently selected segment, or the default value when selection is cleared.
* [PreviousSource](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSelectionChangedEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstSelectionChangedEventArgs_1_PreviousSource) – The data item for the previously selected segment, or the default value when there was no prior selection.
* [HasSelection](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSelectionChangedEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstSelectionChangedEventArgs_1_HasSelection) – Indicates whether the chart currently has an active selection.

N> Clicking the currently selected segment again clears the selection, and the SelectionChanged callback fires with the cleared state so external UI can synchronize with the chart.

## LegendClick

The [LegendClick](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_LegendClick) event is triggered when a user clicks a legend item. Use it to update external UI, log telemetry, or cancel the default visibility toggle that hides the related root-level hierarchy branch.

The corresponding event arguments are [SunburstLegendClickEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstLegendClickEventArgs-1.html).

```cshtml

@using Syncfusion.Blazor.Charts

<SfSunburstChart TItem="RegionData"
                 Title="Population by Region"
                 DataSource="@Regions"
                 IdMemberPath="@nameof(RegionData.Id)"
                 ParentIdMemberPath="@nameof(RegionData.ParentId)"
                 LabelMemberPath="@nameof(RegionData.Label)"
                 ValueMemberPath="@nameof(RegionData.Population)"
                 LegendClick="@LegendClickHandler"
                 Width="100%" Height="600px">
    <SunburstLegendSettings Visible="true"
                            Position="SunburstLegendPosition.Bottom"
                            ToggleVisibility="true" />
</SfSunburstChart>

@code {
    public class RegionData
    {
        public string Id { get; set; } = string.Empty;
        public string? ParentId { get; set; }
        public string Label { get; set; } = string.Empty;
        public double Population { get; set; }
    }

    public List<RegionData> Regions = new List<RegionData>
    {
        new RegionData { Id = "USA", ParentId = null, Label = "USA" },
        new RegionData { Id = "India", ParentId = null, Label = "India" },
        new RegionData { Id = "Germany", ParentId = null, Label = "Germany" },

        new RegionData { Id = "USA-California", ParentId = "USA", Label = "California" },
        new RegionData { Id = "USA-Texas", ParentId = "USA", Label = "Texas" },
        new RegionData { Id = "USA-NewYork", ParentId = "USA", Label = "New York" },

        new RegionData { Id = "India-Maharashtra", ParentId = "India", Label = "Maharashtra" },
        new RegionData { Id = "India-TamilNadu", ParentId = "India", Label = "Tamil Nadu" },
        new RegionData { Id = "India-Karnataka", ParentId = "India", Label = "Karnataka" },

        new RegionData { Id = "Germany-Bavaria", ParentId = "Germany", Label = "Bavaria" },
        new RegionData { Id = "Germany-Berlin", ParentId = "Germany", Label = "Berlin" },
        new RegionData { Id = "Germany-Hamburg", ParentId = "Germany", Label = "Hamburg" },

        new RegionData { Id = "USA-California-LosAngeles", ParentId = "USA-California", Label = "Los Angeles", Population = 3898000 },
        new RegionData { Id = "USA-California-SanDiego", ParentId = "USA-California", Label = "San Diego", Population = 1381000 },
        new RegionData { Id = "USA-Texas-Houston", ParentId = "USA-Texas", Label = "Houston", Population = 2304000 },
        new RegionData { Id = "USA-Texas-Dallas", ParentId = "USA-Texas", Label = "Dallas", Population = 1304000 },
        new RegionData { Id = "USA-NewYork-NewYorkCity", ParentId = "USA-NewYork", Label = "New York City", Population = 8336000 },

        new RegionData { Id = "India-Maharashtra-Mumbai", ParentId = "India-Maharashtra", Label = "Mumbai", Population = 12440000 },
        new RegionData { Id = "India-Maharashtra-Pune", ParentId = "India-Maharashtra", Label = "Pune", Population = 3120000 },
        new RegionData { Id = "India-TamilNadu-Chennai", ParentId = "India-TamilNadu", Label = "Chennai", Population = 4646000 },
        new RegionData { Id = "India-Karnataka-Bengaluru", ParentId = "India-Karnataka", Label = "Bengaluru", Population = 8443000 },

        new RegionData { Id = "Germany-Bavaria-Munich", ParentId = "Germany-Bavaria", Label = "Munich", Population = 1488000 },
        new RegionData { Id = "Germany-Bavaria-Nuremberg", ParentId = "Germany-Bavaria", Label = "Nuremberg", Population = 515000 },
        new RegionData { Id = "Germany-Berlin-BerlinCity", ParentId = "Germany-Berlin", Label = "Berlin", Population = 3664000 },
        new RegionData { Id = "Germany-Hamburg-HamburgCity", ParentId = "Germany-Hamburg", Label = "Hamburg", Population = 1899000 }
    };

    private Task LegendClickHandler(SunburstLegendClickEventArgs<RegionData> args)
    {
        // Here, you can customize your code.

        // Example: prevent the Germany branch from being hidden on click.
        // if (args.Text == "Germany") args.Cancel = true;

        return Task.CompletedTask;
    }
}

```

{% previewsample "https://blazorplayground.syncfusion.com/embed/VjVnMLBWKzJzKLVY?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Sunburst Chart with legend at the bottom](images/events/sunburst-chart-legend-default.webp)" %}

## SunburstLegendClickEventArgs properties

[SunburstLegendClickEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstLegendClickEventArgs-1.html) is supplied to the [LegendClick](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_LegendClick) callback and exposes the following fields:

| Property | Type | Description |
|---|---|---|
| [EventName](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstLegendClickEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstLegendClickEventArgs_1_EventName) | `string` | Returns the literal `"LegendClick"`. Set by the chart — do not mutate. |
| [Cancel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstLegendClickEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstLegendClickEventArgs_1_Cancel) | `bool` | Set to `true` to prevent the default visibility toggle for the legend item's root-level hierarchy branch. The default value is `false`. |
| [LegendIndex](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstLegendClickEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstLegendClickEventArgs_1_LegendIndex) | `int` | The zero-based index of the clicked legend item. Set by the chart. |
| [Text](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstLegendClickEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstLegendClickEventArgs_1_Text) | `string` | The label text of the clicked legend item. |
| [ShapeColor](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstLegendClickEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstLegendClickEventArgs_1_ShapeColor) | `string` | The marker color of the clicked legend item. |
| [Source](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstLegendClickEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstLegendClickEventArgs_1_Source) | `TItem` | Gets the original data item associated with the clicked legend item. |

## LegendItemRendering

The [LegendItemRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_LegendItemRendering) event fires before each legend item is rendered. Use it to customize the legend text, text color, and marker color. Setting [Cancel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstLegendItemRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstLegendItemRenderingEventArgs_1_Cancel) to `true` prevents that legend item from being rendered.

```cshtml

@using Syncfusion.Blazor.Charts

<SfSunburstChart TItem="RegionData"
                 Title="Population by Region"
                 DataSource="@Regions"
                 IdMemberPath="@nameof(RegionData.Id)"
                 ParentIdMemberPath="@nameof(RegionData.ParentId)"
                 LabelMemberPath="@nameof(RegionData.Label)"
                 ValueMemberPath="@nameof(RegionData.Population)"
                 LegendItemRendering="@OnLegendRendering"
                 Width="100%" Height="600px">
    <SunburstLegendSettings Visible="true"
                            Position="SunburstLegendPosition.Bottom"
                            ToggleVisibility="false" />
</SfSunburstChart>

@code {
    public class RegionData
    {
        public string Id { get; set; } = string.Empty;
        public string? ParentId { get; set; }
        public string Label { get; set; } = string.Empty;
        public double Population { get; set; }
    }

    public List<RegionData> Regions = new List<RegionData>
    {
        new RegionData { Id = "USA", ParentId = null, Label = "USA" },
        new RegionData { Id = "India", ParentId = null, Label = "India" },
        new RegionData { Id = "Germany", ParentId = null, Label = "Germany" },

        new RegionData { Id = "USA-California", ParentId = "USA", Label = "California" },
        new RegionData { Id = "USA-Texas", ParentId = "USA", Label = "Texas" },
        new RegionData { Id = "USA-NewYork", ParentId = "USA", Label = "New York" },

        new RegionData { Id = "India-Maharashtra", ParentId = "India", Label = "Maharashtra" },
        new RegionData { Id = "India-TamilNadu", ParentId = "India", Label = "Tamil Nadu" },
        new RegionData { Id = "India-Karnataka", ParentId = "India", Label = "Karnataka" },

        new RegionData { Id = "Germany-Bavaria", ParentId = "Germany", Label = "Bavaria" },
        new RegionData { Id = "Germany-Berlin", ParentId = "Germany", Label = "Berlin" },
        new RegionData { Id = "Germany-Hamburg", ParentId = "Germany", Label = "Hamburg" },

        new RegionData { Id = "USA-California-LosAngeles", ParentId = "USA-California", Label = "Los Angeles", Population = 3898000 },
        new RegionData { Id = "USA-California-SanDiego", ParentId = "USA-California", Label = "San Diego", Population = 1381000 },
        new RegionData { Id = "USA-Texas-Houston", ParentId = "USA-Texas", Label = "Houston", Population = 2304000 },
        new RegionData { Id = "USA-Texas-Dallas", ParentId = "USA-Texas", Label = "Dallas", Population = 1304000 },
        new RegionData { Id = "USA-NewYork-NewYorkCity", ParentId = "USA-NewYork", Label = "New York City", Population = 8336000 },

        new RegionData { Id = "India-Maharashtra-Mumbai", ParentId = "India-Maharashtra", Label = "Mumbai", Population = 12440000 },
        new RegionData { Id = "India-Maharashtra-Pune", ParentId = "India-Maharashtra", Label = "Pune", Population = 3120000 },
        new RegionData { Id = "India-TamilNadu-Chennai", ParentId = "India-TamilNadu", Label = "Chennai", Population = 4646000 },
        new RegionData { Id = "India-Karnataka-Bengaluru", ParentId = "India-Karnataka", Label = "Bengaluru", Population = 8443000 },

        new RegionData { Id = "Germany-Bavaria-Munich", ParentId = "Germany-Bavaria", Label = "Munich", Population = 1488000 },
        new RegionData { Id = "Germany-Bavaria-Nuremberg", ParentId = "Germany-Bavaria", Label = "Nuremberg", Population = 515000 },
        new RegionData { Id = "Germany-Berlin-BerlinCity", ParentId = "Germany-Berlin", Label = "Berlin", Population = 3664000 },
        new RegionData { Id = "Germany-Hamburg-HamburgCity", ParentId = "Germany-Hamburg", Label = "Hamburg", Population = 1899000 }
    };

    private void OnLegendRendering(SunburstLegendItemRenderingEventArgs<RegionData> args)
    {
        if (args.Text == "USA")
        {
            args.Text = "United States";
            args.TextColor = "#1E88E5";
            args.ShapeColor = "#1E88E5";
        }
    }
}

```

{% previewsample "https://blazorplayground.syncfusion.com/embed/VNhHsBBCZoieVEnL?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Sunburst Chart LegendItemRendering event with legend customization](images/events/sunburst-chart-legend-item-rendering.webp)" %}

## SunburstLegendItemRenderingEventArgs properties

[SunburstLegendItemRenderingEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstLegendItemRenderingEventArgs-1.html) is supplied to the [LegendItemRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_LegendItemRendering) callback and exposes the following fields:

| Property | Type | Description |
|---|---|---|
| [EventName](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstLegendItemRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstLegendItemRenderingEventArgs_1_EventName) | `string` | Returns the literal `"LegendItemRendering"`. Set by the chart — do not mutate. |
| [Cancel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstLegendItemRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstLegendItemRenderingEventArgs_1_Cancel) | `bool` | Set to `true` to prevent the legend item from being rendered. The default value is `false`. |
| [LegendIndex](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstLegendItemRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstLegendItemRenderingEventArgs_1_LegendIndex) | `int` | The zero-based index of the legend item being rendered. Set by the chart. |
| [Text](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstLegendItemRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstLegendItemRenderingEventArgs_1_Text) | `string` | The text of the legend item. Mutate to override the rendered label. |
| [TextColor](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstLegendItemRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstLegendItemRenderingEventArgs_1_TextColor) | `string` | The color of the legend item's text. Mutate to override. |
| [ShapeColor](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstLegendItemRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstLegendItemRenderingEventArgs_1_ShapeColor) | `string` | The color of the legend item's marker. Mutate to override. |
| [Source](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstLegendItemRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstLegendItemRenderingEventArgs_1_Source) | `TItem` | Gets the original data item associated with the legend item. |

## DataLabelRendering

The [DataLabelRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_DataLabelRendering) event fires before each data label is rendered. Use it to override the rendered text or font style, or cancel the label entirely.

```cshtml

@using Syncfusion.Blazor.Charts

<SfSunburstChart TItem="RegionData"
                 Title="Population by Region"
                 DataSource="@Regions"
                 IdMemberPath="@nameof(RegionData.Id)"
                 ParentIdMemberPath="@nameof(RegionData.ParentId)"
                 LabelMemberPath="@nameof(RegionData.Label)"
                 ValueMemberPath="@nameof(RegionData.Population)"
                 DataLabelRendering="@OnDataLabel"
                 Width="100%" Height="600px">
    <SunburstDataLabelSettings Visible="true" />
</SfSunburstChart>

@code {
    public class RegionData
    {
        public string Id { get; set; } = string.Empty;
        public string? ParentId { get; set; }
        public string Label { get; set; } = string.Empty;
        public double Population { get; set; }
    }

    public List<RegionData> Regions = new List<RegionData>
    {
        new RegionData { Id = "USA", ParentId = null, Label = "USA" },
        new RegionData { Id = "India", ParentId = null, Label = "India" },
        new RegionData { Id = "Germany", ParentId = null, Label = "Germany" },

        new RegionData { Id = "USA-California", ParentId = "USA", Label = "California" },
        new RegionData { Id = "USA-Texas", ParentId = "USA", Label = "Texas" },
        new RegionData { Id = "USA-NewYork", ParentId = "USA", Label = "New York" },

        new RegionData { Id = "India-Maharashtra", ParentId = "India", Label = "Maharashtra" },
        new RegionData { Id = "India-TamilNadu", ParentId = "India", Label = "Tamil Nadu" },
        new RegionData { Id = "India-Karnataka", ParentId = "India", Label = "Karnataka" },

        new RegionData { Id = "Germany-Bavaria", ParentId = "Germany", Label = "Bavaria" },
        new RegionData { Id = "Germany-Berlin", ParentId = "Germany", Label = "Berlin" },
        new RegionData { Id = "Germany-Hamburg", ParentId = "Germany", Label = "Hamburg" },

        new RegionData { Id = "USA-California-LosAngeles", ParentId = "USA-California", Label = "Los Angeles", Population = 3898000 },
        new RegionData { Id = "USA-California-SanDiego", ParentId = "USA-California", Label = "San Diego", Population = 1381000 },
        new RegionData { Id = "USA-Texas-Houston", ParentId = "USA-Texas", Label = "Houston", Population = 2304000 },
        new RegionData { Id = "USA-Texas-Dallas", ParentId = "USA-Texas", Label = "Dallas", Population = 1304000 },
        new RegionData { Id = "USA-NewYork-NewYorkCity", ParentId = "USA-NewYork", Label = "New York City", Population = 8336000 },

        new RegionData { Id = "India-Maharashtra-Mumbai", ParentId = "India-Maharashtra", Label = "Mumbai", Population = 12440000 },
        new RegionData { Id = "India-Maharashtra-Pune", ParentId = "India-Maharashtra", Label = "Pune", Population = 3120000 },
        new RegionData { Id = "India-TamilNadu-Chennai", ParentId = "India-TamilNadu", Label = "Chennai", Population = 4646000 },
        new RegionData { Id = "India-Karnataka-Bengaluru", ParentId = "India-Karnataka", Label = "Bengaluru", Population = 8443000 },

        new RegionData { Id = "Germany-Bavaria-Munich", ParentId = "Germany-Bavaria", Label = "Munich", Population = 1488000 },
        new RegionData { Id = "Germany-Bavaria-Nuremberg", ParentId = "Germany-Bavaria", Label = "Nuremberg", Population = 515000 },
        new RegionData { Id = "Germany-Berlin-BerlinCity", ParentId = "Germany-Berlin", Label = "Berlin", Population = 3664000 },
        new RegionData { Id = "Germany-Hamburg-HamburgCity", ParentId = "Germany-Hamburg", Label = "Hamburg", Population = 1899000 }
    };

    private void OnDataLabel(SunburstDataLabelRenderingEventArgs<RegionData> args)
    {
        if (args.Text == "USA")
        {
            args.Text = "United States";
            args.Font.Color = "#1E88E5";
            args.Font.FontWeight = "Bold";
        }
    }
}

```

{% previewsample "https://blazorplayground.syncfusion.com/embed/hDrnWBLWtdWTapnB?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Sunburst Chart DataLabelRendering event with custom data label](images/events/sunburst-chart-datalabel-rendering.webp)" %}

## SunburstDataLabelRenderingEventArgs properties

[SunburstDataLabelRenderingEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDataLabelRenderingEventArgs-1.html) is supplied to the [DataLabelRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_DataLabelRendering) callback and exposes the following fields:

| Property | Type | Description |
|---|---|---|
| [EventName](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDataLabelRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstDataLabelRenderingEventArgs_1_EventName) | `string` | Returns the literal `"DataLabelRendering"`. Set by the chart — do not mutate. |
| [Cancel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDataLabelRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstDataLabelRenderingEventArgs_1_Cancel) | `bool` | Set to `true` to prevent the data label from being rendered. The default value is `false`. |
| [Text](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDataLabelRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstDataLabelRenderingEventArgs_1_Text) | `string` | The text of the data label. Mutate to override the rendered text. |
| [Font](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDataLabelRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstDataLabelRenderingEventArgs_1_Font) | [SunburstFontModel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstFontModel.html) | The font style applied to the data label. Mutate [Color](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstFontModel.html#Syncfusion_Blazor_Charts_SunburstFontModel_Color), [FontSize](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstFontModel.html#Syncfusion_Blazor_Charts_SunburstFontModel_FontSize), [FontFamily](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstFontModel.html#Syncfusion_Blazor_Charts_SunburstFontModel_FontFamily), [FontWeight](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstFontModel.html#Syncfusion_Blazor_Charts_SunburstFontModel_FontWeight), [FontStyle](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstFontModel.html#Syncfusion_Blazor_Charts_SunburstFontModel_FontStyle), or [Opacity](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstFontModel.html#Syncfusion_Blazor_Charts_SunburstFontModel_Opacity) to override the appearance. |
| [Source](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDataLabelRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstDataLabelRenderingEventArgs_1_Source) | `TItem` | Gets the original data item associated with the data label. |

## SegmentRendering

The [SegmentRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_SegmentRendering) event fires before each Sunburst segment is rendered. Use it to override the segment color based on its level or root label, or to skip individual segments.

```cshtml

@using Syncfusion.Blazor.Charts

<SfSunburstChart TItem="RegionData"
                 Title="Population by Region"
                 DataSource="@Regions"
                 IdMemberPath="@nameof(RegionData.Id)"
                 ParentIdMemberPath="@nameof(RegionData.ParentId)"
                 LabelMemberPath="@nameof(RegionData.Label)"
                 ValueMemberPath="@nameof(RegionData.Population)"
                 SegmentRendering="@OnSegmentRender"
                 Width="100%" Height="600px">
</SfSunburstChart>

@code {
    public class RegionData
    {
        public string Id { get; set; } = string.Empty;
        public string? ParentId { get; set; }
        public string Label { get; set; } = string.Empty;
        public double Population { get; set; }
    }

    public List<RegionData> Regions = new List<RegionData>
    {
        new RegionData { Id = "USA", ParentId = null, Label = "USA" },
        new RegionData { Id = "India", ParentId = null, Label = "India" },
        new RegionData { Id = "Germany", ParentId = null, Label = "Germany" },

        new RegionData { Id = "USA-California", ParentId = "USA", Label = "California" },
        new RegionData { Id = "USA-Texas", ParentId = "USA", Label = "Texas" },
        new RegionData { Id = "USA-NewYork", ParentId = "USA", Label = "New York" },

        new RegionData { Id = "India-Maharashtra", ParentId = "India", Label = "Maharashtra" },
        new RegionData { Id = "India-TamilNadu", ParentId = "India", Label = "Tamil Nadu" },
        new RegionData { Id = "India-Karnataka", ParentId = "India", Label = "Karnataka" },

        new RegionData { Id = "Germany-Bavaria", ParentId = "Germany", Label = "Bavaria" },
        new RegionData { Id = "Germany-Berlin", ParentId = "Germany", Label = "Berlin" },
        new RegionData { Id = "Germany-Hamburg", ParentId = "Germany", Label = "Hamburg" },

        new RegionData { Id = "USA-California-LosAngeles", ParentId = "USA-California", Label = "Los Angeles", Population = 3898000 },
        new RegionData { Id = "USA-California-SanDiego", ParentId = "USA-California", Label = "San Diego", Population = 1381000 },
        new RegionData { Id = "USA-Texas-Houston", ParentId = "USA-Texas", Label = "Houston", Population = 2304000 },
        new RegionData { Id = "USA-Texas-Dallas", ParentId = "USA-Texas", Label = "Dallas", Population = 1304000 },
        new RegionData { Id = "USA-NewYork-NewYorkCity", ParentId = "USA-NewYork", Label = "New York City", Population = 8336000 },

        new RegionData { Id = "India-Maharashtra-Mumbai", ParentId = "India-Maharashtra", Label = "Mumbai", Population = 12440000 },
        new RegionData { Id = "India-Maharashtra-Pune", ParentId = "India-Maharashtra", Label = "Pune", Population = 3120000 },
        new RegionData { Id = "India-TamilNadu-Chennai", ParentId = "India-TamilNadu", Label = "Chennai", Population = 4646000 },
        new RegionData { Id = "India-Karnataka-Bengaluru", ParentId = "India-Karnataka", Label = "Bengaluru", Population = 8443000 },

        new RegionData { Id = "Germany-Bavaria-Munich", ParentId = "Germany-Bavaria", Label = "Munich", Population = 1488000 },
        new RegionData { Id = "Germany-Bavaria-Nuremberg", ParentId = "Germany-Bavaria", Label = "Nuremberg", Population = 515000 },
        new RegionData { Id = "Germany-Berlin-BerlinCity", ParentId = "Germany-Berlin", Label = "Berlin", Population = 3664000 },
        new RegionData { Id = "Germany-Hamburg-HamburgCity", ParentId = "Germany-Hamburg", Label = "Hamburg", Population = 1899000 }
    };

    private void OnSegmentRender(SunburstSegmentRenderingEventArgs<RegionData> args)
    {
        if (args.LevelIndex == 0)
        {
            args.Color = "#FFA500";
        }
    }
}

```

{% previewsample "https://blazorplayground.syncfusion.com/embed/VNVxsLVClTyMxIgZ?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Sunburst Chart SegmentRendering event](images/events/sunburst-chart-segment-rendering.webp)" %}

## SunburstSegmentRenderingEventArgs properties

[SunburstSegmentRenderingEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSegmentRenderingEventArgs-1.html) is supplied to the [SegmentRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_SegmentRendering) callback and exposes the following fields:

| Property | Type | Description |
|---|---|---|
| [EventName](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSegmentRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstSegmentRenderingEventArgs_1_EventName) | `string` | Returns the literal `"SegmentRendering"`. Set by the chart — do not mutate. |
| [Cancel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSegmentRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstSegmentRenderingEventArgs_1_Cancel) | `bool` | Set to `true` to prevent the segment from being rendered. The default value is `false`. |
| [Color](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSegmentRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstSegmentRenderingEventArgs_1_Color) | `string` | The fill color of the segment. Mutate to override based on level or root label. |
| [LevelIndex](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSegmentRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstSegmentRenderingEventArgs_1_LevelIndex) | `int` | The zero-based index of the hierarchy level being rendered. The top-level, innermost ring is `0`. Set by the chart. |
| [RootLabel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSegmentRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstSegmentRenderingEventArgs_1_RootLabel) | `string` | The label of the segment's top-level ancestor. Set by the chart. |
| [Source](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSegmentRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstSegmentRenderingEventArgs_1_Source) | `TItem` | Gets the original data item associated with the segment. |

## TooltipRendering

The [TooltipRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_TooltipRendering) event fires before each tooltip is rendered. Use it to override the tooltip text and appearance, or cancel the tooltip entirely.

```cshtml

@using Syncfusion.Blazor.Charts

<SfSunburstChart TItem="RegionData"
                 Title="Population by Region"
                 DataSource="@Regions"
                 IdMemberPath="@nameof(RegionData.Id)"
                 ParentIdMemberPath="@nameof(RegionData.ParentId)"
                 LabelMemberPath="@nameof(RegionData.Label)"
                 ValueMemberPath="@nameof(RegionData.Population)"
                 TooltipRendering="@OnTooltipRender"
                 Width="100%" Height="600px">
    <SunburstTooltipSettings Enable="true" />
</SfSunburstChart>

@code {
    public class RegionData
    {
        public string Id { get; set; } = string.Empty;
        public string? ParentId { get; set; }
        public string Label { get; set; } = string.Empty;
        public double Population { get; set; }
    }

    public List<RegionData> Regions = new List<RegionData>
    {
        new RegionData { Id = "USA", ParentId = null, Label = "USA" },
        new RegionData { Id = "India", ParentId = null, Label = "India" },
        new RegionData { Id = "Germany", ParentId = null, Label = "Germany" },

        new RegionData { Id = "USA-California", ParentId = "USA", Label = "California" },
        new RegionData { Id = "USA-Texas", ParentId = "USA", Label = "Texas" },
        new RegionData { Id = "USA-NewYork", ParentId = "USA", Label = "New York" },

        new RegionData { Id = "India-Maharashtra", ParentId = "India", Label = "Maharashtra" },
        new RegionData { Id = "India-TamilNadu", ParentId = "India", Label = "Tamil Nadu" },
        new RegionData { Id = "India-Karnataka", ParentId = "India", Label = "Karnataka" },

        new RegionData { Id = "Germany-Bavaria", ParentId = "Germany", Label = "Bavaria" },
        new RegionData { Id = "Germany-Berlin", ParentId = "Germany", Label = "Berlin" },
        new RegionData { Id = "Germany-Hamburg", ParentId = "Germany", Label = "Hamburg" },

        new RegionData { Id = "USA-California-LosAngeles", ParentId = "USA-California", Label = "Los Angeles", Population = 3898000 },
        new RegionData { Id = "USA-California-SanDiego", ParentId = "USA-California", Label = "San Diego", Population = 1381000 },
        new RegionData { Id = "USA-Texas-Houston", ParentId = "USA-Texas", Label = "Houston", Population = 2304000 },
        new RegionData { Id = "USA-Texas-Dallas", ParentId = "USA-Texas", Label = "Dallas", Population = 1304000 },
        new RegionData { Id = "USA-NewYork-NewYorkCity", ParentId = "USA-NewYork", Label = "New York City", Population = 8336000 },

        new RegionData { Id = "India-Maharashtra-Mumbai", ParentId = "India-Maharashtra", Label = "Mumbai", Population = 12440000 },
        new RegionData { Id = "India-Maharashtra-Pune", ParentId = "India-Maharashtra", Label = "Pune", Population = 3120000 },
        new RegionData { Id = "India-TamilNadu-Chennai", ParentId = "India-TamilNadu", Label = "Chennai", Population = 4646000 },
        new RegionData { Id = "India-Karnataka-Bengaluru", ParentId = "India-Karnataka", Label = "Bengaluru", Population = 8443000 },

        new RegionData { Id = "Germany-Bavaria-Munich", ParentId = "Germany-Bavaria", Label = "Munich", Population = 1488000 },
        new RegionData { Id = "Germany-Bavaria-Nuremberg", ParentId = "Germany-Bavaria", Label = "Nuremberg", Population = 515000 },
        new RegionData { Id = "Germany-Berlin-BerlinCity", ParentId = "Germany-Berlin", Label = "Berlin", Population = 3664000 },
        new RegionData { Id = "Germany-Hamburg-HamburgCity", ParentId = "Germany-Hamburg", Label = "Hamburg", Population = 1899000 }
    };

    private void OnTooltipRender(SunburstTooltipRenderingEventArgs<RegionData> args)
    {
        args.HeaderText = "Region";
        args.Text = $"{args.Point.Label}: {args.Point.Value:N0}";
        args.Fill = "#424242";
        args.Opacity = 1;
    }
}

```

{% previewsample "https://blazorplayground.syncfusion.com/embed/hXBdMBriMwLiguao?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Sunburst Chart TooltipRendering event](images/events/sunburst-chart-tooltip-rendering.webp)" %}

## SunburstTooltipRenderingEventArgs properties

[SunburstTooltipRenderingEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTooltipRenderingEventArgs-1.html) is supplied to the [TooltipRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_TooltipRendering) callback and exposes the following fields:

| Property | Type | Description |
|---|---|---|
| [EventName](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTooltipRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstTooltipRenderingEventArgs_1_EventName) | `string` | Returns the literal `"TooltipRendering"`. Set by the chart — do not mutate. |
| [Cancel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTooltipRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstTooltipRenderingEventArgs_1_Cancel) | `bool` | Set to `true` to prevent the tooltip from being displayed. The default value is `false`. |
| [Text](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTooltipRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstTooltipRenderingEventArgs_1_Text) | `string` | The body text of the tooltip. Mutate to override. |
| [HeaderText](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTooltipRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstTooltipRenderingEventArgs_1_HeaderText) | `string` | The header text of the tooltip. Mutate to override. |
| [Fill](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTooltipRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstTooltipRenderingEventArgs_1_Fill) | `string` | The background fill color of the tooltip. Mutate to override. The default value is `string.Empty`, which uses the theme-defined tooltip background. |
| [Opacity](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTooltipRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstTooltipRenderingEventArgs_1_Opacity) | `double` | The opacity of the tooltip, between `0` and `1`. The default value is `0.75`. |
| [Font](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTooltipRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstTooltipRenderingEventArgs_1_Font) | [SunburstFontModel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstFontModel.html) | The font style applied to the tooltip body text. Mutate fields to override. |
| [HeaderFont](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTooltipRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstTooltipRenderingEventArgs_1_HeaderFont) | SunburstFontModel | The font style applied to the tooltip header line. Mutate fields to override. |
| [HeaderLineColor](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTooltipRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstTooltipRenderingEventArgs_1_HeaderLineColor) | `string` | The color of the separator line drawn between the header and body when [SunburstTooltipSettings.ShowHeaderLine](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTooltipSettings.html#Syncfusion_Blazor_Charts_SunburstTooltipSettings_ShowHeaderLine) is true. The default value is `string.Empty`. |
| [Point](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTooltipRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstTooltipRenderingEventArgs_1_Point) | [SunburstPointInfo](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstPointInfo.html) | Information about the data point under the cursor. Exposes [Label](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstPointInfo.html#Syncfusion_Blazor_Charts_SunburstPointInfo_Label) and [Value](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstPointInfo.html#Syncfusion_Blazor_Charts_SunburstPointInfo_Value). Set by the chart — do not reassign. |
| [Source](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTooltipRenderingEventArgs-1.html#Syncfusion_Blazor_Charts_SunburstTooltipRenderingEventArgs_1_Source) | `TItem` | Gets the original data item associated with the tooltip. |

## Loaded

The [Loaded](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Loaded) event fires once after the Sunburst chart has been initialized and rendered. It is the right place to run post-load configuration or toast the user that the chart is ready.

```cshtml

@using Syncfusion.Blazor.Charts

<SfSunburstChart TItem="RegionData"
                 Title="Population by Region"
                 DataSource="@Regions"
                 IdMemberPath="@nameof(RegionData.Id)"
                 ParentIdMemberPath="@nameof(RegionData.ParentId)"
                 LabelMemberPath="@nameof(RegionData.Label)"
                 ValueMemberPath="@nameof(RegionData.Population)"
                 Loaded="@OnLoaded"
                 Width="100%" Height="600px">
</SfSunburstChart>

@code {
    public class RegionData
    {
        public string Id { get; set; } = string.Empty;
        public string? ParentId { get; set; }
        public string Label { get; set; } = string.Empty;
        public double Population { get; set; }
    }

    public List<RegionData> Regions = new List<RegionData>
    {
        new RegionData { Id = "USA", ParentId = null, Label = "USA" },
        new RegionData { Id = "India", ParentId = null, Label = "India" },
        new RegionData { Id = "Germany", ParentId = null, Label = "Germany" },

        new RegionData { Id = "USA-California", ParentId = "USA", Label = "California" },
        new RegionData { Id = "USA-Texas", ParentId = "USA", Label = "Texas" },
        new RegionData { Id = "USA-NewYork", ParentId = "USA", Label = "New York" },

        new RegionData { Id = "India-Maharashtra", ParentId = "India", Label = "Maharashtra" },
        new RegionData { Id = "India-TamilNadu", ParentId = "India", Label = "Tamil Nadu" },
        new RegionData { Id = "India-Karnataka", ParentId = "India", Label = "Karnataka" },

        new RegionData { Id = "Germany-Bavaria", ParentId = "Germany", Label = "Bavaria" },
        new RegionData { Id = "Germany-Berlin", ParentId = "Germany", Label = "Berlin" },
        new RegionData { Id = "Germany-Hamburg", ParentId = "Germany", Label = "Hamburg" },

        new RegionData { Id = "USA-California-LosAngeles", ParentId = "USA-California", Label = "Los Angeles", Population = 3898000 },
        new RegionData { Id = "USA-California-SanDiego", ParentId = "USA-California", Label = "San Diego", Population = 1381000 },
        new RegionData { Id = "USA-Texas-Houston", ParentId = "USA-Texas", Label = "Houston", Population = 2304000 },
        new RegionData { Id = "USA-Texas-Dallas", ParentId = "USA-Texas", Label = "Dallas", Population = 1304000 },
        new RegionData { Id = "USA-NewYork-NewYorkCity", ParentId = "USA-NewYork", Label = "New York City", Population = 8336000 },

        new RegionData { Id = "India-Maharashtra-Mumbai", ParentId = "India-Maharashtra", Label = "Mumbai", Population = 12440000 },
        new RegionData { Id = "India-Maharashtra-Pune", ParentId = "India-Maharashtra", Label = "Pune", Population = 3120000 },
        new RegionData { Id = "India-TamilNadu-Chennai", ParentId = "India-TamilNadu", Label = "Chennai", Population = 4646000 },
        new RegionData { Id = "India-Karnataka-Bengaluru", ParentId = "India-Karnataka", Label = "Bengaluru", Population = 8443000 },

        new RegionData { Id = "Germany-Bavaria-Munich", ParentId = "Germany-Bavaria", Label = "Munich", Population = 1488000 },
        new RegionData { Id = "Germany-Bavaria-Nuremberg", ParentId = "Germany-Bavaria", Label = "Nuremberg", Population = 515000 },
        new RegionData { Id = "Germany-Berlin-BerlinCity", ParentId = "Germany-Berlin", Label = "Berlin", Population = 3664000 },
        new RegionData { Id = "Germany-Hamburg-HamburgCity", ParentId = "Germany-Hamburg", Label = "Hamburg", Population = 1899000 }
    };

    private void OnLoaded(SunburstLoadedEventArgs args)
    {
        // Post-load logic.
    }
}

```

{% previewsample "https://blazorplayground.syncfusion.com/embed/VjBHiBBsFpGwxzNl?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Sunburst Chart Loaded event](images/events/sunburst-chart-loaded.webp)" %}

## SunburstLoadedEventArgs properties

[SunburstLoadedEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstLoadedEventArgs.html) is supplied to the [Loaded](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Loaded) callback and exposes the following field:

| Property | Type | Description |
|---|---|---|
| [EventName](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstLoadedEventArgs.html#Syncfusion_Blazor_Charts_SunburstLoadedEventArgs_EventName) | `string` | Returns the literal `Loaded`. Read-only. |

## PrintCompleted and exporting hooks

The Blazor Sunburst Chart exposes synchronous `Action` callbacks for the print and export workflows initiated by [PrintAsync](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_PrintAsync) and [ExportAsync](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_ExportAsync_Syncfusion_Blazor_Charts_ExportType_System_String_System_Nullable_Syncfusion_PdfExport_PdfPageOrientation__System_Boolean_System_Boolean_). They are not `EventCallback` instances because they are invoked by internal orchestration rather than by a user gesture.

* [PrintCompleted](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_PrintCompleted) (`Action`) – Fires after the chart's print workflow has been submitted to the browser.
* [Exporting](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Exporting) (`Action<ChartExportEventArgs>`) – Fires before an export is performed. Use `Cancel = true` to skip the export, or override [Width](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartExportEventArgs.html#Syncfusion_Blazor_Charts_ChartExportEventArgs_Width), [Height](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartExportEventArgs.html#Syncfusion_Blazor_Charts_ChartExportEventArgs_Height), or the in-progress [Workbook](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartExportEventArgs.html#Syncfusion_Blazor_Charts_ChartExportEventArgs_Workbook) for visual / data exports.
* [ExportCompleted](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_ExportCompleted) (`Action<ExportEventArgs>`) – Fires after the export completes. Receives the resulting `DataUrl` when ExportAsync was called with `allowDownload = false`.

```cshtml

@using Syncfusion.Blazor.Charts

<SfSunburstChart TItem="RegionData"
                 Title="Population by Region"
                 DataSource="@Regions"
                 IdMemberPath="@nameof(RegionData.Id)"
                 ParentIdMemberPath="@nameof(RegionData.ParentId)"
                 LabelMemberPath="@nameof(RegionData.Label)"
                 ValueMemberPath="@nameof(RegionData.Population)"
                 Exporting="@OnExporting"
                 ExportCompleted="@OnExportCompleted"
                 @ref="Sunburst"
                 Width="100%" Height="600px">
</SfSunburstChart>

<button @onclick="ExportSunburst">Export PNG</button>

@code {
    private SfSunburstChart<RegionData>? Sunburst;

    public class RegionData
    {
        public string Id { get; set; } = string.Empty;
        public string? ParentId { get; set; }
        public string Label { get; set; } = string.Empty;
        public double Population { get; set; }
    }

    public List<RegionData> Regions = new List<RegionData>
    {
        new RegionData { Id = "USA", ParentId = null, Label = "USA" },
        new RegionData { Id = "India", ParentId = null, Label = "India" },
        new RegionData { Id = "Germany", ParentId = null, Label = "Germany" },

        new RegionData { Id = "USA-California", ParentId = "USA", Label = "California" },
        new RegionData { Id = "USA-Texas", ParentId = "USA", Label = "Texas" },
        new RegionData { Id = "USA-NewYork", ParentId = "USA", Label = "New York" },

        new RegionData { Id = "India-Maharashtra", ParentId = "India", Label = "Maharashtra" },
        new RegionData { Id = "India-TamilNadu", ParentId = "India", Label = "Tamil Nadu" },
        new RegionData { Id = "India-Karnataka", ParentId = "India", Label = "Karnataka" },

        new RegionData { Id = "Germany-Bavaria", ParentId = "Germany", Label = "Bavaria" },
        new RegionData { Id = "Germany-Berlin", ParentId = "Germany", Label = "Berlin" },
        new RegionData { Id = "Germany-Hamburg", ParentId = "Germany", Label = "Hamburg" },

        new RegionData { Id = "USA-California-LosAngeles", ParentId = "USA-California", Label = "Los Angeles", Population = 3898000 },
        new RegionData { Id = "USA-California-SanDiego", ParentId = "USA-California", Label = "San Diego", Population = 1381000 },
        new RegionData { Id = "USA-Texas-Houston", ParentId = "USA-Texas", Label = "Houston", Population = 2304000 },
        new RegionData { Id = "USA-Texas-Dallas", ParentId = "USA-Texas", Label = "Dallas", Population = 1304000 },
        new RegionData { Id = "USA-NewYork-NewYorkCity", ParentId = "USA-NewYork", Label = "New York City", Population = 8336000 },

        new RegionData { Id = "India-Maharashtra-Mumbai", ParentId = "India-Maharashtra", Label = "Mumbai", Population = 12440000 },
        new RegionData { Id = "India-Maharashtra-Pune", ParentId = "India-Maharashtra", Label = "Pune", Population = 3120000 },
        new RegionData { Id = "India-TamilNadu-Chennai", ParentId = "India-TamilNadu", Label = "Chennai", Population = 4646000 },
        new RegionData { Id = "India-Karnataka-Bengaluru", ParentId = "India-Karnataka", Label = "Bengaluru", Population = 8443000 },

        new RegionData { Id = "Germany-Bavaria-Munich", ParentId = "Germany-Bavaria", Label = "Munich", Population = 1488000 },
        new RegionData { Id = "Germany-Bavaria-Nuremberg", ParentId = "Germany-Bavaria", Label = "Nuremberg", Population = 515000 },
        new RegionData { Id = "Germany-Berlin-BerlinCity", ParentId = "Germany-Berlin", Label = "Berlin", Population = 3664000 },
        new RegionData { Id = "Germany-Hamburg-HamburgCity", ParentId = "Germany-Hamburg", Label = "Hamburg", Population = 1899000 }
    };

    private async Task ExportSunburst()
    {
        await Sunburst!.ExportAsync(ExportType.PNG, "SunburstChart");
    }

    private void OnExporting(ChartExportEventArgs args)
    {
        // Adjust the captured canvas dimensions before the export runs.
        args.Width = 1024;
        args.Height = 768;
    }

    private void OnExportCompleted(ExportEventArgs args)
    {
        // args.DataUrl contains the exported image as a data URL when allowDownload is false.
    }
}

```

{% previewsample "https://blazorplayground.syncfusion.com/embed/BjrHihrCjLeYvyNp?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Sunburst Chart ExportCompleted event](images/events/sunburst-chart-export-completed.webp)" %}

## SfSunburstChart event callbacks

The following tables list the callbacks exposed by the [SfSunburstChart](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html)  component, the event arguments they receive, and the default EventName value.

### Interaction events

| Event | EventArgs | EventName | Cancelable |
|---|---|---|---|
| [Loaded](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Loaded) | [SunburstLoadedEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstLoadedEventArgs.html) | Loaded | No |
| [PointClick](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_PointClick) | [SunburstPointClickEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstPointClickEventArgs-1.html) | PointClick | No |
| [LegendClick](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_LegendClick) | [SunburstLegendClickEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstLegendClickEventArgs-1.html) | LegendClick | Yes |
| [SelectionChanged](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_SelectionChanged) | [SunburstSelectionChangedEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSelectionChangedEventArgs-1.html) | SelectionChanged | No |
| [DrillDownStarting](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_DrillDownStarting) | [SunburstDrillStartingEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDrillStartingEventArgs-1.html) | DrillDownStarting | Yes |
| [DrillDownCompleted](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_DrillDownCompleted) | [SunburstDrillEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDrillEventArgs-1.html) | DrillDownCompleted | No |
| [DrillUpStarting](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_DrillUpStarting) | [SunburstDrillStartingEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDrillStartingEventArgs-1.html) | DrillUpStarting | Yes |
| [DrillUpCompleted](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_DrillUpCompleted) | [SunburstDrillEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDrillEventArgs-1.html) | DrillUpCompleted | No |
| [PrintCompleted](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_PrintCompleted) | `Action` (no args) | n/a | No |

### Rendering events

| Event | EventArgs | EventName | Cancelable |
|---|---|---|---|
| [LegendItemRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_LegendItemRendering) | [SunburstLegendItemRenderingEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstLegendItemRenderingEventArgs-1.html) | LegendItemRendering | Yes |
| [DataLabelRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_DataLabelRendering) | [SunburstDataLabelRenderingEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstDataLabelRenderingEventArgs-1.html) | DataLabelRendering | Yes |
| [SegmentRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_SegmentRendering) | [SunburstSegmentRenderingEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSegmentRenderingEventArgs-1.html) | SegmentRendering | Yes |
| [TooltipRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_TooltipRendering) | [SunburstTooltipRenderingEventArgs<TItem>](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTooltipRenderingEventArgs-1.html) | TooltipRendering | Yes |

### Export hooks

| Event | EventArgs | Cancelable |
|---|---|---|
| [Exporting](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Exporting) | `ChartExportEventArgs` | Yes |
| [ExportCompleted](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_ExportCompleted) | `ExportEventArgs` | No |

N> `Action` callbacks ([LegendItemRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_LegendItemRendering), [DataLabelRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_DataLabelRendering), [SegmentRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_SegmentRendering), [TooltipRendering](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_TooltipRendering), Exporting, ExportCompleted, [PrintCompleted](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_PrintCompleted)) are invoked synchronously by the chart. `EventCallback` callbacks ([Loaded](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Loaded), [PointClick](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_PointClick), [LegendClick](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_LegendClick), [SelectionChanged](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_SelectionChanged), [DrillDownStarting](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_DrillDownStarting), [DrillDownCompleted](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_DrillDownCompleted), [DrillUpStarting](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_DrillUpStarting), [DrillUpCompleted](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_DrillUpCompleted)) support Blazor's asynchronous dispatch and can be used with `async` / `await`.

## See also

* [Drill](./drill-down)
* [Tooltip](./tooltip)
* [Selection](./selection)
* [Highlight](./highlight)
* [Data Label](./data-label)
* [Legend](./legend)
