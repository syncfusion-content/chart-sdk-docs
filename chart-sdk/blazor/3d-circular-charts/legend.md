---
layout: post
title: Blazor 3D Circular Chart Legend | Syncfusion®
description: Enable and customize the Blazor 3D Circular Chart legend, including position, alignment, toggling, paging, title, shape, and text style.
platform: chart-sdk
control: 3D Circular Chart
documentation: ug
keywords: Blazor 3D Circular Chart, SfCircularChart3D, legend, legend position, legend alignment, legend paging, legend shape, legend title, Syncfusion Blazor Charts
appliesto: UI Component Suite, Chart SDK
---

# Blazor 3D Circular Chart Legend

The legend of the Blazor 3D Circular Chart lists the slices of the series, each with a shape and the text of its point. It helps you identify the slices and interact with them. You can control its visibility, position, and alignment, enable interactions such as toggling and highlighting slices, and customize its title, shapes, text, and surrounding area.

## Show or hide the legend

Set the [Visible](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_Visible) property of [CircularChart3DLegendSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html) to `true` to display the legend, or to `false` to hide it. By default, [ToggleVisibility](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_ToggleVisibility) is `true`, so selecting a legend item hides or shows its slice. Set `ToggleVisibility` to `false` to turn this behavior off.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-35" RotationAngle="20">
    <CircularChart3DLegendSettings Visible="true"></CircularChart3DLegendSettings>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@ExpenseData" XName="Category" YName="Amount" Name="Expense">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class HouseholdExpense
    {
        public string Category { get; set; } = string.Empty;
        public double Amount { get; set; }
    }
    private List<HouseholdExpense> ExpenseData = new List<HouseholdExpense>
    {
        new HouseholdExpense { Category = "Housing", Amount = 32 },
        new HouseholdExpense { Category = "Food", Amount = 18 },
        new HouseholdExpense { Category = "Transport", Amount = 14 },
        new HouseholdExpense { Category = "Healthcare", Amount = 9 },
        new HouseholdExpense { Category = "Education", Amount = 8 },
        new HouseholdExpense { Category = "Entertainment", Amount = 7 },
        new HouseholdExpense { Category = "Savings", Amount = 6 },
        new HouseholdExpense { Category = "Utilities", Amount = 4 },
        new HouseholdExpense { Category = "Others", Amount = 2 },
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/LtBHCBsEzoWcTHrq?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with a legend](images/legend/blazor-3d-circular-chart-show-or-hide-the-legend.webp)" %}

## Position and alignment

The [Position](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_Position) property places the legend by using the [LegendPosition](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.LegendPosition.html) enum. The available values are:

* `Auto` - Places the legend on the right when the chart width is greater than its height, otherwise at the bottom.
* `Top`, `Bottom`, `Left`, and `Right` - Places the legend at the specified side of the chart.
* `Custom` - Places the legend at the coordinates given by the [CircularChart3DLocation](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLocation.html) component.

Use the [Alignment](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_Alignment) property to align the legend to the `Near`, `Center`, or `Far` side of the chart.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-30" RotationAngle="0">
    <CircularChart3DLegendSettings Visible="true" Position="LegendPosition.Bottom" Alignment="Alignment.Far">
        <CircularChart3DLegendTextStyle Size="14px"></CircularChart3DLegendTextStyle>
    </CircularChart3DLegendSettings>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@ExpenseData" XName="Category" YName="Amount" Name="Expense">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class HouseholdExpense
    {
        public string Category { get; set; } = string.Empty;
        public double Amount { get; set; }
    }
    private List<HouseholdExpense> ExpenseData = new List<HouseholdExpense>
    {
        new HouseholdExpense { Category = "Housing", Amount = 32 },
        new HouseholdExpense { Category = "Food", Amount = 18 },
        new HouseholdExpense { Category = "Transport", Amount = 14 },
        new HouseholdExpense { Category = "Healthcare", Amount = 9 },
        new HouseholdExpense { Category = "Education", Amount = 8 },
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/VXLnWLWYySGmwLoX?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with the legend aligned to the far end](images/legend/blazor-3d-circular-chart-legend-alignment.webp)" %}

## Legend customization

### Legend paging

