---
layout: post
title: Blazor Sunburst Chart Appearance | Syncfusion®
description: Learn how to customize the appearance of the Blazor Sunburst Chart using Theme, Palette, Background, Border, Margin, Radius, InnerRadius, and angle.
platform: chart-sdk
control: Sunburst Chart
documentation: ug
keywords: Blazor Sunburst Chart appearance, Sunburst Chart appearance, chart appearance, Theme, Palette, Background, SunburstChartBorder, SunburstChartMargin, Radius, InnerRadius, StartAngle, EndAngle, Hierarchical Data Visualization, Interactive Sunburst Chart, Multi-level Pie Chart
appliesto: UI Component Suite, Chart SDK
---

# Blazor Sunburst Chart Appearance

The appearance of the [Blazor Sunburst Chart](https://www.syncfusion.com/blazor-components/blazor-sunburst-chart) determines how segments, rings, and the surrounding chart area are rendered on the page. You can adjust the visual style using built-in themes, a custom color palette, a background color, an outer border, layout margins, and the angular geometry of the Sunburst rings. Together these properties let the chart blend in with any application theme and adapt to small or large data sets. As an interactive Sunburst Chart, customizing appearance helps create an intuitive hierarchical data visualization that makes multi-level pie chart segments distinct and visually appealing.

The appearance of the Blazor Sunburst Chart is configured through properties on [SfSunburstChart](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html) and through the [SunburstChartBorder](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstChartBorder.html) and [SunburstChartMargin](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstChartMargin.html) child components.

N> **Default values:** [Theme](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Theme) is `Material`, [Background](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Background) is `null` and uses the background resolved from the active theme, [SunburstChartBorder.Color](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstChartBorder.html#Syncfusion_Blazor_Charts_SunburstChartBorder_Color) is `transparent`, [SunburstChartBorder.Width](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstChartBorder.html#Syncfusion_Blazor_Charts_SunburstChartBorder_Width) is `0`, the default margins are `10` on each side of SunburstChartMargin, [Radius](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Radius) is `1`, [InnerRadius](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_InnerRadius) is `0.2`, [StartAngle](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_StartAngle) is `0`, and [EndAngle](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_EndAngle) is `360`.

## Built-in themes

The Sunburst Chart ships with built-in themes that control the overall look and feel of the chart, including segment colors, fonts, backgrounds, and supporting elements such as tooltips and legends. Set [Theme](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Theme) on [SfSunburstChart](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html) to one of the available Syncfusion themes to match the visual style of your application.

```cshtml

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Charts

<SfSunburstChart TItem="RegionData"
                 Title="Population by Region"
                 Theme="Theme.Bootstrap5"
                 DataSource="@Regions"
                 IdMemberPath="@nameof(RegionData.Id)"
                 ParentIdMemberPath="@nameof(RegionData.ParentId)"
                 LabelMemberPath="@nameof(RegionData.Label)"
                 ValueMemberPath="@nameof(RegionData.Population)"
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
        new RegionData { Id = "USA", ParentId = null, Label = "USA", Population = 331000000 },
        new RegionData { Id = "India", ParentId = null, Label = "India", Population = 1391000000 },
        new RegionData { Id = "Germany", ParentId = null, Label = "Germany", Population = 83000000 },

        new RegionData { Id = "USA-California", ParentId = "USA", Label = "California", Population = 39540000 },
        new RegionData { Id = "USA-Texas", ParentId = "USA", Label = "Texas", Population = 29000000 },
        new RegionData { Id = "USA-NewYork", ParentId = "USA", Label = "New York", Population = 19540000 },

        new RegionData { Id = "India-Maharashtra", ParentId = "India", Label = "Maharashtra", Population = 112400000 },
        new RegionData { Id = "India-TamilNadu", ParentId = "India", Label = "Tamil Nadu", Population = 72140000 },
        new RegionData { Id = "India-Karnataka", ParentId = "India", Label = "Karnataka", Population = 61100000 },

        new RegionData { Id = "Germany-Bavaria", ParentId = "Germany", Label = "Bavaria", Population = 13080000 },
        new RegionData { Id = "Germany-Berlin", ParentId = "Germany", Label = "Berlin", Population = 3645000 },
        new RegionData { Id = "Germany-Hamburg", ParentId = "Germany", Label = "Hamburg", Population = 1841000 }
    };
}

```

{% previewsample "https://blazorplayground.syncfusion.com/embed/BXBxihLCXViPpmqG?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor Sunburst Chart rendered with the Bootstrap5 theme](images/appearance/sunburst-chart-theme-bootstrap5.webp)" %}

## Custom color palette

The Sunburst Chart applies colors from the active theme by default. Pass an array of color values to the [Palette](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Palette) property of [SfSunburstChart](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html) to define a custom palette. Colors are applied sequentially to the root-level segments. Child segments inherit the color of their root-level segment.

```cshtml

@using Syncfusion.Blazor.Charts

<SfSunburstChart TItem="RegionData"
                 Title="Population by Region"
                 Palette="@CustomPalette"
                 DataSource="@Regions"
                 IdMemberPath="@nameof(RegionData.Id)"
                 ParentIdMemberPath="@nameof(RegionData.ParentId)"
                 LabelMemberPath="@nameof(RegionData.Label)"
                 ValueMemberPath="@nameof(RegionData.Population)"
                 Width="100%" Height="600px">
</SfSunburstChart>

@code {
    public string[] CustomPalette = new string[]
    {
        "#4472C4",
        "#ED7D31",
        "#A5A5A5",
        "#FFC000",
        "#5B9BD5",
        "#70AD47"
    };

    public class RegionData
    {
        public string Id { get; set; } = string.Empty;
        public string? ParentId { get; set; }
        public string Label { get; set; } = string.Empty;
        public double Population { get; set; }
    }

    public List<RegionData> Regions = new List<RegionData>
    {
        new RegionData { Id = "USA", ParentId = null, Label = "USA", Population = 331000000 },
        new RegionData { Id = "India", ParentId = null, Label = "India", Population = 1391000000 },
        new RegionData { Id = "Germany", ParentId = null, Label = "Germany", Population = 83000000 },

        new RegionData { Id = "USA-California", ParentId = "USA", Label = "California", Population = 39540000 },
        new RegionData { Id = "USA-Texas", ParentId = "USA", Label = "Texas", Population = 29000000 },
        new RegionData { Id = "USA-NewYork", ParentId = "USA", Label = "New York", Population = 19540000 },

        new RegionData { Id = "India-Maharashtra", ParentId = "India", Label = "Maharashtra", Population = 112400000 },
        new RegionData { Id = "India-TamilNadu", ParentId = "India", Label = "Tamil Nadu", Population = 72140000 },
        new RegionData { Id = "India-Karnataka", ParentId = "India", Label = "Karnataka", Population = 61100000 },

        new RegionData { Id = "Germany-Bavaria", ParentId = "Germany", Label = "Bavaria", Population = 13080000 },
        new RegionData { Id = "Germany-Berlin", ParentId = "Germany", Label = "Berlin", Population = 3645000 },
        new RegionData { Id = "Germany-Hamburg", ParentId = "Germany", Label = "Hamburg", Population = 1841000 }
    };
}

```

{% previewsample "https://blazorplayground.syncfusion.com/embed/rXBnMhhixLaTAQQo?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Sunburst Chart with a custom color palette](images/appearance/sunburst-chart-custom-palette.webp)" %}

## Background color

Use the [Background](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Background) property of [SfSunburstChart](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html) to set the background color of the chart area. Any valid CSS color value is accepted, including named colors, hexadecimal values, RGB values, and RGBA values. The default value is `null`, which uses the background resolved from the active theme. Set Background to `transparent` to display the background of the parent container.

```cshtml

@using Syncfusion.Blazor.Charts

<SfSunburstChart TItem="RegionData"
                 Title="Population by Region"
                 Background="#DDEBFF"
                 DataSource="@Regions"
                 IdMemberPath="@nameof(RegionData.Id)"
                 ParentIdMemberPath="@nameof(RegionData.ParentId)"
                 LabelMemberPath="@nameof(RegionData.Label)"
                 ValueMemberPath="@nameof(RegionData.Population)"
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
        new RegionData { Id = "USA", ParentId = null, Label = "USA", Population = 331000000 },
        new RegionData { Id = "India", ParentId = null, Label = "India", Population = 1391000000 },
        new RegionData { Id = "Germany", ParentId = null, Label = "Germany", Population = 83000000 },

        new RegionData { Id = "USA-California", ParentId = "USA", Label = "California", Population = 39540000 },
        new RegionData { Id = "USA-Texas", ParentId = "USA", Label = "Texas", Population = 29000000 },
        new RegionData { Id = "USA-NewYork", ParentId = "USA", Label = "New York", Population = 19540000 },

        new RegionData { Id = "India-Maharashtra", ParentId = "India", Label = "Maharashtra", Population = 112400000 },
        new RegionData { Id = "India-TamilNadu", ParentId = "India", Label = "Tamil Nadu", Population = 72140000 },
        new RegionData { Id = "India-Karnataka", ParentId = "India", Label = "Karnataka", Population = 61100000 },

        new RegionData { Id = "Germany-Bavaria", ParentId = "Germany", Label = "Bavaria", Population = 13080000 },
        new RegionData { Id = "Germany-Berlin", ParentId = "Germany", Label = "Berlin", Population = 3645000 },
        new RegionData { Id = "Germany-Hamburg", ParentId = "Germany", Label = "Hamburg", Population = 1841000 }
    };
}

```

{% previewsample "https://blazorplayground.syncfusion.com/embed/BXBxsLLWpFUGSObT?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Sunburst Chart with a custom background color](images/appearance/sunburst-chart-background.webp)" %}

## Chart border

Add a visible border around the chart area using the [SunburstChartBorder](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstChartBorder.html) child component. Set the [Color](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstChartBorder.html#Syncfusion_Blazor_Charts_SunburstChartBorder_Color) and [Width](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstChartBorder.html#Syncfusion_Blazor_Charts_SunburstChartBorder_Width) of the border; the border is rendered only when Width is greater than `0`.

```cshtml

@using Syncfusion.Blazor.Charts

<SfSunburstChart TItem="RegionData"
                 Title="Population by Region"
                 Background="#F5F7FB"
                 DataSource="@Regions"
                 IdMemberPath="@nameof(RegionData.Id)"
                 ParentIdMemberPath="@nameof(RegionData.ParentId)"
                 LabelMemberPath="@nameof(RegionData.Label)"
                 ValueMemberPath="@nameof(RegionData.Population)"
                 Width="100%" Height="600px">
    <SunburstChartBorder Color="#9E9E9E" Width="2" />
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
        new RegionData { Id = "USA", ParentId = null, Label = "USA", Population = 331000000 },
        new RegionData { Id = "India", ParentId = null, Label = "India", Population = 1391000000 },
        new RegionData { Id = "Germany", ParentId = null, Label = "Germany", Population = 83000000 },

        new RegionData { Id = "USA-California", ParentId = "USA", Label = "California", Population = 39540000 },
        new RegionData { Id = "USA-Texas", ParentId = "USA", Label = "Texas", Population = 29000000 },
        new RegionData { Id = "USA-NewYork", ParentId = "USA", Label = "New York", Population = 19540000 },

        new RegionData { Id = "India-Maharashtra", ParentId = "India", Label = "Maharashtra", Population = 112400000 },
        new RegionData { Id = "India-TamilNadu", ParentId = "India", Label = "Tamil Nadu", Population = 72140000 },
        new RegionData { Id = "India-Karnataka", ParentId = "India", Label = "Karnataka", Population = 61100000 },

        new RegionData { Id = "Germany-Bavaria", ParentId = "Germany", Label = "Bavaria", Population = 13080000 },
        new RegionData { Id = "Germany-Berlin", ParentId = "Germany", Label = "Berlin", Population = 3645000 },
        new RegionData { Id = "Germany-Hamburg", ParentId = "Germany", Label = "Hamburg", Population = 1841000 }
    };
}

```

{% previewsample "https://blazorplayground.syncfusion.com/embed/LZrHCBrMcnfFfowS?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Sunburst Chart with a custom border around the chart area](images/appearance/sunburst-chart-border.webp)" %}

## Chart margin

Use the [SunburstChartMargin](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstChartMargin.html) child component to control the spacing between the Sunburst Chart and the edges of its container. Margins are specified independently for the left, right, top, and bottom sides, in pixels. The default value is `10` on each side.

```cshtml

@using Syncfusion.Blazor.Charts

<SfSunburstChart TItem="RegionData"
                 Title="Population by Region"
                 DataSource="@Regions"
                 IdMemberPath="@nameof(RegionData.Id)"
                 ParentIdMemberPath="@nameof(RegionData.ParentId)"
                 LabelMemberPath="@nameof(RegionData.Label)"
                 ValueMemberPath="@nameof(RegionData.Population)"
                 Width="100%" Height="600px">
    <SunburstChartBorder Color="#9E9E9E" Width="1" />
    <SunburstChartMargin Left="40" Right="40" Top="40" Bottom="40" />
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
        new RegionData { Id = "USA", ParentId = null, Label = "USA", Population = 331000000 },
        new RegionData { Id = "India", ParentId = null, Label = "India", Population = 1391000000 },
        new RegionData { Id = "Germany", ParentId = null, Label = "Germany", Population = 83000000 },

        new RegionData { Id = "USA-California", ParentId = "USA", Label = "California", Population = 39540000 },
        new RegionData { Id = "USA-Texas", ParentId = "USA", Label = "Texas", Population = 29000000 },
        new RegionData { Id = "USA-NewYork", ParentId = "USA", Label = "New York", Population = 19540000 },

        new RegionData { Id = "India-Maharashtra", ParentId = "India", Label = "Maharashtra", Population = 112400000 },
        new RegionData { Id = "India-TamilNadu", ParentId = "India", Label = "Tamil Nadu", Population = 72140000 },
        new RegionData { Id = "India-Karnataka", ParentId = "India", Label = "Karnataka", Population = 61100000 },

        new RegionData { Id = "Germany-Bavaria", ParentId = "Germany", Label = "Bavaria", Population = 13080000 },
        new RegionData { Id = "Germany-Berlin", ParentId = "Germany", Label = "Berlin", Population = 3645000 },
        new RegionData { Id = "Germany-Hamburg", ParentId = "Germany", Label = "Hamburg", Population = 1841000 }
    };
}

```

{% previewsample "https://blazorplayground.syncfusion.com/embed/VthHWrLijBUGoyBq?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Sunburst Chart with custom margin settings](images/appearance/sunburst-chart-margin.webp)" %}

## Radius and inner radius

The [Radius](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Radius) and [InnerRadius](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_InnerRadius) properties control the geometry of the Sunburst rings:

* Radius defines the ratio of the outer ring to the available rendering area. Acceptable values are between `0` and `1`. The default value is `1`. Smaller values leave more empty space around the chart; larger values fill more of the available area.
* InnerRadius defines the ratio of the inner ring to the overall Radius. The default value is `0.2`. A value of `0` renders the chart without a center hole; values greater than `0` create a donut-like appearance.

Together, Radius and InnerRadius control the size of the rings and the size of the hollow center of the chart.

```cshtml

@using Syncfusion.Blazor.Charts

<SfSunburstChart TItem="NodeDetails"
                 Title="Global Workforce Distribution"
                 DataSource="@Data"
                 Palette="@Palette"
                 IdMemberPath="@nameof(NodeDetails.Id)"
                 ParentIdMemberPath="@nameof(NodeDetails.ParentId)"
                 LabelMemberPath="@nameof(NodeDetails.Name)"
                 ValueMemberPath="@nameof(NodeDetails.Value)"
                 Radius="0.9"
                 InnerRadius="0.35"
                 Width="90%"
                 Height="600px">
</SfSunburstChart>

@code {
    private string[] Palette =
    {
        "#3588C4",
        "#FF851B",
        "#98B956",
        "#F4511E"
    };

    public class NodeDetails
    {
        public string Id { get; set; } = string.Empty;
        public string ParentId { get; set; } = string.Empty;
        public string Name { get; set; } = string.Empty;
        public double Value { get; set; }
    }

    private List<NodeDetails> Data = new()
    {
        // USA
        new() { Id = "usa", ParentId = "", Name = "USA" },
        new() { Id = "usa-tech", ParentId = "usa", Name = "Technology" },
        new() { Id = "usa-developers", ParentId = "usa-tech", Name = "Developers" },
        new() { Id = "usa-windows", ParentId = "usa-developers", Name = "Windows Dev", Value = 48 },
        new() { Id = "usa-web", ParentId = "usa-developers", Name = "Web FullStack", Value = 36 },
        new() { Id = "usa-testers", ParentId = "usa-tech", Name = "Testers" },
        new() { Id = "usa-automation", ParentId = "usa-testers", Name = "Automation QA", Value = 24 },
        new() { Id = "usa-sales", ParentId = "usa", Name = "Sales" },
        new() { Id = "usa-executive", ParentId = "usa-sales", Name = "Account Executive", Value = 32 },
        new() { Id = "usa-analyst", ParentId = "usa-sales", Name = "Sales Analyst", Value = 22 },
        new() { Id = "usa-management", ParentId = "usa", Name = "Management", Value = 38 },

        // India
        new() { Id = "india", ParentId = "", Name = "India" },
        new() { Id = "india-tech", ParentId = "india", Name = "Technical" },
        new() { Id = "india-developers", ParentId = "india-tech", Name = "Developers" },
        new() { Id = "india-cloud", ParentId = "india-developers", Name = "Cloud Services", Value = 52 },
        new() { Id = "india-ui", ParentId = "india-developers", Name = "UI Specialists", Value = 42 },
        new() { Id = "india-testers", ParentId = "india-tech", Name = "Testers", Value = 30 },
        new() { Id = "india-hr", ParentId = "india", Name = "HR" },
        new() { Id = "india-recruiters", ParentId = "india-hr", Name = "Recruiters", Value = 26 },
        new() { Id = "india-people-ops", ParentId = "india-hr", Name = "People Ops", Value = 20 },

        // Germany
        new() { Id = "germany", ParentId = "", Name = "Germany" },
        new() { Id = "germany-engineering", ParentId = "germany", Name = "Engineering" },
        new() { Id = "germany-core", ParentId = "germany-engineering", Name = "Core Systems" },
        new() { Id = "germany-architects", ParentId = "germany-core", Name = "Architects", Value = 28 },
        new() { Id = "germany-security", ParentId = "germany-core", Name = "Security Dev", Value = 20 },
        new() { Id = "germany-qa", ParentId = "germany-engineering", Name = "Quality QA", Value = 22 },
        new() { Id = "germany-support", ParentId = "germany", Name = "Customer Support", Value = 24 },

        // UK
        new() { Id = "uk", ParentId = "", Name = "UK" },
        new() { Id = "uk-finance", ParentId = "uk", Name = "Finance" },
        new() { Id = "uk-audit", ParentId = "uk-finance", Name = "Audit and Tax", Value = 25 },
        new() { Id = "uk-payroll", ParentId = "uk-finance", Name = "Payroll and AP", Value = 19 },
        new() { Id = "uk-legal", ParentId = "uk", Name = "Legal and Compliance", Value = 22 }
    };
}

```

{% previewsample "https://blazorplayground.syncfusion.com/embed/BDrxCVrMpFfQPbsA?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Sunburst Chart with custom Radius and InnerRadius values](images/appearance/sunburst-chart-radius-inner-radius.webp)" %}

## Start angle and end angle

The [StartAngle](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_StartAngle) and [EndAngle](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_EndAngle) properties control the angular span of the Sunburst Chart. Use them together to render either a full chart or a partial chart that occupies only a portion of the available circular area.

* StartAngle specifies the angle, in degrees, at which the first segment begins. The default value is `0`, which corresponds to the 12 o'clock position.
* EndAngle specifies the angle, in degrees, at which the rendering ends. The default value is `360`, which renders a full circle.

Setting EndAngle to less than `360` rotates the segments so the chart occupies a partial circle.

```cshtml

@using Syncfusion.Blazor.Charts

<SfSunburstChart TItem="NodeDetails"
                 Title="Global Workforce Distribution"
                 DataSource="@Data"
                 Palette="@Palette"
                 IdMemberPath="@nameof(NodeDetails.Id)"
                 ParentIdMemberPath="@nameof(NodeDetails.ParentId)"
                 LabelMemberPath="@nameof(NodeDetails.Name)"
                 ValueMemberPath="@nameof(NodeDetails.Value)"
                 StartAngle="45"
                 EndAngle="315"
                 Radius="0.9"
                 InnerRadius="0.2"
                 Width="90%"
                 Height="600px"></SfSunburstChart>

@code {
    private string[] Palette =
    {
        "#3588C4",
        "#FF851B",
        "#98B956",
        "#F4511E"
    };

    public class NodeDetails
    {
        public string Id { get; set; } = string.Empty;
        public string ParentId { get; set; } = string.Empty;
        public string Name { get; set; } = string.Empty;
        public double Value { get; set; }
    }

    private List<NodeDetails> Data = new()
    {
        // USA
        new() { Id = "usa", ParentId = "", Name = "USA" },
        new() { Id = "usa-tech", ParentId = "usa", Name = "Technology" },
        new() { Id = "usa-developers", ParentId = "usa-tech", Name = "Developers" },
        new() { Id = "usa-windows", ParentId = "usa-developers", Name = "Windows Dev", Value = 48 },
        new() { Id = "usa-web", ParentId = "usa-developers", Name = "Web FullStack", Value = 36 },
        new() { Id = "usa-testers", ParentId = "usa-tech", Name = "Testers", Value = 24 },
        new() { Id = "usa-sales", ParentId = "usa", Name = "Sales" },
        new() { Id = "usa-executive", ParentId = "usa-sales", Name = "Account Executive", Value = 32 },
        new() { Id = "usa-analyst", ParentId = "usa-sales", Name = "Sales Analyst", Value = 22 },
        new() { Id = "usa-management", ParentId = "usa", Name = "Management", Value = 38 },

        // India
        new() { Id = "india", ParentId = "", Name = "India" },
        new() { Id = "india-tech", ParentId = "india", Name = "Technical" },
        new() { Id = "india-developers", ParentId = "india-tech", Name = "Developers" },
        new() { Id = "india-cloud", ParentId = "india-developers", Name = "Cloud Services", Value = 52 },
        new() { Id = "india-ui", ParentId = "india-developers", Name = "UI Specialists", Value = 42 },
        new() { Id = "india-testers", ParentId = "india-tech", Name = "Testers", Value = 30 },
        new() { Id = "india-hr", ParentId = "india", Name = "HR" },
        new() { Id = "india-recruiters", ParentId = "india-hr", Name = "Recruiters", Value = 26 },
        new() { Id = "india-people-ops", ParentId = "india-hr", Name = "People Ops", Value = 20 },

        // Germany
        new() { Id = "germany", ParentId = "", Name = "Germany" },
        new() { Id = "germany-engineering", ParentId = "germany", Name = "Engineering" },
        new() { Id = "germany-core", ParentId = "germany-engineering", Name = "Core Systems" },
        new() { Id = "germany-architects", ParentId = "germany-core", Name = "Architects", Value = 28 },
        new() { Id = "germany-security", ParentId = "germany-core", Name = "Security Dev", Value = 20 },
        new() { Id = "germany-qa", ParentId = "germany-engineering", Name = "Quality QA", Value = 22 },
        new() { Id = "germany-support", ParentId = "germany", Name = "Customer Support", Value = 24 },

        // UK
        new() { Id = "uk", ParentId = "", Name = "UK" },
        new() { Id = "uk-finance", ParentId = "uk", Name = "Finance" },
        new() { Id = "uk-audit", ParentId = "uk-finance", Name = "Audit and Tax", Value = 25 },
        new() { Id = "uk-payroll", ParentId = "uk-finance", Name = "Payroll and AP", Value = 19 },
        new() { Id = "uk-legal", ParentId = "uk", Name = "Legal and Compliance", Value = 22 }
    };
}

```

{% previewsample "https://blazorplayground.syncfusion.com/embed/LDLdWLVWPPaCBIWU?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Sunburst Chart rendered using StartAngle and EndAngle](images/appearance/sunburst-chart-start-end-angle.webp)" %}

## Animation

Use [EnableAnimation](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_EnableAnimation) to enable or disable the initial rendering animation. The default value is `true`. Use [AnimationType](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_AnimationType) to select the animation effect. Supported values are `SunburstAnimationType.Rotation` and `SunburstAnimationType.FadeIn`; the default value is SunburstAnimationType.Rotation.

## Title and subtitle

The Blazor Sunburst Chart exposes a chart heading through the [Title](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Title) property and an optional secondary line through the [Subtitle](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Subtitle) property on [SfSunburstChart](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html). These strings default to empty, so the chart renders without a heading unless one is supplied. Use title text to identify the data being shown and subtitle text to add a reporting period, source, or other context.

```cshtml

@using Syncfusion.Blazor.Charts

<SfSunburstChart TItem="RegionData"
                 Title="Population by Region"
                 Subtitle="Fiscal Year 2026"
                 DataSource="@Regions"
                 IdMemberPath="@nameof(RegionData.Id)"
                 ParentIdMemberPath="@nameof(RegionData.ParentId)"
                 LabelMemberPath="@nameof(RegionData.Label)"
                 ValueMemberPath="@nameof(RegionData.Population)">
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
        new RegionData { Id = "USA", ParentId = null, Label = "USA", Population = 331000000 },
        new RegionData { Id = "India", ParentId = null, Label = "India", Population = 1391000000 },
        new RegionData { Id = "Germany", ParentId = null, Label = "Germany", Population = 83000000 }
    };
}

```

{% previewsample "https://blazorplayground.syncfusion.com/embed/rNBdMVViCWBZBBUz?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Sunburst Chart with a title and subtitle](images/appearance/sunburst-chart-title-subtitle.webp)" %}

## Customize the title and subtitle

Use [SunburstTitleSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTitleSettings.html) and [SunburstSubtitleSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSubtitleSettings.html) to customize how the heading and subheading appear. SunburstTitleSettings exposes font-level styling along with a [Position](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTitleSettings.html#Syncfusion_Blazor_Charts_SunburstTitleSettings_Position) value that chooses which side of the chart the heading renders on. SunburstSubtitleSettings exposes the same font-level styling and also provides a nullable Position property using the [SunburstTitlePosition](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSubtitleSettings.html#Syncfusion_Blazor_Charts_SunburstSubtitleSettings_Position) enum.

### SunburstTitleSettings properties

Configure the main title appearance:

In the [SunburstTitleSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTitleSettings.html):
* [AccessibilityDescription](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTitleSettings.html#Syncfusion_Blazor_Charts_SunburstTitleSettings_AccessibilityDescription): Adds a text description that screen readers announce along with the title.
* [AccessibilityRole](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTitleSettings.html#Syncfusion_Blazor_Charts_SunburstTitleSettings_AccessibilityRole): Sets the ARIA role for the title element (for example, `heading`).
* [Focusable](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTitleSettings.html#Syncfusion_Blazor_Charts_SunburstTitleSettings_Focusable): When `true`, the title can receive keyboard focus.
* [Size](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTitleSettings.html#Syncfusion_Blazor_Charts_SunburstTitleSettings_Size): Specifies the font size of the title text (for example `"22px"`). When unset, the value falls back to the active Syncfusion theme.
* [Color](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTitleSettings.html#Syncfusion_Blazor_Charts_SunburstTitleSettings_Color): Specifies the font color of the title text. Any valid CSS color value is accepted. When unset, the value falls back to the active theme.
* [FontFamily](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTitleSettings.html#Syncfusion_Blazor_Charts_SunburstTitleSettings_FontFamily): Specifies the font family of the title text. Multiple families can be supplied as a comma-separated list. When unset, the value falls back to the active theme.
* [FontWeight](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTitleSettings.html#Syncfusion_Blazor_Charts_SunburstTitleSettings_FontWeight): Specifies the font weight of the title text. Valid values include `Normal`, `Bold`, `Bolder`, `Lighter`, and numeric values such as `400`, `500`, and `700`. When unset, the value falls back to the active theme.
* [FontStyle](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTitleSettings.html#Syncfusion_Blazor_Charts_SunburstTitleSettings_FontStyle): Specifies the font style of the title text. Valid values include `Normal`, `Italic`, and `Oblique`. When unset, the value falls back to the active theme.
* [Position](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTitleSettings.html#Syncfusion_Blazor_Charts_SunburstTitleSettings_Position): Specifies the position of the title in the Sunburst chart. Use the nullable [SunburstTitlePosition](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTitlePosition.html) enum (`Top`, `Bottom`, `Left`, or `Right`). The parameter default is `null`, which uses the chart's default top placement. When the position is changed, the subtitle is repositioned along with the title so they continue to render together.

### SunburstSubtitleSettings properties

Configure the subtitle appearance:

In the [SunburstSubtitleSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSubtitleSettings.html):
* [AccessibilityDescription](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSubtitleSettings.html#Syncfusion_Blazor_Charts_SunburstSubtitleSettings_AccessibilityDescription): Adds a text description that screen readers announce along with the subtitle.
* [AccessibilityRole](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSubtitleSettings.html#Syncfusion_Blazor_Charts_SunburstSubtitleSettings_AccessibilityRole): Sets the ARIA role for the subtitle element (for example, `heading`).
* [Focusable](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSubtitleSettings.html#Syncfusion_Blazor_Charts_SunburstSubtitleSettings_Focusable): When `true`, the subtitle can receive keyboard focus. The default value is `true`.
* [Position](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSubtitleSettings.html#Syncfusion_Blazor_Charts_SunburstSubtitleSettings_Position): Specifies the position of the subtitle in the Sunburst chart using the nullable [SunburstTitlePosition](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTitlePosition.html) enum (`Top`, `Bottom`, `Left`, or `Right`). When unset, the subtitle uses the chart's default placement.
* [Size](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSubtitleSettings.html#Syncfusion_Blazor_Charts_SunburstSubtitleSettings_Size): Specifies the font size of the subtitle text (for example `"14px"`). When unset, the value falls back to the active Syncfusion theme.
* [Color](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSubtitleSettings.html#Syncfusion_Blazor_Charts_SunburstSubtitleSettings_Color): Specifies the font color of the subtitle text. Any valid CSS color value is accepted. When unset, the value falls back to the active theme.
* [FontFamily](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSubtitleSettings.html#Syncfusion_Blazor_Charts_SunburstSubtitleSettings_FontFamily): Specifies the font family of the subtitle text. Multiple families can be supplied as a comma-separated list. When unset, the value falls back to the active theme.
* [FontWeight](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSubtitleSettings.html#Syncfusion_Blazor_Charts_SunburstSubtitleSettings_FontWeight): Specifies the font weight of the subtitle text. Valid values include `Normal`, `Bold`, `Bolder`, `Lighter`, and numeric values such as `400`, `500`, and `700`. When unset, the value falls back to the active theme.
* [FontStyle](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSubtitleSettings.html#Syncfusion_Blazor_Charts_SunburstSubtitleSettings_FontStyle): Specifies the font style of the subtitle text. Valid values include `Normal`, `Italic`, and `Oblique`. When unset, the value falls back to the active theme.

```cshtml

@using Syncfusion.Blazor.Charts

<SfSunburstChart TItem="RegionData"
                 Title="Population by Region"
                 Subtitle="Fiscal Year 2026"
                 DataSource="@Regions"
                 IdMemberPath="@nameof(RegionData.Id)"
                 ParentIdMemberPath="@nameof(RegionData.ParentId)"
                 LabelMemberPath="@nameof(RegionData.Label)"
                 ValueMemberPath="@nameof(RegionData.Population)">
    <SunburstTitleSettings Size="22px"
                           Color="#2c3e50"
                           FontFamily="Segoe UI"
                           FontWeight="Bold"
                           FontStyle="Normal"
                           Position="SunburstTitlePosition.Bottom" />
    <SunburstSubtitleSettings Size="14px"
                              Color="#7f8c8d"
                              FontFamily="Arial, sans-serif"
                              FontWeight="600"
                              FontStyle="Normal" />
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
        new RegionData { Id = "USA", ParentId = null, Label = "USA", Population = 331000000 },
        new RegionData { Id = "India", ParentId = null, Label = "India", Population = 1391000000 },
        new RegionData { Id = "Germany", ParentId = null, Label = "Germany", Population = 83000000 }
    };
}

```

{% previewsample "https://blazorplayground.syncfusion.com/embed/VthHshhsmqlinDBA?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Sunburst Chart with custom title and subtitle styling](images/appearance/sunburst-chart-title-subtitle-custom.webp)" %}

## Accessibility of the title and subtitle

Both [SunburstTitleSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTitleSettings.html) and [SunburstSubtitleSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSubtitleSettings.html) accept accessibility-oriented properties so the heading can be properly exposed to assistive technologies.

### Accessibility properties

In the [SunburstTitleSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTitleSettings.html):
* [AccessibilityDescription](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTitleSettings.html#Syncfusion_Blazor_Charts_SunburstTitleSettings_AccessibilityDescription): Adds a text description that screen readers announce along with the title.
* [AccessibilityRole](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTitleSettings.html#Syncfusion_Blazor_Charts_SunburstTitleSettings_AccessibilityRole): Sets the ARIA role for the title element (for example, `heading`).
* [Focusable](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstTitleSettings.html#Syncfusion_Blazor_Charts_SunburstTitleSettings_Focusable): When `true`, the title can receive keyboard focus.

In the [SunburstSubtitleSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSubtitleSettings.html):
* [AccessibilityDescription](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSubtitleSettings.html#Syncfusion_Blazor_Charts_SunburstSubtitleSettings_AccessibilityDescription): Adds a text description that screen readers announce along with the subtitle.
* [AccessibilityRole](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SunburstSubtitleSettings.html#Syncfusion_Blazor_Charts_SunburstSubtitleSettings_AccessibilityRole): Sets the ARIA role for the subtitle element (for example, `heading`).
* Focusable: When `true`, the subtitle can receive keyboard focus. The default value is `true`.

```cshtml

@using Syncfusion.Blazor.Charts

<SfSunburstChart TItem="RegionData"
                 Title="Population by Region"
                 Subtitle="Fiscal Year 2026"
                 DataSource="@Regions"
                 IdMemberPath="@nameof(RegionData.Id)"
                 ParentIdMemberPath="@nameof(RegionData.ParentId)"
                 LabelMemberPath="@nameof(RegionData.Label)"
                 ValueMemberPath="@nameof(RegionData.Population)">
    <SunburstTitleSettings AccessibilityDescription="Main title for the Population by Region chart."
                           AccessibilityRole="heading"
                           Focusable="true" />
    <SunburstSubtitleSettings AccessibilityDescription="Subtitle providing the reporting period."
                              AccessibilityRole="heading" />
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
        new RegionData { Id = "USA", ParentId = null, Label = "USA", Population = 331000000 },
        new RegionData { Id = "India", ParentId = null, Label = "India", Population = 1391000000 },
        new RegionData { Id = "Germany", ParentId = null, Label = "Germany", Population = 83000000 }
    };
}

```

{% previewsample "https://blazorplayground.syncfusion.com/embed/VZLHsLLMmRtIlkdg?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Sunburst Chart with title and subtitle accessibility settings](images/appearance/sunburst-chart-title-subtitle-accessibility.webp)" %}

## See also

* [Tooltip](./tooltip)
* [Legend](./legend)
* [Selection](./selection)
