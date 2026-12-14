---
layout: post
title: Blazor 3D Circular Chart Selection and Highlighting | Syncfusion®
description: Learn how to enable point selection, multi-selection, initial selection, hover highlighting, and tactile patterns in the Blazor 3D Circular Chart.
platform: chart-sdk
control: 3D Circular Chart
documentation: ug
keywords: Blazor 3D Circular Chart, SfCircularChart3D, selection, highlight, EnableSelection, SelectionPattern, EnableHighlight, HighlightPattern, SelectedDataIndex, Syncfusion Blazor Charts
appliesto: UI Component Suite, Chart SDK
---

# Blazor 3D Circular Chart Selection and Highlighting

Selection and highlighting let users focus on individual slices of the `Blazor 3D Circular Chart`. Selection marks a slice when it is clicked or tapped, whereas highlighting emphasizes a slice while the pointer hovers over it. Both features can use a fill color or a tactile pattern so that the emphasized slice remains distinguishable without relying on color alone.

Selection and highlighting are configured through properties on `SfCircularChart3D`. Slices that must be selected when the chart loads are defined with the `CircularChart3DSelectedDataIndexes` child component.

N> **Default values:** `EnableSelection` is `false`, `SelectionPattern` is `SelectionPattern.None`, `AllowMultiSelection` is `false`, `EnableHighlight` is `false`, `HighlightPattern` is `SelectionPattern.None`, and `HighlightColor` is empty, which keeps the series color.

## Point selection

Set the `EnableSelection` property of `SfCircularChart3D` to `true` to select a slice by clicking or tapping it. Clicking the selected slice again clears the selection.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Annual Sales by Product Category" Depth="60" Tilt="-35" RotationAngle="20" EnableSelection="true">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@SalesData" XName="Category" YName="Sales" Name="Sales">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class CategorySales
    {
        public string Category { get; set; }
        public double Sales { get; set; }
    }
    public List<CategorySales> SalesData = new List<CategorySales>
    {
        new CategorySales { Category = "Electronics", Sales = 35 },
        new CategorySales { Category = "Clothing", Sales = 25 },
        new CategorySales { Category = "Groceries", Sales = 20 },
        new CategorySales { Category = "Furniture", Sales = 12 },
        new CategorySales { Category = "Toys", Sales = 8 },
    };
}
```

![Blazor 3D Circular Chart - Point selection](images/selection-and-highlighting/blazor-3d-circular-chart-point-selection.webp)

### Multiple selection

Set the `AllowMultiSelection` property to `true` to select more than one slice. Each click toggles the selection state of the clicked slice and leaves the other selected slices unchanged.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Annual Sales by Product Category" Depth="60" Tilt="-40" RotationAngle="40" EnableSelection="true" AllowMultiSelection="true">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@SalesData" XName="Category" YName="Sales" Name="Sales">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class CategorySales
    {
        public string Category { get; set; }
        public double Sales { get; set; }
    }
    public List<CategorySales> SalesData = new List<CategorySales>
    {
        new CategorySales { Category = "Electronics", Sales = 35 },
        new CategorySales { Category = "Clothing", Sales = 25 },
        new CategorySales { Category = "Groceries", Sales = 20 },
        new CategorySales { Category = "Furniture", Sales = 12 },
        new CategorySales { Category = "Toys", Sales = 8 },
    };
}
```

![Blazor 3D Circular Chart - Multiple selection](images/selection-and-highlighting/blazor-3d-circular-chart-multiple-selection.webp)

### Initial selection

Use the `CircularChart3DSelectedDataIndexes` component to select slices when the chart is rendered. Add a `CircularChart3DSelectedDataIndex` for each slice, and set its `Series` and `Point` properties to the zero-based indexes of the series and the point. The default value of both properties is `0`.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Annual Sales by Product Category" Depth="70" Tilt="-30" RotationAngle="30" EnableSelection="true">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@SalesData" XName="Category" YName="Sales" Name="Sales">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DSelectedDataIndexes>
        <CircularChart3DSelectedDataIndex Series="0" Point="0"></CircularChart3DSelectedDataIndex>
    </CircularChart3DSelectedDataIndexes>
