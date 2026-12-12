---
layout: post
title: Drill Down in Blazor Charts | Navigate Data Levels with Breadcrumbs | Syncfusion®
description: Learn how to enable drill-down navigation and customize breadcrumbs in Blazor Charts using ChartDrillSettings, ChartBreadcrumbSettings, and ChartSeriesDescriptor.
platform: chart-sdk
control: Charts
documentation: ug
keywords: Blazor Charts drill, Blazor Charts drill-down, ChartDrillSettings, ChartBreadcrumbSettings, ChartSeriesDescriptor, DrillDownField, breadcrumbs
appliesto: UI Component Suite, Chart SDK
---

# Blazor Charts drill-down

The drill-down feature allows users to click a data point on `SfChart` and replace the current series with a deeper view of that point's data. Each drillable data item exposes a `ChartSeriesDescriptor` through the property named in `ChartSeries.DrillDownField`. The chart manages the navigation trail and renders a breadcrumb so users can return to any previous level.

The drill-down functionality of the Blazor Chart can be enabled and customized using the `ChartDrillSettings` child component.

N> **Default behavior:** Drill-down is disabled by default because the default value of `Enable` is `false`. When `ChartDrillSettings.Enable` is `true`, `ChartBreadcrumbSettings.Visible` is `true` by default, and breadcrumbs are displayed only when the chart is currently drilled into a level. Drill-down applies only to data points whose `DrillDownField` returns a `ChartSeriesDescriptor` with a non-null `DataSource`. Clicking a leaf point does not change the current drill level. While drill-down is enabled, `SelectionMode` is treated as `None` so point clicks trigger drill navigation instead of selection.

## Enable drill-down

Set the `Enable` property of `ChartDrillSettings` to `true` to enable drill-down navigation, and set `DrillDownField` on `ChartSeries` to the property on your data item that returns a `ChartSeriesDescriptor`.

Users drill down by clicking a data point whose `ChartSeriesDescriptor` has a non-null `DataSource`. Clicking a breadcrumb item drills up to that level, and clicking the root crumb returns to the root data source. Legend clicks and axis-label clicks never trigger a drill. From the keyboard, pressing `Enter` on a drillable point drills down, and pressing `Enter` or `Space` on a focused breadcrumb crumb drills up to that level.

### ChartSeriesDescriptor properties

The `ChartSeriesDescriptor` class defines the series configuration for the next drill-down level. It specifies the data source, series type, data field mappings, and the field used for further drill-down navigation.

The following properties are used to configure the drill-down series:

* `Name`: Specifies the name of the series displayed in the legend and tooltip at the drill-down level.
* `Type`: Specifies the chart series type, such as `Column`, `Bar`, or `Line`. The default value is `Column`.
* `DataSource`: Specifies the collection of data points displayed at the drill-down level. A `null` value marks the point as a leaf.
* `XName`: Specifies the data field mapped to the X-axis.
* `YName`: Specifies the data field mapped to the Y-axis.
* `DrillDownField`: Specifies the property containing the `ChartSeriesDescriptor` for the next drill-down level, enabling multi-level navigation.

```cshtml
@using Syncfusion.Blazor.Charts

<SfChart Title="Sales by Region" Theme="Syncfusion.Blazor.Theme.Bootstrap5">
    <ChartPrimaryXAxis ValueType="Syncfusion.Blazor.Charts.ValueType.Category" />
    <ChartPrimaryYAxis Title="Sales (in Millions)" />
    <ChartDrillSettings Enable="true" />
    <ChartSeriesCollection>
        <ChartSeries DataSource="@SalesData" XName="Region" YName="Sales" DrillDownField="Details" Type="ChartSeriesType.Column" Name="Sales" />
    </ChartSeriesCollection>
</SfChart>

@code {
    public class DrillDownSalesData
    {
        public string Region { get; set; } = string.Empty;
        public double Sales { get; set; }
        public ChartSeriesDescriptor? Details { get; set; }
    }

    private static ChartSeriesDescriptor GetCountrySales(params DrillDownSalesData[] data) => new()
    {
        Name = "Country Sales",
        Type = ChartSeriesType.Column,
        XName = nameof(DrillDownSalesData.Region),
        YName = nameof(DrillDownSalesData.Sales),
        DataSource = data
    };

    public List<DrillDownSalesData> SalesData { get; set; } = new()
    {
        new DrillDownSalesData
        {
            Region = "Asia",
            Sales = 450,
            Details = GetCountrySales(
                new DrillDownSalesData { Region = "India", Sales = 180 },
                new DrillDownSalesData { Region = "China", Sales = 150 },
                new DrillDownSalesData { Region = "Japan", Sales = 120 })
        },
        new DrillDownSalesData
        {
            Region = "Europe",
            Sales = 350,
            Details = GetCountrySales(
                new DrillDownSalesData { Region = "Germany", Sales = 140 },
                new DrillDownSalesData { Region = "France", Sales = 110 },
                new DrillDownSalesData { Region = "Italy", Sales = 100 })
        },
        new DrillDownSalesData
        {
            Region = "North America",
            Sales = 400,
            Details = GetCountrySales(
                new DrillDownSalesData { Region = "USA", Sales = 250 },
                new DrillDownSalesData { Region = "Canada", Sales = 100 },
                new DrillDownSalesData { Region = "Mexico", Sales = 50 })
        },
        new DrillDownSalesData
        {
            Region = "South America",
            Sales = 300,
            Details = GetCountrySales(
                new DrillDownSalesData { Region = "Brazil", Sales = 150 },
                new DrillDownSalesData { Region = "Argentina", Sales = 90 },
                new DrillDownSalesData { Region = "Chile", Sales = 60 })
        }
    };
}
```