When the legend items do not fit in the available area, the legend is split into pages with navigation buttons. This behavior is controlled by the [AllowPaging](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_AllowPaging) property, whose default value is `true`. Use the [Width](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_Width) and [Height](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_Height) properties to restrict the legend size. Set `AllowPaging` to `false` to disable paging.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="50" Tilt="-30" RotationAngle="45">
    <CircularChart3DLegendSettings Visible="true" Position="LegendPosition.Right" Height="120px" Width="120px" AllowPaging="true"></CircularChart3DLegendSettings>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@ExpenseData" XName="Category" YName="Amount" Name="Expense">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class HouseholdExpense
    {
        public string Category { get; set; } = string.Empty;
        public double Amount { get; set; }
    }
    private List<HouseholdExpense> ExpenseData = new List<HouseholdExpense>
    {
        new HouseholdExpense { Category = "Housing", Amount = 32 },
        new HouseholdExpense { Category = "Food", Amount = 18 },
        new HouseholdExpense { Category = "Transport", Amount = 14 },
        new HouseholdExpense { Category = "Healthcare", Amount = 9 },
        new HouseholdExpense { Category = "Education", Amount = 8 },
        new HouseholdExpense { Category = "Entertainment", Amount = 7 },
        new HouseholdExpense { Category = "Savings", Amount = 6 },
        new HouseholdExpense { Category = "Utilities", Amount = 4 },
        new HouseholdExpense { Category = "Others", Amount = 2 },
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/VZrnMLWasCGEPmwd?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with a paged legend](images/legend/blazor-3d-circular-chart-legend-paging.webp)" %}

## Legend title, shapes, and styling

### Legend title

The [Title](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_Title) property adds a title to the legend. The [TitlePosition](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_TitlePosition) property places it at the `Top`, `Bottom`, `Right`, or `Left` of the legend by using the [Chart3DLegendTitlePosition](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.Chart3DLegendTitlePosition.html) enum. The [MaximumTitleWidth](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_MaximumTitleWidth) property restricts the title width in pixels, and the [CircularChart3DLegendTitleStyle](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendTitleStyle.html) component customizes the title font through the `Size`, `Color`, `FontFamily`, `FontWeight`, `FontStyle`, and `Opacity` properties.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-35" RotationAngle="10">
    <CircularChart3DLegendSettings Visible="true" Title="Expense categories" TitlePosition="Chart3DLegendTitlePosition.Top" MaximumTitleWidth="120">
        <CircularChart3DLegendTitleStyle Size="16px" Color="#498fff" FontWeight="600"></CircularChart3DLegendTitleStyle>
    </CircularChart3DLegendSettings>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@ExpenseData" XName="Category" YName="Amount" Name="Expense">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class HouseholdExpense
    {
        public string Category { get; set; } = string.Empty;
        public double Amount { get; set; }
    }
    private List<HouseholdExpense> ExpenseData = new List<HouseholdExpense>
    {
        new HouseholdExpense { Category = "Housing", Amount = 32 },
        new HouseholdExpense { Category = "Food", Amount = 18 },
        new HouseholdExpense { Category = "Transport", Amount = 14 },
        new HouseholdExpense { Category = "Healthcare", Amount = 9 },
        new HouseholdExpense { Category = "Education", Amount = 8 },
        new HouseholdExpense { Category = "Entertainment", Amount = 7 },
        new HouseholdExpense { Category = "Savings", Amount = 6 },
        new HouseholdExpense { Category = "Utilities", Amount = 4 },
        new HouseholdExpense { Category = "Others", Amount = 2 },
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/LtLxWViEndYgZKcY?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with a legend title](images/legend/blazor-3d-circular-chart-legend-title.webp)" %}

### Legend shape

