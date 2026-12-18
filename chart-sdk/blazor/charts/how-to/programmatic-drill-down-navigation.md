---
layout: post
title: Programmatic Drill Down Navigation in Blazor Charts | Syncfusion®
description: Learn how to drill up and reset drill-down levels in Blazor Charts using the DrillUpAsync and ResetDrillDownLevelAsync methods from code.
platform: chart-sdk
control: Charts
documentation: ug
appliesto: UI Component Suite, Chart SDK
---

# How to Navigate Drill Down Programmatically in Blazor Charts

The Blazor Chart supports programmatic navigation between drill-down levels using the [DrillUpAsync](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfChart.html#Syncfusion_Blazor_Charts_SfChart_DrillUpAsync_System_Nullable_System_Int32__) and [ResetDrillDownLevelAsync](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfChart.html#Syncfusion_Blazor_Charts_SfChart_ResetDrillDownLevelAsync) methods. Follow the steps below to navigate between levels from code.

* [DrillUpAsync](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfChart.html#Syncfusion_Blazor_Charts_SfChart_DrillUpAsync_System_Nullable_System_Int32__): Navigates to a previous drill-down level.
* [ResetDrillDownLevelAsync](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfChart.html#Syncfusion_Blazor_Charts_SfChart_ResetDrillDownLevelAsync): Resets the chart to its initial drill-down level.

**Step 1:**

Enable drill-down on the chart and get a reference to it using the `@ref` attribute. For more information, refer to the [Drill Down](../drill-down) page.

```cshtml
<SfChart @ref="chart">
    <ChartDrillSettings Enable="true" />
    <ChartSeriesCollection>
        <ChartSeries DataSource="@SalesData" XName="Region" YName="Sales" DrillDownField="Details" Type="ChartSeriesType.Column">
        </ChartSeries>
    </ChartSeriesCollection>
</SfChart>
```

**Step 2:**

Create buttons that call [DrillUpAsync](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfChart.html#Syncfusion_Blazor_Charts_SfChart_DrillUpAsync_System_Nullable_System_Int32__) and [ResetDrillDownLevelAsync](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfChart.html#Syncfusion_Blazor_Charts_SfChart_ResetDrillDownLevelAsync).

```cshtml
@using Syncfusion.Blazor.Buttons

<SfButton @onclick="async () => await chart!.DrillUpAsync()">Drill Up</SfButton>
<SfButton @onclick="async () => await chart!.ResetDrillDownLevelAsync()">Reset</SfButton>

@code {
    private SfChart? chart;
}
```

The [DrillUpAsync(int? level)](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfChart.html#Syncfusion_Blazor_Charts_SfChart_DrillUpAsync_System_Nullable_System_Int32__) method accepts an optional zero-based `level` parameter.

| Call | Result |
|------|--------|
| `DrillUpAsync()` | Navigates up one level. |
| `DrillUpAsync(0)` | Returns to the root level. |
| `DrillUpAsync(n)` | Returns to level `n`. |

N> Level `0` is the root, and the first drilled level is `1`. [DrillUpAsync](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfChart.html#Syncfusion_Blazor_Charts_SfChart_DrillUpAsync_System_Nullable_System_Int32__) does nothing when drill-down is disabled, the chart is at the root, or `n` is not lower than the current level. [ResetDrillDownLevelAsync](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfChart.html#Syncfusion_Blazor_Charts_SfChart_ResetDrillDownLevelAsync) raises the drill-up events with `ToLevel` set to `0`, and raises no event when the chart is already at the root.

The following example uses Blazor Button components to navigate between drill-down levels programmatically. Click a chart data point to drill down. Click the **Drill Up** button to return to the previous level. Click the **Reset** button to return to the initial chart view.

N> This example requires the [Syncfusion.Blazor.Buttons](https://www.nuget.org/packages/Syncfusion.Blazor.Buttons) NuGet package to be installed in the application.

```cshtml
@using Syncfusion.Blazor.Charts
@using Syncfusion.Blazor.Buttons

<SfChart @ref="chart" Title="Sales by Region" Theme="Syncfusion.Blazor.Theme.Bootstrap5" Width="100%" Height="450px">
    <ChartPrimaryXAxis ValueType="Syncfusion.Blazor.Charts.ValueType.Category" />
    <ChartPrimaryYAxis Title="Sales (in Thousands)" />
    <ChartDrillSettings Enable="true" />
    <ChartLegendSettings Visible="false" />
    <ChartEvents OnPointRender="PointRender" />
    <ChartSeriesCollection>
        <ChartSeries DataSource="@SalesData" XName="Region" YName="Sales" DrillDownField="Details" Name="Sales" Type="ChartSeriesType.Column">
            <ChartCornerRadius TopLeft="5" TopRight="5" />
        </ChartSeries>
    </ChartSeriesCollection>
</SfChart>

<div style="display: flex; gap: 10px; margin-top: 15px;">
    <SfButton CssClass="e-primary" @onclick="async () => await chart!.DrillUpAsync()">Drill Up</SfButton>
    <SfButton CssClass="e-outline" @onclick="async () => await chart!.ResetDrillDownLevelAsync()">Reset</SfButton>
</div>

@code {
    private SfChart? chart;

    private readonly string[] ColumnColors = { "#2563EB", "#06B6D4", "#F97316", "#8B5CF6" };

    public void PointRender(PointRenderEventArgs args)
    {
        args.Fill = ColumnColors[args.Point.Index % ColumnColors.Length];
    }

    public class NavigationSalesData
    {
        public string Region { get; set; } = string.Empty;
        public double Sales { get; set; }
        public ChartSeriesDescriptor? Details { get; set; }
    }

    private static ChartSeriesDescriptor CreateSeries(string name, params NavigationSalesData[] data) => new()
    {
        Name = name,
        Type = ChartSeriesType.Column,
        XName = nameof(NavigationSalesData.Region),
        YName = nameof(NavigationSalesData.Sales),
        DrillDownField = nameof(NavigationSalesData.Details),
        DataSource = data
    };

    public List<NavigationSalesData> SalesData { get; set; } = new()
    {
        new NavigationSalesData
        {
            Region = "Asia",
            Sales = 450,
            Details = CreateSeries("Asia",
                new NavigationSalesData
                {
                    Region = "India",
                    Sales = 180,
                    Details = CreateSeries("India",
                        new NavigationSalesData { Region = "Chennai", Sales = 70 },
                        new NavigationSalesData { Region = "Mumbai", Sales = 60 },
                        new NavigationSalesData { Region = "Delhi", Sales = 50 })
                },
                new NavigationSalesData { Region = "China", Sales = 150 },
                new NavigationSalesData { Region = "Japan", Sales = 120 })
        },
        new NavigationSalesData
        {
            Region = "Europe",
            Sales = 350,
            Details = CreateSeries("Europe",
                new NavigationSalesData { Region = "Germany", Sales = 140 },
                new NavigationSalesData { Region = "France", Sales = 110 },
                new NavigationSalesData { Region = "Italy", Sales = 100 })
        },
        new NavigationSalesData
        {
            Region = "North America",
            Sales = 400,
            Details = CreateSeries("North America",
                new NavigationSalesData { Region = "USA", Sales = 250 },
                new NavigationSalesData { Region = "Canada", Sales = 100 },
                new NavigationSalesData { Region = "Mexico", Sales = 50 })
        },
        new NavigationSalesData
        {
            Region = "South America",
            Sales = 300,
            Details = CreateSeries("South America",
                new NavigationSalesData { Region = "Brazil", Sales = 150 },
                new NavigationSalesData { Region = "Argentina", Sales = 90 },
                new NavigationSalesData { Region = "Chile", Sales = 60 })
        }
    };
}
```


{% previewsample "https://blazorplayground.syncfusion.com/embed/VtrHChClLpfhrlYV?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor column chart with Drill Up and Reset buttons below it](../images/drill-down/blazor-chart-programmatic-drill-down.webp)" %}

N> Use the [OnDrillDownStarting](../events#ondrilldownstarting) and [OnDrillUpStarting](../events#ondrillupstarting) events to execute custom logic or cancel a drill operation before navigation. Use the [OnDrillDownCompleted](../events#ondrilldowncompleted) and [OnDrillUpCompleted](../events#ondrillupcompleted) events to respond after the drill operation is completed.