![Blazor Chart with Drill Down](images/drill-down/blazor-chart-enable-drill-down.gif)

N> To build multi-level drill paths, set `DrillDownField` on `ChartSeriesDescriptor` to the property on its child items that holds the next `ChartSeriesDescriptor`.

## Show breadcrumbs

Breadcrumbs display the current drill path when the chart is drilled into a level. Each breadcrumb item represents a level in the trail and can be clicked to navigate back to that level.

Set the `Visible` property of `ChartBreadcrumbSettings` to `true` to display breadcrumbs. The default value of this property is `true`.

```cshtml
@using Syncfusion.Blazor.Charts

<SfChart Title="Product Sales Analysis" Theme="Syncfusion.Blazor.Theme.Bootstrap5">
    <ChartPrimaryXAxis ValueType="Syncfusion.Blazor.Charts.ValueType.Category" />
    <ChartPrimaryYAxis Title="Sales (in Thousands)" />
    <ChartDrillSettings Enable="true">
        <ChartBreadcrumbSettings RootText="Products" Separator="&#8250;" />
    </ChartDrillSettings>
    <ChartSeriesCollection>
        <ChartSeries DataSource="@ProductSales" XName="Category" YName="Sales" DrillDownField="Details" Name="Sales" Type="ChartSeriesType.Bar" />
    </ChartSeriesCollection>
</SfChart>

@code {
    public class ProductDrillData
    {
        public string Category { get; set; } = string.Empty;
        public double Sales { get; set; }
        public ChartSeriesDescriptor? Details { get; set; }
    }

    private static ChartSeriesDescriptor CreateSeries(string name, params ProductDrillData[] data) => new()
    {
        Name = name,
        Type = ChartSeriesType.Bar,
        XName = nameof(ProductDrillData.Category),
        YName = nameof(ProductDrillData.Sales),
        DrillDownField = nameof(ProductDrillData.Details),
        DataSource = data
    };

    public List<ProductDrillData> ProductSales { get; set; } = new()
    {
        new ProductDrillData
        {
            Category = "Electronics",
            Sales = 450,
            Details = CreateSeries("Electronics",
                new ProductDrillData
                {
                    Category = "Laptop",
                    Sales = 200,
                    Details = CreateSeries("Laptop Models",
                        new ProductDrillData { Category = "Gaming Laptop", Sales = 90 },
                        new ProductDrillData { Category = "Business Laptop", Sales = 65 },
                        new ProductDrillData { Category = "Student Laptop", Sales = 45 })
                },
                new ProductDrillData
                {
                    Category = "Mobile",
                    Sales = 150,
                    Details = CreateSeries("Mobile Models",
                        new ProductDrillData { Category = "Flagship", Sales = 70 },
                        new ProductDrillData { Category = "Mid-Range", Sales = 50 },
                        new ProductDrillData { Category = "Budget", Sales = 30 })
                },
                new ProductDrillData
                {
                    Category = "Tablet",
                    Sales = 100,
                    Details = CreateSeries("Tablet Models",
                        new ProductDrillData { Category = "Premium", Sales = 60 },
                        new ProductDrillData { Category = "Standard", Sales = 40 })
                })
        },
        new ProductDrillData
        {
            Category = "Furniture",
            Sales = 350,
            Details = CreateSeries("Furniture",
                new ProductDrillData
                {
                    Category = "Sofa",
                    Sales = 150,
                    Details = CreateSeries("Sofa Models",
                        new ProductDrillData { Category = "Leather", Sales = 90 },
                        new ProductDrillData { Category = "Fabric", Sales = 60 })
                },
                new ProductDrillData
                {
                    Category = "Table",
                    Sales = 120,
                    Details = CreateSeries("Table Models",
                        new ProductDrillData { Category = "Dining", Sales = 70 },
                        new ProductDrillData { Category = "Coffee", Sales = 50 })
                },
                new ProductDrillData
                {
                    Category = "Chair",
                    Sales = 80,
                    Details = CreateSeries("Chair Models",
                        new ProductDrillData { Category = "Office", Sales = 50 },
                        new ProductDrillData { Category = "Dining", Sales = 30 })
                })
        },
        new ProductDrillData
        {
            Category = "Clothing",
            Sales = 300,
            Details = CreateSeries("Clothing",
                new ProductDrillData
                {
                    Category = "Men",
                    Sales = 130,
                    Details = CreateSeries("Men's Clothing",
                        new ProductDrillData { Category = "Shirts", Sales = 70 },
                        new ProductDrillData { Category = "Jeans", Sales = 60 })
                },
                new ProductDrillData
                {
                    Category = "Women",
                    Sales = 120,
                    Details = CreateSeries("Women's Clothing",
                        new ProductDrillData { Category = "Dresses", Sales = 70 },
                        new ProductDrillData { Category = "Tops", Sales = 50 })
                },
                new ProductDrillData
                {
                    Category = "Kids",
                    Sales = 50,
                    Details = CreateSeries("Kids' Clothing",
                        new ProductDrillData { Category = "Casual", Sales = 30 },
                        new ProductDrillData { Category = "Formal", Sales = 20 })
                })
        },
        new ProductDrillData
        {
            Category = "Appliances",
            Sales = 250,
            Details = CreateSeries("Appliances",
                new ProductDrillData
                {
                    Category = "Refrigerator",
                    Sales = 110,
                    Details = CreateSeries("Refrigerator Models",
                        new ProductDrillData { Category = "Double Door", Sales = 70 },
                        new ProductDrillData { Category = "Single Door", Sales = 40 })
                },
                new ProductDrillData
                {
                    Category = "Washing Machine",
                    Sales = 90,
                    Details = CreateSeries("Washing Machine Models",
                        new ProductDrillData { Category = "Front Load", Sales = 55 },
                        new ProductDrillData { Category = "Top Load", Sales = 35 })
                },
                new ProductDrillData
                {
                    Category = "Microwave",
                    Sales = 50,
                    Details = CreateSeries("Microwave Models",
                        new ProductDrillData { Category = "Convection", Sales = 30 },
                        new ProductDrillData { Category = "Solo", Sales = 20 })
                })
        }
    };
}
```

