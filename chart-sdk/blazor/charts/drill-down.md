---
layout: post
title: Blazor Charts Drill Down | Syncfusion®
description: Learn how to enable drill-down navigation and customize breadcrumbs in Syncfusion Blazor Charts using ChartDrillSettings, ChartBreadcrumbSettings, and ChartSeriesDescriptor.
platform: chart-sdk
control: Charts
documentation: ug
keywords: Blazor Charts drill, Blazor Charts drill-down, ChartDrillSettings, ChartBreadcrumbSettings, ChartSeriesDescriptor, DrillDownField, breadcrumbs
appliesto: UI Component Suite, Chart SDK
---

# Blazor Charts Drill Down

The drill-down feature allows users to click a data point on `SfChart` and replace the current series with a deeper view of that point's data. Each drillable data item exposes a `ChartSeriesDescriptor` through the property named in `ChartSeries.DrillDownField`. The chart manages the navigation trail and renders a breadcrumb so users can return to any previous level.

The drill-down functionality of the Blazor Chart can be enabled and customized using the `ChartDrillSettings` child component.

N> **Default behavior:** Drill-down is disabled by default because the default value of `Enable` is `false`. When `ChartDrillSettings.Enable` is `true`, `ChartBreadcrumbSettings.Visible` is `true` by default, and breadcrumbs are displayed only when the chart is currently drilled into a level. While drill-down is enabled, `SelectionMode` is treated as `None` so point clicks trigger drill navigation instead of selection. Toggling `ChartDrillSettings.Enable` preserves the current trail.

## Enable drill-down

Set the `Enable` property of `ChartDrillSettings` to `true` to enable drill-down navigation, and set `DrillDownField` on `ChartSeries` to the property on your data item that returns a `ChartSeriesDescriptor`.

Users drill down by clicking a data point whose `ChartSeriesDescriptor` has a non-null `DataSource`. Clicking a breadcrumb item drills up to that level, and clicking the root crumb returns to the root data source. Legend clicks and axis-label clicks never trigger a drill. From the keyboard, pressing `Enter` on a drillable point drills down, and pressing `Enter` or `Space` on a focused breadcrumb crumb drills up to that level.

```cshtml
@using Syncfusion.Blazor.Charts

<SfChart Title="Top Populated Continents of 2025"
         Width="100%"
         Height="520px">
    <ChartPrimaryXAxis ValueType="Syncfusion.Blazor.Charts.ValueType.Category" />
    <ChartPrimaryYAxis Title="Population" />
    <ChartDrillSettings Enable="true" />
    <ChartSeriesCollection>
        <ChartSeries DataSource="@DataSource"
                     XName="Location"
                     YName="Population"
                     DrillDownField="Details"
                     Name="Population"
                     Type="ChartSeriesType.Column" />
    </ChartSeriesCollection>
</SfChart>

@code {
    public class PopulationData
    {
        public string Location { get; set; } = string.Empty;
        public double Population { get; set; }
        public ChartSeriesDescriptor? Details { get; set; }
    }

    private static ChartSeriesDescriptor Countries(string region, params PopulationData[] data) => new()
    {
        Name = $"Top Populated Countries of {region} - 2025",
        Type = ChartSeriesType.Column,
        XName = nameof(PopulationData.Location),
        YName = nameof(PopulationData.Population),
        DataSource = data
    };

    public List<PopulationData> DataSource { get; set; } = new()
    {
        new PopulationData
        {
            Location = "Asia",
            Population = 4849336830,
            Details = Countries("Asia",
                new PopulationData { Location = "China", Population = 1416096094 },
                new PopulationData { Location = "India", Population = 1463865525 },
                new PopulationData { Location = "Indonesia", Population = 285721236 },
                new PopulationData { Location = "Pakistan", Population = 240485658 },
                new PopulationData { Location = "Bangladesh", Population = 173674000 },
                new PopulationData { Location = "Japan", Population = 125214000 })
        },
        new PopulationData
        {
            Location = "Africa",
            Population = 1567367367,
            Details = Countries("Africa",
                new PopulationData { Location = "Nigeria", Population = 223804632 },
                new PopulationData { Location = "Ethiopia", Population = 126527060 },
                new PopulationData { Location = "Egypt", Population = 113733760 },
                new PopulationData { Location = "Tanzania", Population = 68260196 },
                new PopulationData { Location = "South Africa", Population = 60041463 })
        },
        new PopulationData
        {
            Location = "Europe",
            Population = 744010306,
            Details = Countries("Europe",
                new PopulationData { Location = "Russia", Population = 143400000 },
                new PopulationData { Location = "Germany", Population = 84171726 },
                new PopulationData { Location = "United Kingdom", Population = 67508979 },
                new PopulationData { Location = "France", Population = 65488764 },
                new PopulationData { Location = "Italy", Population = 59037422 })
        },
        new PopulationData
        {
            Location = "North America",
            Population = 1058663026,
            Details = Countries("North America",
                new PopulationData { Location = "United States", Population = 339996563 },
                new PopulationData { Location = "Mexico", Population = 127504125 },
                new PopulationData { Location = "Canada", Population = 39047872 })
        },
        new PopulationData
        {
            Location = "Oceania",
            Population = 46867762,
            Details = Countries("Oceania",
                new PopulationData { Location = "Australia", Population = 26784599 },
                new PopulationData { Location = "Papua New Guinea", Population = 9594300 },
                new PopulationData { Location = "New Zealand", Population = 5122600 })
        }
    };
}
```

