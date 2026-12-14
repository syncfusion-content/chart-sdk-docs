---
layout: post
title: Blazor 3D Circular Chart Legend Examples | Syncfusion®
description: Learn how to enable and customize the legend in the Blazor 3D Circular Chart, including position, alignment, toggling, highlighting, paging, and styling.
platform: chart-sdk
control: 3D Circular Chart
documentation: ug
keywords: Blazor 3D Circular Chart, SfCircularChart3D, legend, legend position, legend alignment, legend paging, legend shape, legend title, Syncfusion Blazor Charts
appliesto: UI Component Suite, Chart SDK
---

# Blazor 3D Circular Chart Legend

The legend of the `Blazor 3D Circular Chart` lists the slices of the series, each with a shape and the text of its point. It helps you identify the slices and interact with them. You can control its visibility, position, and alignment, enable interactions such as toggling and highlighting slices, and customize its title, shapes, text, and surrounding area.

The legend is configured through the `CircularChart3DLegendSettings` child component of `SfCircularChart3D`.

N> **Default values:** `Visible` is `true`, `Position` is `LegendPosition.Auto`, `Alignment` is `Alignment.Center`, `ToggleVisibility` is `true`, `EnableHighlight` is `false`, `AllowPaging` is `true`, `ShapeWidth` and `ShapeHeight` are `10`, `TitlePosition` is `Chart3DLegendTitlePosition.Top`, `TextWrap` is `TextWrap.Normal`, and `TextOverflow` is `LabelOverflow.Ellipse`.

## Legend visibility and positioning

### Show or hide the legend

Set the `Visible` property of `CircularChart3DLegendSettings` to `true` to display the legend, or to `false` to hide it.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Household Budget Allocation" Depth="60" Tilt="-35" RotationAngle="20">
    <CircularChart3DLegendSettings Visible="true"></CircularChart3DLegendSettings>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@ExpenseData" XName="Category" YName="Amount" Name="Expense">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class HouseholdExpense
    {
        public string Category { get; set; }
        public double Amount { get; set; }
    }
    public List<HouseholdExpense> ExpenseData = new List<HouseholdExpense>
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
```

![Blazor 3D Circular Chart - Show or hide the legend](images/legend/blazor-3d-circular-chart-show-or-hide-the-legend.webp)

### Legend position

The `Position` property places the legend by using the `LegendPosition` enum. The available values are:

* `Auto` - Places the legend on the right when the chart width is greater than its height, otherwise at the bottom.
* `Top`, `Bottom`, `Left`, and `Right` - Places the legend at the specified side of the chart.
* `Custom` - Places the legend at the coordinates given by the `CircularChart3DLocation` component.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Household Budget Allocation" Depth="60" Tilt="-40" RotationAngle="40">
    <CircularChart3DLegendSettings Visible="true" Position="LegendPosition.Bottom"></CircularChart3DLegendSettings>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@ExpenseData" XName="Category" YName="Amount" Name="Expense">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class HouseholdExpense
    {
        public string Category { get; set; }
        public double Amount { get; set; }
    }
    public List<HouseholdExpense> ExpenseData = new List<HouseholdExpense>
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
```

![Blazor 3D Circular Chart - Legend position](images/legend/blazor-3d-circular-chart-legend-position.webp)