![Blazor Chart with Breadcrumbs](images/drill-down/blazor-chart-breadcrumbs.gif)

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

<SfChart Title="Population by Continent" Theme="Syncfusion.Blazor.Theme.Bootstrap5" Width="100%" Height="450px">
    <ChartPrimaryXAxis ValueType="Syncfusion.Blazor.Charts.ValueType.Category" />
    <ChartPrimaryYAxis Title="Population (in Millions)" />
    <ChartDrillSettings Enable="true">
        <ChartBreadcrumbSettings Visible="true" RootText="Population" Separator="&#8250;" SeparatorPadding="12" SeparatorColor="#2563EB" HorizontalAlignment="BreadcrumbHorizontalAlignment.Center" VerticalAlignment="BreadcrumbVerticalAlignment.Top" CollapseMode="BreadcrumbCollapseMode.Auto">
            <ChartBreadcrumbTextStyle Size="14px" FontWeight="600" Color="#2563EB" FontStyle="Normal" />
        </ChartBreadcrumbSettings>
    </ChartDrillSettings>
    <ChartLegendSettings Visible="false" />
    <ChartEvents OnPointRender="PointRender" />
    <ChartSeriesCollection>
        <ChartSeries DataSource="@DataSource" XName="Location" YName="Population" DrillDownField="Details" Name="Population" Type="ChartSeriesType.Column">
            <ChartCornerRadius TopLeft="5" TopRight="5" />
        </ChartSeries>
    </ChartSeriesCollection>