</SfCircularChart3D>
@code {
    public class CategorySales
    {
        public string Category { get; set; }
        public double Sales { get; set; }
    }
    public List<CategorySales> SalesData = new List<CategorySales>
    {
        new CategorySales { Category = "Electronics", Sales = 35 },
        new CategorySales { Category = "Clothing", Sales = 25 },
        new CategorySales { Category = "Groceries", Sales = 20 },
        new CategorySales { Category = "Furniture", Sales = 12 },
        new CategorySales { Category = "Toys", Sales = 8 },
    };
}
```

![Blazor 3D Circular Chart - Initial selection](images/selection-and-highlighting/blazor-3d-circular-chart-initial-selection.webp)

### Selection pattern

The `SelectionPattern` property fills the selected slices with a tactile SVG pattern, which helps users who cannot distinguish the selected state by color. The available patterns are:

* `None` - Applies no pattern; the slice keeps its fill color. This is the default value.
* `Chessboard` - Fills the slice with the chessboard pattern.
* `Dots` - Fills the slice with the dots pattern.
* `DiagonalForward` - Fills the slice with the diagonal forward pattern.
* `Crosshatch` - Fills the slice with the crosshatch pattern.
* `Pacman` - Fills the slice with the Pacman pattern.
* `DiagonalBackward` - Fills the slice with the diagonal backward pattern.
* `Grid` - Fills the slice with the grid pattern.
* `Turquoise` - Fills the slice with the turquoise pattern.
* `Star` - Fills the slice with the star pattern.
* `Triangle` - Fills the slice with the triangle pattern.
* `Circle` - Fills the slice with the circle pattern.
* `Tile` - Fills the slice with the tile pattern.
* `HorizontalDash` - Fills the slice with the horizontal dash pattern.
* `VerticalDash` - Fills the slice with the vertical dash pattern.
* `Rectangle` - Fills the slice with the rectangle pattern.
* `Box` - Fills the slice with the box pattern.
* `VerticalStripe` - Fills the slice with the vertical stripe pattern.
* `HorizontalStripe` - Fills the slice with the horizontal stripe pattern.
* `Bubble` - Fills the slice with the bubble pattern.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Annual Sales by Product Category" Depth="60" Tilt="-35" RotationAngle="60" EnableSelection="true" SelectionPattern="SelectionPattern.Dots">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@SalesData" XName="Category" YName="Sales" Name="Sales">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class CategorySales
    {
        public string Category { get; set; }
        public double Sales { get; set; }
    }
    public List<CategorySales> SalesData = new List<CategorySales>
    {
        new CategorySales { Category = "Electronics", Sales = 35 },
        new CategorySales { Category = "Clothing", Sales = 25 },
        new CategorySales { Category = "Groceries", Sales = 20 },
        new CategorySales { Category = "Furniture", Sales = 12 },
        new CategorySales { Category = "Toys", Sales = 8 },
    };
}
```

![Blazor 3D Circular Chart - Selection pattern](images/selection-and-highlighting/blazor-3d-circular-chart-selection-pattern.webp)

## Hover highlighting

Set the `EnableHighlight` property to `true` to emphasize the slice under the pointer. Use the `HighlightColor` property to change the fill color of the highlighted slice, or the `HighlightPattern` property to fill it with a tactile pattern. When neither is set, the series color is kept.

### Highlight color

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Annual Sales by Product Category" Depth="50" Tilt="-40" RotationAngle="20" EnableHighlight="true" HighlightColor="#ff6b6b">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@SalesData" XName="Category" YName="Sales" Name="Sales">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class CategorySales
    {
        public string Category { get; set; }
        public double Sales { get; set; }
    }
    public List<CategorySales> SalesData = new List<CategorySales>
    {
        new CategorySales { Category = "Electronics", Sales = 35 },
        new CategorySales { Category = "Clothing", Sales = 25 },
        new CategorySales { Category = "Groceries", Sales = 20 },
        new CategorySales { Category = "Furniture", Sales = 12 },
        new CategorySales { Category = "Toys", Sales = 8 },
    };
}
```

![Blazor 3D Circular Chart - Highlight color](images/selection-and-highlighting/blazor-3d-circular-chart-highlight-color.webp)

### Highlight pattern

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Annual Sales by Product Category" Depth="60" Tilt="-30" RotationAngle="45" EnableHighlight="true" HighlightPattern="SelectionPattern.Crosshatch">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@SalesData" XName="Category" YName="Sales" Name="Sales">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
@code {
    public class CategorySales
    {
        public string Category { get; set; }
        public double Sales { get; set; }
    }
    public List<CategorySales> SalesData = new List<CategorySales>
    {
        new CategorySales { Category = "Electronics", Sales = 35 },
        new CategorySales { Category = "Clothing", Sales = 25 },
        new CategorySales { Category = "Groceries", Sales = 20 },
        new CategorySales { Category = "Furniture", Sales = 12 },
        new CategorySales { Category = "Toys", Sales = 8 },
    };
}
```

![Blazor 3D Circular Chart - Highlight pattern](images/selection-and-highlighting/blazor-3d-circular-chart-highlight-pattern.webp)

N> Use the `SelectionChanged` event to respond when the selection changes. Refer to the [Events](./events#selectionchanged) page for details.

## See also

* [Appearance](./appearance)
* [Legend](./legend)
* [Tooltip](./tooltip)
* [Accessibility](./accessibility)
* [Events](./events)
* [Getting started with Blazor Web App](./getting-started-with-web-app)
