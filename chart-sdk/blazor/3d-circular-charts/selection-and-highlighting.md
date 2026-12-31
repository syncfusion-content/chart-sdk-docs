---
layout: post
title: Blazor 3D Circular Chart Selection | Syncfusion®
description: Enable slice selection, multiple selection, initial selection, hover highlighting, and patterns in the Blazor 3D Circular Chart.
platform: chart-sdk
control: 3D Circular Chart
documentation: ug
keywords: Blazor 3D Circular Chart, SfCircularChart3D, selection, highlight, EnableSelection, SelectionPattern, EnableHighlight, HighlightPattern, SelectedDataIndex, Syncfusion Blazor Charts
appliesto: UI Component Suite, Chart SDK
---

# Blazor 3D Circular Chart Selection and Highlighting

Selection and highlighting let users focus on individual slices of the Blazor 3D Circular Chart. Selection marks a slice when it is clicked or tapped, whereas highlighting emphasizes a slice while the pointer hovers over it. Both features can use a fill color or a pattern so that the emphasized slice remains distinguishable without relying on color alone.

N> When you select a slice, its legend item is also selected.

## Point selection

Set the [EnableSelection](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_EnableSelection) property to `true` to select a slice by clicking or tapping it. Clicking the selected slice again clears the selection.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-35" RotationAngle="20" EnableSelection="true">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@SalesData" XName="Category" YName="Sales" Name="Sales">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class CategorySales
    {
        public string Category { get; set; } = string.Empty;
        public double Sales { get; set; }
    }
    private List<CategorySales> SalesData = new List<CategorySales>
    {
        new CategorySales { Category = "Electronics", Sales = 35 },
        new CategorySales { Category = "Clothing", Sales = 25 },
        new CategorySales { Category = "Groceries", Sales = 20 },
        new CategorySales { Category = "Furniture", Sales = 12 },
        new CategorySales { Category = "Toys", Sales = 8 },
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/rXBnCVsEbjSLpMdv?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with a selected slice](images/selection-and-highlighting/blazor-3d-circular-chart-point-selection.webp)" %}

### Multiple selection

Set the [AllowMultiSelection](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_AllowMultiSelection) property to `true` to select more than one slice. Each click toggles the selection state of the clicked slice and leaves the other selected slices unchanged.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="70" Tilt="-30" RotationAngle="30" EnableSelection="true" AllowMultiSelection="true">
    <CircularChart3DLegendSettings Visible="true" Position="LegendPosition.Right"></CircularChart3DLegendSettings>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@SalesData" XName="Category" YName="Sales" Name="Sales">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class CategorySales
    {
        public string Category { get; set; } = string.Empty;
        public double Sales { get; set; }
    }
    private List<CategorySales> SalesData = new List<CategorySales>
    {
        new CategorySales { Category = "Electronics", Sales = 35 },
        new CategorySales { Category = "Clothing", Sales = 25 },
        new CategorySales { Category = "Groceries", Sales = 20 },
        new CategorySales { Category = "Furniture", Sales = 12 },
        new CategorySales { Category = "Toys", Sales = 8 },
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/VjrxChikAnSUqnAw?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with several selected slices](images/selection-and-highlighting/blazor-3d-circular-chart-multiple-selection.webp)" %}

### Selection during initial loading

Use the [CircularChart3DSelectedDataIndexes](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSelectedDataIndexes.html) component to select slices when the chart is rendered. Add a [CircularChart3DSelectedDataIndex](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSelectedDataIndex.html) for each slice, and set its [Series](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSelectedDataIndex.html#Syncfusion_Blazor_Chart3D_CircularChart3DSelectedDataIndex_Series) and [Point](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSelectedDataIndex.html#Syncfusion_Blazor_Chart3D_CircularChart3DSelectedDataIndex_Point) properties to the zero-based indexes of the series and the point. The default value of both properties is `0`.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="70" Tilt="-45" EnableSelection="true" SelectionPattern="SelectionPattern.Grid">
    <CircularChart3DLegendSettings Visible="true" Position="LegendPosition.Right"></CircularChart3DLegendSettings>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@SalesData" XName="Category" YName="Sales" Name="Sales">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DSelectedDataIndexes>
        <CircularChart3DSelectedDataIndex Series="0" Point="1"></CircularChart3DSelectedDataIndex>
    </CircularChart3DSelectedDataIndexes>
</SfCircularChart3D>
@code {
    public class CategorySales
    {
        public string Category { get; set; } = string.Empty;
        public double Sales { get; set; }
    }
    private List<CategorySales> SalesData = new List<CategorySales>
    {
        new CategorySales { Category = "Electronics", Sales = 35 },
        new CategorySales { Category = "Clothing", Sales = 25 },
        new CategorySales { Category = "Groceries", Sales = 20 },
        new CategorySales { Category = "Furniture", Sales = 12 },
        new CategorySales { Category = "Toys", Sales = 8 },
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/VXLdihMaNvJrtvsn?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with slices selected when it loads](images/selection-and-highlighting/blazor-3d-circular-chart-initial-selection.webp)" %}

## Hover highlighting

Set the [EnableHighlight](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_EnableHighlight) property to `true` to emphasize the slice under the pointer. Use the [HighlightColor](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_HighlightColor) property to change the fill color of the highlighted slice, or the [HighlightPattern](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_HighlightPattern) property to fill it with a pattern. When neither is set, the highlighted slice keeps its own color and the other slices fade.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="50" Tilt="-40" RotationAngle="20" EnableHighlight="true" HighlightColor="green">
    <CircularChart3DLegendSettings Visible="true" Position="LegendPosition.Right"></CircularChart3DLegendSettings>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@SalesData" XName="Category" YName="Sales" Name="Sales">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class CategorySales
    {
        public string Category { get; set; } = string.Empty;
        public double Sales { get; set; }
    }
    private List<CategorySales> SalesData = new List<CategorySales>
    {
        new CategorySales { Category = "Electronics", Sales = 35 },
        new CategorySales { Category = "Clothing", Sales = 25 },
        new CategorySales { Category = "Groceries", Sales = 20 },
        new CategorySales { Category = "Furniture", Sales = 12 },
        new CategorySales { Category = "Toys", Sales = 8 },
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/VNhHsBMaQjszVIzP?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with a custom highlight color on a hovered slice](images/selection-and-highlighting/blazor-3d-circular-chart-highlight-color.webp)" %}

N> Use the `SelectionChanged` event to respond when the selection changes. Refer to the [Events](./events#selectionchanged) page for details.

## See also

* [Appearance](./appearance)
* [Legend](./legend)
* [Tooltip](./tooltip)
* [Accessibility](./accessibility)
* [Events](./events)
* [Blazor 3D Chart selection](../3d-charts/selection)
