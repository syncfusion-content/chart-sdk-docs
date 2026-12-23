---
layout: post
title: Blazor Sunburst Chart Dimensions and Sizing | Syncfusion®
description: Learn how to size the Blazor Sunburst Chart using Width and Height with container-based, pixel, and percentage values for any layout.
platform: chart-sdk
control: Sunburst Chart
documentation: ug
keywords: Blazor Sunburst Chart dimensions, Sunburst Chart sizing, Sunburst Chart Width, Sunburst Chart Height, Size for container, Size in pixel, Size in percentage, Hierarchical Data Visualization, Interactive Sunburst Chart, Multi-level Pie Chart
appliesto: UI Component Suite, Chart SDK
---

# Blazor Sunburst Chart Dimensions

The size of the [Blazor Sunburst Chart](https://www.syncfusion.com/blazor-components/blazor-sunburst-chart) determines how much space the chart occupies on the page and how the rings of the Sunburst fit within the available area. You can size the chart to fit its container, specify a fixed size in pixels, or use percentage values relative to its parent. Ring geometry inside that area is controlled separately by the [Radius](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Radius) and [InnerRadius](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_InnerRadius) properties, which are documented in the [Appearance](./appearance#radius-and-inner-radius) page. Proper dimensions are essential for displaying hierarchical data visualization effectively, especially when building an interactive Sunburst Chart that must accommodate multiple levels in your multi-level pie chart structure.

The dimensions of the Blazor Sunburst Chart are configured using the [Width](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Width) and [Height](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Height) properties of [SfSunburstChart](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html).

N>
* **Default values:** When Width and Height are not specified, the chart sizes to its parent container (`100%` width and `100%` height).

## Size for container

The Sunburst Chart can be scaled to fit its container. As shown in the example below, the size can be set using CSS on a parent element, and the chart fills the available space using percentage dimensions.

```cshtml

@using Syncfusion.Blazor.Charts

<div style="width:600px; height:450px; background-color:#F5F7FB;">
    <SfSunburstChart TItem="RegionData"
                     Title="Population by Region"
                     DataSource="@Regions"
                     IdMemberPath="@nameof(RegionData.Id)"
                     ParentIdMemberPath="@nameof(RegionData.ParentId)"
                     LabelMemberPath="@nameof(RegionData.Label)"
                     ValueMemberPath="@nameof(RegionData.Population)"
                     Width="100%"
                     Height="100%">
    </SfSunburstChart>
</div>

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

{% previewsample "https://blazorplayground.syncfusion.com/embed/VtrdMBhsAlpxjvTm?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Sunburst Chart sized to fit a CSS container](images/dimensions/sunburst-chart-size-for-container.webp)" %}

## Size for chart

The [Width](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Width)  and [Height](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Height) properties of [SfSunburstChart](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html) specify the size of the chart in pixels or as a percentage of the parent container, and are applied directly to the chart element.

### In pixels

Set the [Width](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Width) and [Height](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Height) properties in pixels to define a fixed size for the Sunburst Chart, as shown in the example below.

```cshtml

@using Syncfusion.Blazor.Charts

<SfSunburstChart TItem="RegionData"
                 Title="Population by Region"
                 DataSource="@Regions"
                 IdMemberPath="@nameof(RegionData.Id)"
                 ParentIdMemberPath="@nameof(RegionData.ParentId)"
                 LabelMemberPath="@nameof(RegionData.Label)"
                 ValueMemberPath="@nameof(RegionData.Population)"
                 Width="650px"
                 Height="450px">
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

{% previewsample "https://blazorplayground.syncfusion.com/embed/LNLRChLWXiMysIPj?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Sunburst Chart sized in pixel values](images/dimensions/sunburst-chart-size-in-pixel.webp)" %}

### In percentage values

By setting the [Width](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Width) and [Height](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfSunburstChart-1.html#Syncfusion_Blazor_Charts_SfSunburstChart_1_Height) properties to percentage values, the chart dimensions are calculated relative to its parent container. For example, setting Width and Height to `100%` makes the chart fill the available width and height of its parent container.

```cshtml

@using Syncfusion.Blazor.Charts

<SfSunburstChart TItem="RegionData"
                 Title="Population by Region"
                 DataSource="@Regions"
                 IdMemberPath="@nameof(RegionData.Id)"
                 ParentIdMemberPath="@nameof(RegionData.ParentId)"
                 LabelMemberPath="@nameof(RegionData.Label)"
                 ValueMemberPath="@nameof(RegionData.Population)"
                 Width="100%"
                 Height="100%">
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

{% previewsample "https://blazorplayground.syncfusion.com/embed/LDhniLrsIksLTnnD?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Sunburst Chart sized in percentage values](images/dimensions/sunburst-chart-size-in-percentage.webp)" %}

## See also

* [Appearance](./appearance)
* [Data Label](./data-label)
* [Tooltip](./tooltip)
* [Legend](./legend)