The [LegendShape](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSeries.html#Syncfusion_Blazor_Chart3D_CircularChart3DSeries_LegendShape) property of [CircularChart3DSeries](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSeries.html) changes the shape of the legend icons. The default value is `LegendShape.SeriesType`. The available values are:

* `SeriesType` - Displays the default shape for the series type, which is a pie or doughnut glyph for the 3D Circular Chart.
* `Circle` - Displays a circle.
* `Rectangle` - Displays a rectangle.
* `Triangle` - Displays a triangle.
* `Diamond` - Displays a diamond.
* `Cross` - Displays a cross.
* `Multiply` - Displays a multiplication sign.
* `HorizontalLine` - Displays a horizontal line.
* `VerticalLine` - Displays a vertical line.
* `Pentagon` - Displays a pentagon.
* `InvertedTriangle` - Displays an inverted triangle.

To use your own icon, set the [LegendImageUrl](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSeries.html#Syncfusion_Blazor_Chart3D_CircularChart3DSeries_LegendImageUrl) property of the series to the URL of an image.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-40" RotationAngle="60">
    <CircularChart3DLegendSettings Visible="true"></CircularChart3DLegendSettings>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@ExpenseData" XName="Category" YName="Amount" Name="Expense" LegendShape="LegendShape.Diamond">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class HouseholdExpense
    {
        public string Category { get; set; } = string.Empty;
        public double Amount { get; set; }
    }
    private List<HouseholdExpense> ExpenseData = new List<HouseholdExpense>
    {
        new HouseholdExpense { Category = "Housing", Amount = 32 },
        new HouseholdExpense { Category = "Food", Amount = 18 },
        new HouseholdExpense { Category = "Transport", Amount = 14 },
        new HouseholdExpense { Category = "Healthcare", Amount = 9 },
        new HouseholdExpense { Category = "Education", Amount = 8 },
        new HouseholdExpense { Category = "Entertainment", Amount = 7 },
        new HouseholdExpense { Category = "Savings", Amount = 6 },
        new HouseholdExpense { Category = "Utilities", Amount = 4 },
        new HouseholdExpense { Category = "Others", Amount = 2 },
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/LXBRMVMEtkJoIQJT?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with custom legend shapes](images/legend/blazor-3d-circular-chart-legend-shape.webp)" %}

### Shape size

The [ShapeWidth](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_ShapeWidth) and [ShapeHeight](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_ShapeHeight) properties set the size of the legend shape in pixels. The [ShapePadding](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_ShapePadding) property sets the space between the shape and its text.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="50" Tilt="-35" RotationAngle="35">
    <CircularChart3DLegendSettings Visible="true" ShapeWidth="16" ShapeHeight="16" ShapePadding="10"></CircularChart3DLegendSettings>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@ExpenseData" XName="Category" YName="Amount" Name="Expense">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class HouseholdExpense
    {
        public string Category { get; set; } = string.Empty;
        public double Amount { get; set; }
    }
    private List<HouseholdExpense> ExpenseData = new List<HouseholdExpense>
    {
        new HouseholdExpense { Category = "Housing", Amount = 32 },
        new HouseholdExpense { Category = "Food", Amount = 18 },
        new HouseholdExpense { Category = "Transport", Amount = 14 },
        new HouseholdExpense { Category = "Healthcare", Amount = 9 },
        new HouseholdExpense { Category = "Education", Amount = 8 },
        new HouseholdExpense { Category = "Entertainment", Amount = 7 },
        new HouseholdExpense { Category = "Savings", Amount = 6 },
        new HouseholdExpense { Category = "Utilities", Amount = 4 },
        new HouseholdExpense { Category = "Others", Amount = 2 },
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/BjhnWVMaDqQjeRUh?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with larger legend shapes](images/legend/blazor-3d-circular-chart-shape-size.webp)" %}

### Legend text wrap

The [TextWrap](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_TextWrap) property wraps long legend text, and the [TextOverflow](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_TextOverflow) property specifies whether text that still exceeds the available width is shortened by using the [LabelOverflow](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.LabelOverflow.html) enum. The default value is `LabelOverflow.Ellipse`. The available values are:

* `Ellipse` - Trims legend text that does not fit and ends it with an ellipsis.
* `Clip` - Cuts legend text after the last character that fits.

Use the [MaxWidth](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_MaxWidth) property to restrict the width of each legend label in pixels.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-30" RotationAngle="15">
    <CircularChart3DLegendSettings Visible="true" Position="LegendPosition.Right" MaxWidth="80" TextWrap="TextWrap.Wrap" TextOverflow="LabelOverflow.Ellipse"></CircularChart3DLegendSettings>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@ExpenseData" XName="Category" YName="Amount" Name="Expense">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class HouseholdExpense
    {
        public string Category { get; set; } = string.Empty;
        public double Amount { get; set; }
    }
    private List<HouseholdExpense> ExpenseData = new List<HouseholdExpense>
    {
        new HouseholdExpense { Category = "Housing and rent payments", Amount = 32 },
        new HouseholdExpense { Category = "Food and groceries", Amount = 18 },
        new HouseholdExpense { Category = "Transport and fuel costs", Amount = 14 },
        new HouseholdExpense { Category = "Healthcare and insurance", Amount = 9 },
        new HouseholdExpense { Category = "Education and training", Amount = 8 },
        new HouseholdExpense { Category = "Entertainment and leisure", Amount = 7 },
        new HouseholdExpense { Category = "Savings and investments", Amount = 6 },
        new HouseholdExpense { Category = "Utilities and bills", Amount = 4 },
        new HouseholdExpense { Category = "Other expenses", Amount = 2 },
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/BZrnsLMkDvNbLNPw?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with wrapped legend text](images/legend/blazor-3d-circular-chart-text-wrap-and-overflow.webp)" %}

### Background, border, and margin

The [Background](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_Background) and [Opacity](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_Opacity) properties set the fill of the legend area. The [CircularChart3DBorder](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DBorder.html) component adds a border with the [Color](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DBorder.html#Syncfusion_Blazor_Chart3D_CircularChart3DBorder_Color) and [Width](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DBorder.html#Syncfusion_Blazor_Chart3D_CircularChart3DBorder_Width) properties, and the [CircularChart3DLegendMargin](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendMargin.html) component sets the [Left](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendMargin.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendMargin_Left), [Right](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendMargin.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendMargin_Right), [Top](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendMargin.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendMargin_Top), and [Bottom](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendMargin.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendMargin_Bottom) space around the legend. The [Padding](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_Padding) and [ItemPadding](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_ItemPadding) properties adjust the inner spacing of the legend and the gap between items.

N> The [CircularChart3DLegendBorder](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendBorder.html) component can also be used inside [CircularChart3DLegendSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html) instead of [CircularChart3DBorder](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DBorder.html). It derives from `CircularChart3DBorder` and has the same `Color` (default is an empty string) and `Width` (default is `0`) properties.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="70" Tilt="-35" RotationAngle="30">
    <CircularChart3DLegendSettings Visible="true" Position="LegendPosition.Right" Background="#f0f4ff" Opacity="0.9" Padding="10" ItemPadding="14">
        <CircularChart3DLegendBorder Color="#498fff" Width="1"></CircularChart3DLegendBorder>
        <CircularChart3DLegendTextStyle Size="16px" Color="#333333" FontWeight="600" FontFamily="Segoe UI" FontStyle="Italic"></CircularChart3DLegendTextStyle>
        <CircularChart3DLegendMargin Left="10" Right="10" Top="10" Bottom="10"></CircularChart3DLegendMargin>
    </CircularChart3DLegendSettings>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@ExpenseData" XName="Category" YName="Amount" Name="Expense">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class HouseholdExpense
    {
        public string Category { get; set; } = string.Empty;
        public double Amount { get; set; }
    }
    private List<HouseholdExpense> ExpenseData = new List<HouseholdExpense>
    {
        new HouseholdExpense { Category = "Housing", Amount = 32 },
        new HouseholdExpense { Category = "Food", Amount = 18 },
        new HouseholdExpense { Category = "Transport", Amount = 14 },
        new HouseholdExpense { Category = "Healthcare", Amount = 9 },
        new HouseholdExpense { Category = "Education", Amount = 8 },
        new HouseholdExpense { Category = "Entertainment", Amount = 7 },
        new HouseholdExpense { Category = "Savings", Amount = 6 },
        new HouseholdExpense { Category = "Utilities", Amount = 4 },
        new HouseholdExpense { Category = "Others", Amount = 2 },
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/rtBnWBikaqAoydSg?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with a legend that has a background, border, and margin](images/legend/blazor-3d-circular-chart-background-border-and-margin.webp)" %}

### Legend item order

The [Reverse](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_Reverse) property reverses the order of the legend items, and the [IsInversed](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_IsInversed) property mirrors the horizontal layout direction of the legend items, so they flow from right to left instead of left to right. The default value of both properties is `false`.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-40" RotationAngle="50">
    <CircularChart3DLegendSettings Visible="true" Reverse="true" IsInversed="true"></CircularChart3DLegendSettings>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@ExpenseData" XName="Category" YName="Amount" Name="Expense">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class HouseholdExpense
    {
        public string Category { get; set; } = string.Empty;
        public double Amount { get; set; }
    }
    private List<HouseholdExpense> ExpenseData = new List<HouseholdExpense>
    {
        new HouseholdExpense { Category = "Housing", Amount = 32 },
        new HouseholdExpense { Category = "Food", Amount = 18 },
        new HouseholdExpense { Category = "Transport", Amount = 14 },
        new HouseholdExpense { Category = "Healthcare", Amount = 9 },
        new HouseholdExpense { Category = "Education", Amount = 8 },
        new HouseholdExpense { Category = "Entertainment", Amount = 7 },
        new HouseholdExpense { Category = "Savings", Amount = 6 },
        new HouseholdExpense { Category = "Utilities", Amount = 4 },
        new HouseholdExpense { Category = "Others", Amount = 2 },
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/LZVxCrMOsyioBeLQ?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart with the legend items in reverse order](images/legend/blazor-3d-circular-chart-legend-item-order.webp)" %}

## See also

* [Appearance](./appearance)
* [Pie and doughnut](./pie-and-donut)
* [Empty points](./working-with-data#empty-points)
* [Data label](./data-label)
* [Tooltip](./tooltip)
* [Blazor 3D Chart legend](../3d-charts/legend)