To place the legend at a specific location, set `Position` to `LegendPosition.Custom` and add the `CircularChart3DLocation` component inside `CircularChart3DLegendSettings`. Its `X` and `Y` properties specify the horizontal and vertical position of the legend in pixels. The default value of both properties is `0`.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Household Budget Allocation" Depth="60" Tilt="-30" RotationAngle="0">
    <CircularChart3DLegendSettings Visible="true" Position="LegendPosition.Custom">
        <CircularChart3DLocation X="100" Y="40"></CircularChart3DLocation>
    </CircularChart3DLegendSettings>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@ExpenseData" XName="Category" YName="Amount" Name="Expense">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class HouseholdExpense
    {
        public string Category { get; set; }
        public double Amount { get; set; }
    }
    public List<HouseholdExpense> ExpenseData = new List<HouseholdExpense>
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
```

![Blazor 3D Circular Chart - Custom legend position](images/legend/blazor-3d-circular-chart-custom-legend-position.webp)

### Legend alignment

The `Alignment` property aligns the legend relative to the chart by using the `Alignment` enum. The available values are:

* `Near` - Aligns the legend to the near (start) edge.
* `Center` - Aligns the legend to the center. This is the default value.
* `Far` - Aligns the legend to the far (end) edge.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Household Budget Allocation" Depth="60" Tilt="-35" RotationAngle="30">
    <CircularChart3DLegendSettings Visible="true" Position="LegendPosition.Bottom" Alignment="Alignment.Far"></CircularChart3DLegendSettings>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@ExpenseData" XName="Category" YName="Amount" Name="Expense">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class HouseholdExpense
    {
        public string Category { get; set; }
        public double Amount { get; set; }
    }
    public List<HouseholdExpense> ExpenseData = new List<HouseholdExpense>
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
```

![Blazor 3D Circular Chart - Legend alignment](images/legend/blazor-3d-circular-chart-legend-alignment.webp)

## Interactive legend

### Toggle slice visibility

When the `ToggleVisibility` property is `true`, clicking a legend item shows or hides its slice. The remaining visible slices are redistributed to form a complete disc, and their percentages are recalculated. Set the property to `false` to disable this behavior.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Household Budget Allocation" Depth="70" Tilt="-40" RotationAngle="20">
    <CircularChart3DLegendSettings Visible="true" ToggleVisibility="true"></CircularChart3DLegendSettings>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@ExpenseData" XName="Category" YName="Amount" Name="Expense">
            <CircularChart3DDataLabelSettings Visible="true" Format="${point.x} : ${point.percentage}%" Position="CircularChart3DLabelPosition.Outside"></CircularChart3DDataLabelSettings>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class HouseholdExpense
    {
        public string Category { get; set; }
        public double Amount { get; set; }
    }
    public List<HouseholdExpense> ExpenseData = new List<HouseholdExpense>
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
```

![Blazor 3D Circular Chart - Toggle slice visibility](images/legend/blazor-3d-circular-chart-toggle-slice-visibility.webp)

### Legend paging

When the legend items do not fit in the available area, the legend is split into pages with navigation buttons. This behavior is controlled by the `AllowPaging` property, whose default value is `true`. Use the `Width` and `Height` properties to restrict the legend size. Set `AllowPaging` to `false` to disable paging.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Household Budget Allocation" Depth="50" Tilt="-30" RotationAngle="45">
    <CircularChart3DLegendSettings Visible="true" Position="LegendPosition.Right" Height="120px" Width="120px" AllowPaging="true"></CircularChart3DLegendSettings>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@ExpenseData" XName="Category" YName="Amount" Name="Expense">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class HouseholdExpense
    {
        public string Category { get; set; }
        public double Amount { get; set; }
    }
    public List<HouseholdExpense> ExpenseData = new List<HouseholdExpense>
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
```

![Blazor 3D Circular Chart - Legend paging](images/legend/blazor-3d-circular-chart-legend-paging.webp)

## Legend title, shapes, and styling

### Legend title