</SfChart>

@code {
    private readonly string[] ColumnColors = { "#5B8FF9", "#5AD8A6", "#9270CA", "#F6BD16" };

    public void PointRender(PointRenderEventArgs args)
    {
        args.Fill = ColumnColors[args.Point.Index % ColumnColors.Length];
    }

    public class CustomPopulationData
    {
        public string Location { get; set; } = string.Empty;
        public double Population { get; set; }
        public ChartSeriesDescriptor? Details { get; set; }
    }

    private static ChartSeriesDescriptor Countries(string region, params CustomPopulationData[] data) => new()
    {
        Name = region,
        Type = ChartSeriesType.Column,
        XName = nameof(CustomPopulationData.Location),
        YName = nameof(CustomPopulationData.Population),
        DrillDownField = nameof(CustomPopulationData.Details),
        DataSource = data
    };

    public List<CustomPopulationData> DataSource { get; set; } = new()
    {
        new CustomPopulationData
        {
            Location = "Asia",
            Population = 4835,
            Details = Countries("Asia",
                new CustomPopulationData
                {
                    Location = "India",
                    Population = 1464,
                    Details = Countries("India",
                        new CustomPopulationData { Location = "Uttar Pradesh", Population = 241 },
                        new CustomPopulationData { Location = "Bihar", Population = 131 },
                        new CustomPopulationData { Location = "Maharashtra", Population = 127 },
                        new CustomPopulationData { Location = "West Bengal", Population = 100 })
                },
                new CustomPopulationData { Location = "China", Population = 1416 },
                new CustomPopulationData { Location = "Indonesia", Population = 286 },
                new CustomPopulationData { Location = "Japan", Population = 123 })
        },
        new CustomPopulationData
        {
            Location = "Africa",
            Population = 1550,
            Details = Countries("Africa",
                new CustomPopulationData { Location = "Nigeria", Population = 238 },
                new CustomPopulationData { Location = "Ethiopia", Population = 135 },
                new CustomPopulationData { Location = "Egypt", Population = 118 },
                new CustomPopulationData { Location = "South Africa", Population = 65 })
        },
        new CustomPopulationData
        {
            Location = "Europe",
            Population = 744,
            Details = Countries("Europe",
                new CustomPopulationData { Location = "Russia", Population = 144 },
                new CustomPopulationData { Location = "Germany", Population = 84 },
                new CustomPopulationData { Location = "United Kingdom", Population = 70 },
                new CustomPopulationData { Location = "France", Population = 67 })
        },
        new CustomPopulationData
        {
            Location = "North America",
            Population = 617,
            Details = Countries("North America",
                new CustomPopulationData { Location = "United States", Population = 347 },
                new CustomPopulationData { Location = "Mexico", Population = 132 },
                new CustomPopulationData { Location = "Canada", Population = 40 },
                new CustomPopulationData { Location = "Guatemala", Population = 19 })
        }
    };
}
```

![Blazor Chart with Breadcrumb Customization](images/drill-down/blazor-chart-breadcrumb-customization.gif)


## Programmatic drill-down navigation

The Blazor Chart supports programmatic navigation between drill-down levels using the `DrillUpAsync` and `ResetDrillDownLevelAsync` methods.

* `DrillUpAsync`: Navigates to the previous drill-down level.
* `ResetDrillDownLevelAsync`: Resets the chart to its initial drill-down level.

N> `DrillUpAsync(int? level)` accepts an optional zero-based `level` parameter. Call `DrillUpAsync()` to navigate up one level. Call `DrillUpAsync(0)` to return to the root level. Call `DrillUpAsync(1)` to return to the first drill-down level from a deeper level. If the chart is already at level 1, `DrillUpAsync(1)` leaves it at that level.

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

    private readonly string[] ColumnColors = { "#5B8FF9", "#5AD8A6", "#9270CA", "#F6BD16" };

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

![Blazor Chart with Programmatic Drill-Down Navigation](images/drill-down/blazor-chart-programmatic-drill-down.gif)

N> Use the `OnDrillDownStarting` and `OnDrillUpStarting` events to execute custom logic or cancel a drill operation before navigation. Use the `OnDrillDownCompleted` and `OnDrillUpCompleted` events to respond after the drill operation is completed. For more information, refer to the [Events](./events) page.

## See also

* [Events](./events)
* [Selection](./selection)
* [Tooltip](./tool-tip)
* [Chart Appearance](./chart-appearance)
