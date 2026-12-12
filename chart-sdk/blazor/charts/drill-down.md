---
layout: post
title: Blazor Charts Drill Down Examples | Syncfusion®
description: Learn how to enable and customize drill-down navigation in Syncfusion Blazor Charts using ChartDrillSettings, ChartSeriesDescriptor, and ChartBreadcrumbSettings.
platform: chart-sdk
control: Charts
documentation: ug
appliesto: UI Component Suite, Chart SDK
---

<!-- markdownlint-disable MD036 -->

# Blazor Charts Drill Down

Drill down lets users click a data point on `SfChart` to replace the current series with a deeper view of that point's data. Each drillable data item exposes a `ChartSeriesDescriptor` through the property named in `ChartSeries.DrillDownField`. The chart manages the navigation trail and renders a breadcrumb so users can return to any previous level.

When `ChartDrillSettings.Enable` is `true`, clicking a drillable point replaces the series with the descriptor's `DataSource`, `Type`, `XName`, and `YName`, refreshes the chart once, and adds the level to the trail. Data items without a descriptor or with a `null` `DataSource` act as leaf points and do not drill. Legend clicks and axis-label clicks never trigger a drill.

N> While drill down is enabled, `SelectionMode` is treated as `None` so point clicks trigger drill navigation instead of selection. Toggling `ChartDrillSettings.Enable` preserves the current trail.

## Enable drill down

To enable drill down, add `ChartDrillSettings` inside `SfChart` with `Enable` set to `true`, and set `DrillDownField` on `ChartSeries` to the property on your data model that returns a `ChartSeriesDescriptor`.

```cshtml

@using Syncfusion.Blazor.Charts

<SfChart @ref="chart"
         Title="Top Populated Continents of 2025"
         SubTitle="A Look at Population Rankings and Trends in 2025"
         Width="100%"
         Height="520px"
         Palettes="@Palettes"
         EnableAnimation="true"
         UseGroupingSeparator="true"
         Theme="Syncfusion.Blazor.Theme.Bootstrap5">
    <ChartEvents OnDrillDownStarting="OnDrillDownStarting"
                 OnDrillDownCompleted="OnDrillDownCompleted"
                 OnDrillUpStarting="OnDrillUpStarting"
                 OnDrillUpCompleted="OnDrillUpCompleted" />
    <ChartPrimaryXAxis ValueType="Syncfusion.Blazor.Charts.ValueType.Category"
                       Interval="1"
                       LabelIntersectAction="Syncfusion.Blazor.Charts.LabelIntersectAction.Rotate45" />
    <ChartPrimaryYAxis Title="Population" />
    <ChartDrillSettings Enable="true">
        <ChartBreadcrumbSettings Visible="true"
                                 RootText="Go to Population Overview"
                                 Separator="&#8250;"
                                 SeparatorPadding="14"
                                 SeparatorColor="#f59e0b"
                                 HorizontalAlignment="BreadcrumbHorizontalAlignment.Center">
            <ChartBreadcrumbTextStyle Size="15px"
                                      FontWeight="700"
                                      Color="#4f46e5"
                                      FontStyle="Normal"
                                      FontFamily="Roboto" />
        </ChartBreadcrumbSettings>
    </ChartDrillSettings>
    <ChartTooltipSettings Enable="true"
                          Header="<b>Population - 2025</b>"
                          Format="${point.x}: <b>${point.y}</b>" />
    <ChartLegendSettings Visible="true" Position="LegendPosition.Bottom" />
    <ChartSeriesCollection>
        <ChartSeries DataSource="@DataSource"
                     XName="Location"
                     YName="Population"
                     DrillDownField="Details"
                     Name="Population"
                     Type="ChartSeriesType.Column"
                     ColumnWidth="0.6"
                     Opacity="0.95">
            <ChartMarker>
                <ChartDataLabel Visible="true" Position="LabelPosition.Outer" />
            </ChartMarker>
        </ChartSeries>
    </ChartSeriesCollection>
</SfChart>

<button class="btn btn-primary" @onclick="Reset">Reset Drill Down</button>

@code {
    private SfChart chart = null!;
    private readonly string[] Palettes = { "#6366f1", "#06b6d4", "#f59e0b", "#10b981", "#ec4899" };

    private Task Reset() => chart.ResetDrillDownLevelAsync();

    private static ChartSeriesDescriptor Countries(string region, params PopulationData[] data) => new()
    {
        Name = $"Top Populated Countries of {region} - 2025",
        Type = ChartSeriesType.Column,
        YName = nameof(PopulationData.Population),
        XName = nameof(PopulationData.Location),
        DataSource = data
    };

    public List<PopulationData> DataSource { get; set; } = new()
    {
        new PopulationData { Location = "Asia", Population = 4849336830, Details = Countries("Asia",
            new PopulationData { Location = "China", Population = 1416096094 },
            new PopulationData { Location = "India", Population = 1463865525 },
            new PopulationData { Location = "Indonesia", Population = 285721236 },
            new PopulationData { Location = "Pakistan", Population = 240485658 },
            new PopulationData { Location = "Bangladesh", Population = 173674000 },
            new PopulationData { Location = "Japan", Population = 125214000 }) },
        new PopulationData { Location = "Africa", Population = 1567367367, Details = Countries("Africa",
            new PopulationData { Location = "Nigeria", Population = 223804632 },
            new PopulationData { Location = "Ethiopia", Population = 126527060 },
            new PopulationData { Location = "Egypt", Population = 113733760 },
            new PopulationData { Location = "Tanzania", Population = 68260196 },
            new PopulationData { Location = "South Africa", Population = 60041463 }) },
        new PopulationData { Location = "Europe", Population = 744010306, Details = Countries("Europe",
            new PopulationData { Location = "Russia", Population = 143400000 },
            new PopulationData { Location = "Germany", Population = 84171726 },
            new PopulationData { Location = "United Kingdom", Population = 67508979 },
            new PopulationData { Location = "France", Population = 65488764 },
            new PopulationData { Location = "Italy", Population = 59037422 }) },
        new PopulationData { Location = "North America", Population = 1058663026, Details = Countries("North America",
            new PopulationData { Location = "United States", Population = 339996563 },
            new PopulationData { Location = "Mexico", Population = 127504125 },
            new PopulationData { Location = "Canada", Population = 39047872 }) },
        new PopulationData { Location = "Oceania", Population = 46867762, Details = Countries("Oceania",
            new PopulationData { Location = "Australia", Population = 26784599 },
            new PopulationData { Location = "Papua New Guinea", Population = 9594300 },
            new PopulationData { Location = "New Zealand", Population = 5122600 }) }
    };

    public class PopulationData
    {
        public string Location { get; set; } = string.Empty;
        public double Population { get; set; }
        public ChartSeriesDescriptor? Details { get; set; }
    }

    private void OnDrillDownStarting(ChartDrillStartingEventArgs args) { }
    private void OnDrillDownCompleted(ChartDrillEventArgs args) { }
    private void OnDrillUpStarting(ChartDrillStartingEventArgs args) { }
    private void OnDrillUpCompleted(ChartDrillEventArgs args) { }
}

```