The `Title` property adds a title to the legend. The `TitlePosition` property places it at the `Top`, `Bottom`, `Right`, or `Left` of the legend by using the `Chart3DLegendTitlePosition` enum. The `MaximumTitleWidth` property restricts the title width in pixels, and the `CircularChart3DLegendTitleStyle` component customizes the title font through the `Size`, `Color`, `FontFamily`, `FontWeight`, `FontStyle`, and `Opacity` properties.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Household Budget Allocation" Depth="60" Tilt="-35" RotationAngle="10">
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
        public string Category { get; set; }
        public double Amount { get; set; }
    }
    public List<HouseholdExpense> ExpenseData = new List<HouseholdExpense>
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
```

![Blazor 3D Circular Chart - Legend title](images/legend/blazor-3d-circular-chart-legend-title.webp)

### Legend shape

The `LegendShape` property of `CircularChart3DSeries` changes the shape of the legend icons. The default value is `LegendShape.SeriesType`. The available values are:

* `SeriesType` - Displays the default shape for the series type, which is a pie or doughnut glyph for the 3D Circular Chart.
* `Circle` - Displays a circle.
* `Rectangle` - Displays a rectangle.
* `Triangle` - Displays a triangle.
* `Diamond` - Displays a diamond.
* `Cross` - Displays a cross.
* `Multiply` - Displays a multiplication sign.
* `ActualRect` - Displays an actual rectangle shape.
* `TargetRect` - Displays a target rectangle shape.
* `HorizontalLine` - Displays a horizontal line.
* `VerticalLine` - Displays a vertical line.
* `Pentagon` - Displays a pentagon.
* `InvertedTriangle` - Displays an inverted triangle.

To use your own icon, set the `LegendImageUrl` property of the series to the URL of an image.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Household Budget Allocation" Depth="60" Tilt="-40" RotationAngle="60">
    <CircularChart3DLegendSettings Visible="true"></CircularChart3DLegendSettings>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@ExpenseData" XName="Category" YName="Amount" Name="Expense" LegendShape="LegendShape.Diamond">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class HouseholdExpense
    {
        public string Category { get; set; }
        public double Amount { get; set; }
    }
    public List<HouseholdExpense> ExpenseData = new List<HouseholdExpense>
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
```

![Blazor 3D Circular Chart - Legend shape](images/legend/blazor-3d-circular-chart-legend-shape.webp)

### Legend image

Use the `LegendImageUrl` property of `CircularChart3DSeries` to specify the URL of an image used as the legend icon. When it is set, the image is drawn instead of the `LegendShape` glyph. The default value is an empty string.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Household Budget Allocation" Depth="50" Tilt="-30" RotationAngle="25">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@ExpenseData" XName="Category" YName="Amount" Name="Expense" LegendImageUrl="images/legend-icon.png">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
        <CircularChart3DLegendSettings Visible="true" ShapeWidth="22" ShapeHeight="22" ShapePadding="10" />