N> Drill-down is available only for data points whose `DrillDownField` returns a `ChartSeriesDescriptor` with a non-null `DataSource`. Clicking a leaf point does not change the current drill level. To build multi-level drill paths, set `DrillDownField` on `ChartSeriesDescriptor` to the property on its child items that holds the next `ChartSeriesDescriptor`.

## Show breadcrumbs

Breadcrumbs display the current drill path when the chart is drilled into a level. Each breadcrumb item represents a level in the trail and can be clicked to navigate back to that level.

Set the `Visible` property of `ChartBreadcrumbSettings` to `true` to display breadcrumbs. The default value of this property is `true`. When `Visible` is `false`, the breadcrumb is hidden, but the drill trail is still maintained so `DrillUpAsync` and `ResetDrillDownLevelAsync` continue to work.

```cshtml
@using Syncfusion.Blazor.Charts

<SfChart @ref="chart"
         Title="Top Populated Continents of 2025"
         Width="100%"
         Height="520px">
    <ChartPrimaryXAxis ValueType="Syncfusion.Blazor.Charts.ValueType.Category" />
    <ChartPrimaryYAxis Title="Population" />
    <ChartDrillSettings Enable="true">
        <ChartBreadcrumbSettings Visible="true" />
    </ChartDrillSettings>
    <ChartSeriesCollection>
        <ChartSeries DataSource="@DataSource"
                     XName="Location"
                     YName="Population"
                     DrillDownField="Details"
                     Name="Population"
                     Type="ChartSeriesType.Column" />
    </ChartSeriesCollection>
</SfChart>

<button class="btn btn-primary" @onclick="() => chart!.DrillUpAsync()">Up</button>
<button class="btn btn-secondary" @onclick="() => chart!.ResetDrillDownLevelAsync()">Reset</button>

@code {
    private SfChart? chart;

    public class PopulationData
    {
        public string Location { get; set; } = string.Empty;
        public double Population { get; set; }
        public ChartSeriesDescriptor? Details { get; set; }
    }

    private static ChartSeriesDescriptor Countries(string region, params PopulationData[] data) => new()
    {
        Name = $"Top Populated Countries of {region} - 2025",
        Type = ChartSeriesType.Column,
        XName = nameof(PopulationData.Location),
        YName = nameof(PopulationData.Population),
        DataSource = data
    };

    public List<PopulationData> DataSource { get; set; } = new()
    {
        new PopulationData
        {
            Location = "Asia",
            Population = 4849336830,
            Details = Countries("Asia",
                new PopulationData { Location = "China", Population = 1416096094 },
                new PopulationData { Location = "India", Population = 1463865525 },
                new PopulationData { Location = "Indonesia", Population = 285721236 })
        },
        new PopulationData
        {
            Location = "Europe",
            Population = 744010306,
            Details = Countries("Europe",
                new PopulationData { Location = "Russia", Population = 143400000 },
                new PopulationData { Location = "Germany", Population = 84171726 },
                new PopulationData { Location = "United Kingdom", Population = 67508979 })
        }
    };
}
```

N> Breadcrumbs are displayed only after the chart is drilled into a level. Use `SfChart.DrillUpAsync(int? level = null)` to move up one level or jump to a specific zero-based level, and `SfChart.ResetDrillDownLevelAsync()` to return to the root data source.

## Customization

The appearance, position, and accessibility of breadcrumb navigation can be customized using `ChartDrillSettings`, `ChartBreadcrumbSettings`, and `ChartBreadcrumbTextStyle`.

### ChartDrillSettings properties

Configure drill-down behavior using `ChartDrillSettings`:

* `Enable`: Enables or disables drill-down navigation. The default value is `false`.

### ChartBreadcrumbSettings properties

Customize the appearance, layout, and accessibility of breadcrumbs using `ChartBreadcrumbSettings`:

* `Visible`: Specifies whether the built-in breadcrumb is rendered while the chart is drilled into a level. The default value is `true`.
* `HorizontalAlignment`: Specifies the horizontal alignment of the breadcrumb. The supported values are `Left`, `Center`, and `Right`. The default value is `Left`.
* `VerticalAlignment`: Specifies the vertical alignment of the breadcrumb. The supported values are `Top` and `Bottom`. The default value is `Top`.
* `RootText`: Specifies the label of the root crumb. The default value is `Home`.
* `Separator`: Specifies the separator displayed between breadcrumb items. The default value is `/`.
* `SeparatorPadding`: Specifies the spacing in pixels on each side of the separator. The default value is `5`.
* `SeparatorColor`: Specifies the CSS color of the breadcrumb separator. When unset, the active theme provides the fallback value.
* `Format`: Specifies the format used to compose each crumb label. Use `${value}` to insert the level label.
* `CollapseMode`: Specifies how the breadcrumb behaves when it overflows the chart width. The supported values are `Auto` (collapses middle crumbs into an ellipsis), `Wrap` (wraps onto additional lines), and `None` (single line). The default value is `Auto`.
* `AccessibilityDescription`: Specifies the `aria-label` value for each breadcrumb item. The default value is `string.Empty`.
* `AccessibilityRole`: Specifies the ARIA role applied to each breadcrumb item. The default value is `button`.
* `Focusable`: Specifies whether breadcrumb items can receive keyboard focus. The default value is `true`.

Use `ChartBreadcrumbTextStyle` inside `ChartBreadcrumbSettings` to customize crumb typography:

* `Size`: Specifies the CSS font size of the breadcrumb text. When unset, the active theme provides the fallback value.
* `FontFamily`: Specifies the CSS font family of the breadcrumb text. When unset, the active theme provides the fallback value.
* `FontWeight`: Specifies the CSS font weight of the breadcrumb text. When unset, the active theme provides the fallback value.
* `FontStyle`: Specifies the CSS font style of the breadcrumb text. When unset, the active theme provides the fallback value.
* `Color`: Specifies the CSS color of the breadcrumb text. When unset, the active theme provides the fallback value.

The following example positions the breadcrumbs at the top center of the chart and customizes their text and separator appearance.

```cshtml
@using Syncfusion.Blazor.Charts

<SfChart Title="Top Populated Continents of 2025"
         Width="100%"
         Height="520px">
    <ChartPrimaryXAxis ValueType="Syncfusion.Blazor.Charts.ValueType.Category" />
    <ChartPrimaryYAxis Title="Population" />
    <ChartDrillSettings Enable="true">
        <ChartBreadcrumbSettings Visible="true"
                                 RootText="Go to Population Overview"
                                 Separator="&#8250;"
                                 SeparatorPadding="14"
                                 SeparatorColor="#f59e0b"
                                 HorizontalAlignment="BreadcrumbHorizontalAlignment.Center"
                                 VerticalAlignment="BreadcrumbVerticalAlignment.Top"
                                 CollapseMode="BreadcrumbCollapseMode.Auto"
                                 AccessibilityDescription="Drill-down navigation"
                                 AccessibilityRole="button"
                                 Focusable="true">
            <ChartBreadcrumbTextStyle Size="15px"
                                      FontWeight="700"
                                      Color="#4f46e5"
                                      FontStyle="Normal"
                                      FontFamily="Roboto" />
        </ChartBreadcrumbSettings>
    </ChartDrillSettings>
    <ChartSeriesCollection>
        <ChartSeries DataSource="@DataSource"
                     XName="Location"
                     YName="Population"
                     DrillDownField="Details"
                     Name="Population"
                     Type="ChartSeriesType.Column" />
    </ChartSeriesCollection>
</SfChart>

@code {
    public class PopulationData
    {
        public string Location { get; set; } = string.Empty;
        public double Population { get; set; }
        public ChartSeriesDescriptor? Details { get; set; }
    }

    private static ChartSeriesDescriptor Countries(string region, params PopulationData[] data) => new()
    {
        Name = $"Top Populated Countries of {region} - 2025",
        Type = ChartSeriesType.Column,
        XName = nameof(PopulationData.Location),
        YName = nameof(PopulationData.Population),
        DataSource = data
    };

    public List<PopulationData> DataSource { get; set; } = new()
    {
        new PopulationData
        {
            Location = "Asia",
            Population = 4849336830,
            Details = Countries("Asia",
                new PopulationData { Location = "China", Population = 1416096094 },
                new PopulationData { Location = "India", Population = 1463865525 },
                new PopulationData { Location = "Indonesia", Population = 285721236 })
        },
        new PopulationData
        {
            Location = "Europe",
            Population = 744010306,
            Details = Countries("Europe",
                new PopulationData { Location = "Russia", Population = 143400000 },
                new PopulationData { Location = "Germany", Population = 84171726 },
                new PopulationData { Location = "United Kingdom", Population = 67508979 })
        }
    };
}
```

N> Use the `OnDrillDownStarting` and `OnDrillUpStarting` events to execute custom logic or cancel a drill operation before navigation. Use the `OnDrillDownCompleted` and `OnDrillUpCompleted` events to respond after the drill operation is completed. For more information, refer to the [Events](./events) page.

## See also

* [Events](./events)
* [Selection](./selection)
* [Tooltip](./tooltip)
* [Chart Appearance](./chart-appearance)