## Multi-level drill down

To support more than two levels, set `DrillDownField` on each `ChartSeriesDescriptor` to the property on its child items that holds the next `ChartSeriesDescriptor`. Each level can specify its own `Type`, `XName`, `YName`, and `Name`.

## Breadcrumb customization

`ChartBreadcrumbSettings` controls the appearance, layout, and accessibility of the breadcrumb rendered when the drill trail is non-empty.

* `Visible` - Shows or hides the breadcrumb. Default is `true`. When `false`, the drill trail is still maintained for programmatic navigation.
* `RootText` - Sets the root crumb label. Default is `"Home"`.
* `Separator` - Sets the text between crumbs. Default is `"/"`.
* `SeparatorPadding` - Sets the spacing in pixels on each side of the separator. Default is `5`.
* `SeparatorColor` - Sets the CSS color of the separator.
* `Format` - Formats each crumb label using the `${value}` token.
* `HorizontalAlignment` - Aligns the breadcrumb horizontally (`Left`, `Center`, or `Right`). Default is `Left`.
* `VerticalAlignment` - Aligns the breadcrumb vertically (`Top` or `Bottom`). Default is `Top`.
* `CollapseMode` - Controls overflow behavior (`Auto`, `Wrap`, or `None`). Default is `Auto`, which collapses middle crumbs into an ellipsis while keeping the root and active level visible.
* `Focusable` - Controls whether interactive crumbs participate in tab navigation. Default is `true`.
* `AccessibilityDescription` - Sets the `aria-label` value for crumbs.
* `AccessibilityRole` - Sets the ARIA role for crumbs. Default is `"button"`.

Use `ChartBreadcrumbTextStyle` inside `ChartBreadcrumbSettings` to configure `Size`, `FontFamily`, `FontWeight`, `FontStyle`, and `Color`.

## Programmatic navigation

`SfChart` exposes two methods for navigating the drill trail from application code:

* `DrillUpAsync(int? level = null)` - Moves up one level when `level` is `null`, or jumps directly to the specified zero-based `level`.
* `ResetDrillDownLevelAsync()` - Returns the chart to the root data source.

## Drill events

`ChartEvents` provides four callbacks for tracking and canceling drill navigation:

* `OnDrillDownStarting` - Raised before a drill down commits. Receives `ChartDrillStartingEventArgs`; set `Cancel` to `true` to remain at the current level.
* `OnDrillDownCompleted` - Raised after a drill down refreshes the chart. Receives `ChartDrillEventArgs`.
* `OnDrillUpStarting` - Raised before a drill up commits (from a breadcrumb click, `DrillUpAsync`, or `ResetDrillDownLevelAsync`). Receives `ChartDrillStartingEventArgs`; set `Cancel` to `true` to cancel.
* `OnDrillUpCompleted` - Raised after a drill up refreshes the chart. Receives `ChartDrillEventArgs`.