</SfCircularChart3D>
@code {
    public class HouseholdExpense
    {
        public string Category { get; set; }
        public double Amount { get; set; }
    }
    public List<HouseholdExpense> ExpenseData = new List<HouseholdExpense>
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
```

![Blazor 3D Circular Chart - Legend image](images/legend/blazor-3d-circular-chart-legend-image.webp)

### Shape size

The `ShapeWidth` and `ShapeHeight` properties set the size of the legend shape in pixels. The `ShapePadding` property sets the space between the shape and its text.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Household Budget Allocation" Depth="50" Tilt="-35" RotationAngle="35">
    <CircularChart3DLegendSettings Visible="true" ShapeWidth="16" ShapeHeight="16" ShapePadding="10"></CircularChart3DLegendSettings>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@ExpenseData" XName="Category" YName="Amount" Name="Expense">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class HouseholdExpense
    {
        public string Category { get; set; }
        public double Amount { get; set; }
    }
    public List<HouseholdExpense> ExpenseData = new List<HouseholdExpense>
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
```

![Blazor 3D Circular Chart - Shape size](images/legend/blazor-3d-circular-chart-shape-size.webp)

### Text wrap and overflow

The `TextWrap` property wraps long legend text, and the `TextOverflow` property specifies whether text that still exceeds the available width is shortened by using the `LabelOverflow` enum. The default value is `LabelOverflow.Ellipse`. The available values are:

* `Ellipse` - Trims legend text that does not fit and ends it with an ellipsis.
* `Clip` - Cuts legend text after the last character that fits.

Use the `MaxWidth` property to restrict the width of each legend label in pixels.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Household Budget Allocation" Depth="60" Tilt="-30" RotationAngle="15">
    <CircularChart3DLegendSettings Visible="true" Position="LegendPosition.Right" MaxWidth="80" TextWrap="TextWrap.Wrap" TextOverflow="LabelOverflow.Ellipse"></CircularChart3DLegendSettings>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@ExpenseData" XName="Category" YName="Amount" Name="Expense">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class HouseholdExpense
    {
        public string Category { get; set; }
        public double Amount { get; set; }
    }
    public List<HouseholdExpense> ExpenseData = new List<HouseholdExpense>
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
```

![Blazor 3D Circular Chart - Text wrap and overflow](images/legend/blazor-3d-circular-chart-text-wrap-and-overflow.webp)

### Background, border, and margin

The `Background` and `Opacity` properties set the fill of the legend area. The `CircularChart3DBorder` component adds a border with the `Color` and `Width` properties, and the `CircularChart3DLegendMargin` component sets the `Left`, `Right`, `Top`, and `Bottom` space around the legend. The `Padding` and `ItemPadding` properties adjust the inner spacing of the legend and the gap between items.

N> The `CircularChart3DLegendBorder` component can also be used inside `CircularChart3DLegendSettings` instead of `CircularChart3DBorder`. It derives from `CircularChart3DBorder` and has the same `Color` (default is an empty string) and `Width` (default is `0`) properties.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Household Budget Allocation" Depth="70" Tilt="-35" RotationAngle="30">
    <CircularChart3DLegendSettings Visible="true" Position="LegendPosition.Right" Background="#f0f4ff" Opacity="0.9" Padding="10" ItemPadding="14">
        <CircularChart3DBorder Color="#498fff" Width="1"></CircularChart3DBorder>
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
        public string Category { get; set; }
        public double Amount { get; set; }
    }
    public List<HouseholdExpense> ExpenseData = new List<HouseholdExpense>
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
```

![Blazor 3D Circular Chart - Background, border, and margin](images/legend/blazor-3d-circular-chart-background-border-and-margin.webp)

### Legend item order

The `Reverse` property reverses the order of the legend items, and the `IsInversed` property lays out the legend items in the inverse (right-to-left) direction. The default value of both properties is `false`.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Household Budget Allocation" Depth="60" Tilt="-40" RotationAngle="50">
    <CircularChart3DLegendSettings Visible="true" Reverse="true" IsInversed="true"></CircularChart3DLegendSettings>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@ExpenseData" XName="Category" YName="Amount" Name="Expense">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class HouseholdExpense
    {
        public string Category { get; set; }
        public double Amount { get; set; }
    }
    public List<HouseholdExpense> ExpenseData = new List<HouseholdExpense>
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
```

![Blazor 3D Circular Chart - Legend item order](images/legend/blazor-3d-circular-chart-legend-item-order.webp)

### Legend text style

The `CircularChart3DLegendTextStyle` component customizes the legend item text through the `Size`, `Color`, `FontFamily`, `FontWeight`, `FontStyle`, and `Opacity` properties.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Household Budget Allocation" Depth="55" Tilt="-35" RotationAngle="20">
    <CircularChart3DLegendSettings Visible="true">
        <CircularChart3DLegendTextStyle Size="14px" Color="#333333" FontWeight="600" FontFamily="Segoe UI"></CircularChart3DLegendTextStyle>
    </CircularChart3DLegendSettings>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@ExpenseData" XName="Category" YName="Amount" Name="Expense">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class HouseholdExpense
    {
        public string Category { get; set; }
        public double Amount { get; set; }
    }
    public List<HouseholdExpense> ExpenseData = new List<HouseholdExpense>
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
```

![Blazor 3D Circular Chart - Legend text style](images/legend/blazor-3d-circular-chart-legend-text-style.webp)

## See also

* [Appearance](./appearance)
* [Pie and doughnut](./pie-and-donut)
* [Empty points](./empty-points)
* [Data label](./data-label)
* [Tooltip](./tooltip)
* [Getting started with Blazor Web App](./getting-started-with-web-app)
