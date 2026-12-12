---
layout: post
title: Blazor 3D Circular Chart Appearance Examples | Syncfusion®
description: Learn how to customize the appearance of the Blazor 3D Circular Chart, including theme, palettes, background, border, margin, depth, tilt, and rotation.
platform: chart-sdk
control: 3D Circular Chart
documentation: ug
keywords: Blazor 3D Circular Chart, SfCircularChart3D, 3D chart depth, 3D chart tilt, 3D chart rotation, explode, Palettes, Theme, Syncfusion Blazor Charts
appliesto: UI Component Suite, Chart SDK
---

# Blazor 3D Circular Chart Appearance

The appearance of the `Blazor 3D Circular Chart` determines how slices and the surrounding chart area are rendered on the page. You can adjust the visual style using the depth, tilt, and rotation angle of the 3D view, slice explosion, built-in themes, a custom color palette, a background color or image, an outer border, layout margins, and the chart title and subtitle. Together these properties let the chart blend in with any application theme and make the 3D slices distinct and visually appealing.

The appearance of the Blazor 3D Circular Chart is configured through properties on `SfCircularChart3D` and `CircularChart3DSeries`, and through the `CircularChart3DBorder`, `CircularChart3DMargin`, `CircularChart3DTitleStyle`, and `CircularChart3DSubTitleStyle` child components.

N> **Default values:** `Depth` is `50`, `Tilt` is `0`, `RotationAngle` is `0`, `EnableRotation` is `false`, `Theme` is `Bootstrap5`, `Background` is empty and uses the background resolved from the active theme, `CircularChart3DBorder.Color` is empty, which renders a transparent border, `CircularChart3DBorder.Width` is `0`, the default margins are `10` on each side of `CircularChart3DMargin`, `EnableAnimation` is `true`, and `ExplodeOffset` is `30%`.

## Built-in themes

The 3D Circular Chart ships with built-in themes that control the overall look and feel of the chart, including slice colors, fonts, backgrounds, and supporting elements such as tooltips and legends. Set `Theme` on `SfCircularChart3D` to one of the available Syncfusion themes, such as `Bootstrap5`, `Tailwind`, `Fluent2`, `Material3`, or `HighContrast`, to match the visual style of your application. The default value is `Bootstrap5`.

```cshtml

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D

<SfCircularChart3D Title="Mobile Browser Statistics" Theme="Theme.Fluent2">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@StatisticsDetails" XName="Browser" YName="Users" Name="Browser">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>

    <CircularChart3DLegendSettings Visible="true"></CircularChart3DLegendSettings>
</SfCircularChart3D>

@code {
    public class Statistics
    {
        public string Browser { get; set; }
        public double Users { get; set; }
    }

    public List<Statistics> StatisticsDetails = new List<Statistics>
    {
        new Statistics { Browser = "Chrome", Users = 37 },
        new Statistics { Browser = "UC Browser", Users = 17 },
        new Statistics { Browser = "iPhone", Users = 19 },
        new Statistics { Browser = "Others", Users = 4 },
        new Statistics { Browser = "Opera", Users = 11 },
        new Statistics { Browser = "Android", Users = 12 },
    };
}

```

![Blazor 3D Circular Chart - Built-in themes](images/appearance/blazor-3d-circular-chart-built-in-themes.webp)

## Custom color palette

The 3D Circular Chart applies colors from the active theme by default. Pass an array of color values to the `Palettes` property to define a custom palette. Colors are applied sequentially to the slices. The `Palettes` property is available in both `SfCircularChart3D` and `CircularChart3DSeries`, and the palette set in the series takes precedence over the palette set in the chart.

### Chart-level palette

Set the `Palettes` property of `SfCircularChart3D` to apply the palette to all the series in the chart.

```cshtml

@using Syncfusion.Blazor.Chart3D

<SfCircularChart3D Title="Mobile Browser Statistics" Palettes="@Palettes">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@StatisticsDetails" XName="Browser" YName="Users" Name="Browser">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>

    <CircularChart3DLegendSettings Visible="true"></CircularChart3DLegendSettings>
</SfCircularChart3D>

@code {
    private string[] Palettes = new string[] { "#61EFCD", "#CDDE1F", "#FEC200", "#CA765A", "#2485FA", "#F57D7D" };

    public class Statistics
    {
        public string Browser { get; set; }
        public double Users { get; set; }
    }

    public List<Statistics> StatisticsDetails = new List<Statistics>
    {
        new Statistics { Browser = "Chrome", Users = 37 },
        new Statistics { Browser = "UC Browser", Users = 17 },
        new Statistics { Browser = "iPhone", Users = 19 },
        new Statistics { Browser = "Others", Users = 4 },
        new Statistics { Browser = "Opera", Users = 11 },
        new Statistics { Browser = "Android", Users = 12 },
    };
}

```

![Blazor 3D Circular Chart - Chart-level palette](images/appearance/blazor-3d-circular-chart-chart-level-palette.webp)

### Series-level palette

Set the `Palettes` property of `CircularChart3DSeries` to apply the palette to a specific series.

```cshtml

@using Syncfusion.Blazor.Chart3D

<SfCircularChart3D Title="Mobile Browser Statistics">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@StatisticsDetails" XName="Browser" YName="Users" Name="Browser" Palettes="@Palettes">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>

    <CircularChart3DLegendSettings Visible="true"></CircularChart3DLegendSettings>
</SfCircularChart3D>

@code {
    private string[] Palettes = new string[] { "#498fff", "#ffa060", "#ff68b6", "#81e2a1", "#9c6bff", "#f2c94c" };

    public class Statistics
    {
        public string Browser { get; set; }
        public double Users { get; set; }
    }

    public List<Statistics> StatisticsDetails = new List<Statistics>
    {
        new Statistics { Browser = "Chrome", Users = 37 },
        new Statistics { Browser = "UC Browser", Users = 17 },
        new Statistics { Browser = "iPhone", Users = 19 },
        new Statistics { Browser = "Others", Users = 4 },
        new Statistics { Browser = "Opera", Users = 11 },
        new Statistics { Browser = "Android", Users = 12 },
    };
}

```

![Blazor 3D Circular Chart - Series-level palette](images/appearance/blazor-3d-circular-chart-series-level-palette.webp)

## Chart size

Use the `Width` and `Height` properties of `SfCircularChart3D` to set the size of the chart in pixels (for example, `"600px"`) or as a percentage of the parent element (for example, `"100%"`). The default value of both properties is `100%`. A percentage height needs a parent element with a definite height; otherwise, a height of `450` pixels is used. Changing either value at runtime re-measures and re-renders the chart.

```cshtml

@using Syncfusion.Blazor.Chart3D

<SfCircularChart3D Title="Mobile Browser Statistics" Width="600px" Height="400px">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@StatisticsDetails" XName="Browser" YName="Users" Name="Browser">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>

    <CircularChart3DLegendSettings Visible="true"></CircularChart3DLegendSettings>
</SfCircularChart3D>

@code {
    public class Statistics
    {
        public string Browser { get; set; }
        public double Users { get; set; }
    }

    public List<Statistics> StatisticsDetails = new List<Statistics>
    {
        new Statistics { Browser = "Chrome", Users = 37 },
        new Statistics { Browser = "UC Browser", Users = 17 },
        new Statistics { Browser = "iPhone", Users = 19 },
        new Statistics { Browser = "Others", Users = 4 },
        new Statistics { Browser = "Opera", Users = 11 },
        new Statistics { Browser = "Android", Users = 12 },
    };
}

```

![Blazor 3D Circular Chart - Chart size](images/appearance/blazor-3d-circular-chart-chart-size.webp)

## Chart element attributes

Use the following properties of `SfCircularChart3D` to configure the chart container element:

* `ID`: Sets the `id` attribute of the chart container. When it is not set, the chart uses a generated id made of `circularchart3d-` followed by eight characters.
* `CustomClass`: Adds a CSS class to the chart container. The default value is an empty string.
* `TabIndex`: Sets the tab order of the chart container for keyboard navigation. The default value is 0.

```cshtml

@using Syncfusion.Blazor.Chart3D

<SfCircularChart3D ID="browserChart" Title="Mobile Browser Statistics" CustomClass="browser-chart" TabIndex="0">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@StatisticsDetails" XName="Browser" YName="Users" Name="Browser">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>

    <CircularChart3DLegendSettings Visible="true"></CircularChart3DLegendSettings>
</SfCircularChart3D>

@code {
    public class Statistics
    {
        public string Browser { get; set; }
        public double Users { get; set; }
    }

    public List<Statistics> StatisticsDetails = new List<Statistics>
    {
        new Statistics { Browser = "Chrome", Users = 37 },
        new Statistics { Browser = "UC Browser", Users = 17 },
        new Statistics { Browser = "iPhone", Users = 19 },
        new Statistics { Browser = "Others", Users = 4 },
        new Statistics { Browser = "Opera", Users = 11 },
        new Statistics { Browser = "Android", Users = 12 },
    };
}

```

![Blazor 3D Circular Chart - Chart element attributes](images/appearance/blazor-3d-circular-chart-chart-element-attributes.webp)

## Background color

Use the `Background` property of `SfCircularChart3D` to set the background color of the chart area. Any valid CSS color value is accepted, including named colors, hexadecimal values, RGB values, and RGBA values. The default value is an empty string, which uses the background resolved from the active theme.

```cshtml

@using Syncfusion.Blazor.Chart3D

<SfCircularChart3D Title="Mobile Browser Statistics" Background="#e6f2ff">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@StatisticsDetails" XName="Browser" YName="Users" Name="Browser">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>

    <CircularChart3DLegendSettings Visible="true"></CircularChart3DLegendSettings>
</SfCircularChart3D>

@code {
    public class Statistics
    {
        public string Browser { get; set; }
        public double Users { get; set; }
    }

    public List<Statistics> StatisticsDetails = new List<Statistics>
    {
        new Statistics { Browser = "Chrome", Users = 37 },
        new Statistics { Browser = "UC Browser", Users = 17 },
        new Statistics { Browser = "iPhone", Users = 19 },
        new Statistics { Browser = "Others", Users = 4 },
        new Statistics { Browser = "Opera", Users = 11 },
        new Statistics { Browser = "Android", Users = 12 },
    };
}

```

![Blazor 3D Circular Chart - Background color](images/appearance/blazor-3d-circular-chart-background-color.webp)

### Background image

Use the `BackgroundImage` property of `SfCircularChart3D` to render an image behind the chart content by providing the image URL.

```cshtml

@using Syncfusion.Blazor.Chart3D

<SfCircularChart3D Title="Mobile Browser Statistics" BackgroundImage="images/background.png">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@StatisticsDetails" XName="Browser" YName="Users" Name="Browser">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>

    <CircularChart3DLegendSettings Visible="true"></CircularChart3DLegendSettings>
</SfCircularChart3D>

@code {
    public class Statistics
    {
        public string Browser { get; set; }
        public double Users { get; set; }
    }

    public List<Statistics> StatisticsDetails = new List<Statistics>
    {
        new Statistics { Browser = "Chrome", Users = 37 },
        new Statistics { Browser = "UC Browser", Users = 17 },
        new Statistics { Browser = "iPhone", Users = 19 },
        new Statistics { Browser = "Others", Users = 4 },
        new Statistics { Browser = "Opera", Users = 11 },
        new Statistics { Browser = "Android", Users = 12 },
    };
}

```

![Blazor 3D Circular Chart - Background image](images/appearance/blazor-3d-circular-chart-background-image.webp)

## Chart border

Add a visible border around the chart area using the `CircularChart3DBorder` child component. Set the `Color` and `Width` of the border; the border is rendered only when `Width` is greater than `0`. The default value of `Color` is an empty string, which renders a transparent border, and the default value of `Width` is `0`.

```cshtml

@using Syncfusion.Blazor.Chart3D

<SfCircularChart3D Title="Mobile Browser Statistics">
    <CircularChart3DBorder Color="#498fff" Width="2"></CircularChart3DBorder>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@StatisticsDetails" XName="Browser" YName="Users" Name="Browser">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>

    <CircularChart3DLegendSettings Visible="true"></CircularChart3DLegendSettings>
</SfCircularChart3D>

@code {
    public class Statistics
    {
        public string Browser { get; set; }
        public double Users { get; set; }
    }

    public List<Statistics> StatisticsDetails = new List<Statistics>
    {
        new Statistics { Browser = "Chrome", Users = 37 },
        new Statistics { Browser = "UC Browser", Users = 17 },
        new Statistics { Browser = "iPhone", Users = 19 },
        new Statistics { Browser = "Others", Users = 4 },
        new Statistics { Browser = "Opera", Users = 11 },
        new Statistics { Browser = "Android", Users = 12 },
    };
}

```

![Blazor 3D Circular Chart - Chart border](images/appearance/blazor-3d-circular-chart-chart-border.webp)

## Chart margin

Use the `CircularChart3DMargin` child component to control the spacing between the 3D Circular Chart content and the edges of its container. Margins are specified independently for the `Left`, `Right`, `Top`, and `Bottom` sides, in pixels. The default value is `10` on each side.

```cshtml

@using Syncfusion.Blazor.Chart3D

<SfCircularChart3D Title="Mobile Browser Statistics">
    <CircularChart3DMargin Left="30" Right="30" Top="20" Bottom="20"></CircularChart3DMargin>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@StatisticsDetails" XName="Browser" YName="Users" Name="Browser">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>

    <CircularChart3DLegendSettings Visible="true"></CircularChart3DLegendSettings>
</SfCircularChart3D>

@code {
    public class Statistics
    {
        public string Browser { get; set; }
        public double Users { get; set; }
    }

    public List<Statistics> StatisticsDetails = new List<Statistics>
    {
        new Statistics { Browser = "Chrome", Users = 37 },
        new Statistics { Browser = "UC Browser", Users = 17 },
        new Statistics { Browser = "iPhone", Users = 19 },
        new Statistics { Browser = "Others", Users = 4 },
        new Statistics { Browser = "Opera", Users = 11 },
        new Statistics { Browser = "Android", Users = 12 },
    };
}

```

![Blazor 3D Circular Chart - Chart margin](images/appearance/blazor-3d-circular-chart-chart-margin.webp)

## Depth, tilt, and rotation angle

The 3D view of the chart is controlled by the `Depth`, `Tilt`, and `RotationAngle` properties of `SfCircularChart3D`. Together these properties define the thickness of the slices and the angle from which the chart is viewed.

* `Depth`: Specifies the thickness of the slices in pixels. The default value is `50`. Setting it to `0` renders a flat equivalent of the chart.
* `Tilt`: Specifies the tilt angle in degrees about the horizontal axis. The default value is `0`, which looks straight at the top face. Negative values expose the top face and the front wall of the slices.
* `RotationAngle`: Specifies the rotation angle in degrees about the central axis. The default value is `0`.

```cshtml

@using Syncfusion.Blazor.Chart3D

<SfCircularChart3D Title="Mobile Browser Statistics" Depth="50" Tilt="-30" RotationAngle="20">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@StatisticsDetails" XName="Browser" YName="Users" Name="Browser">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>

    <CircularChart3DLegendSettings Visible="true"></CircularChart3DLegendSettings>
</SfCircularChart3D>

@code {
    public class Statistics
    {
        public string Browser { get; set; }
        public double Users { get; set; }
    }

    public List<Statistics> StatisticsDetails = new List<Statistics>
    {
        new Statistics { Browser = "Chrome", Users = 37 },
        new Statistics { Browser = "UC Browser", Users = 17 },
        new Statistics { Browser = "iPhone", Users = 19 },
        new Statistics { Browser = "Others", Users = 4 },
        new Statistics { Browser = "Opera", Users = 11 },
        new Statistics { Browser = "Android", Users = 12 },
    };
}

```

![Blazor 3D Circular Chart - Depth, tilt, and rotation angle](images/appearance/blazor-3d-circular-chart-depth-tilt-and-rotation-angle.webp)

## Interactive 3D rotation

The chart can be rotated and tilted at runtime by using mouse or touch interaction. Set the `EnableRotation` property of `SfCircularChart3D` to `true` to enable this. Dragging horizontally changes the rotation angle, and dragging vertically changes the tilt angle. The default value is `false`.

```cshtml

@using Syncfusion.Blazor.Chart3D

<SfCircularChart3D Title="Mobile Browser Statistics" EnableRotation="true">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@StatisticsDetails" XName="Browser" YName="Users" Name="Browser">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>

    <CircularChart3DLegendSettings Visible="true"></CircularChart3DLegendSettings>
</SfCircularChart3D>

@code {
    public class Statistics
    {
        public string Browser { get; set; }
        public double Users { get; set; }
    }

    public List<Statistics> StatisticsDetails = new List<Statistics>
    {
        new Statistics { Browser = "Chrome", Users = 37 },
        new Statistics { Browser = "UC Browser", Users = 17 },
        new Statistics { Browser = "iPhone", Users = 19 },
        new Statistics { Browser = "Others", Users = 4 },
        new Statistics { Browser = "Opera", Users = 11 },
        new Statistics { Browser = "Android", Users = 12 },
    };
}

```

![Blazor 3D Circular Chart - Interactive 3D rotation](images/appearance/blazor-3d-circular-chart-interactive-3d-rotation.gif)

## Slice explosion

Slices can be moved outward from the center to emphasize them. Configure this behavior using the following properties of `CircularChart3DSeries`:

* `Explode`: When `true`, a slice explodes when it is clicked, and clicking it again collapses it. The default value is `false`.
* `ExplodeIndex`: Specifies the zero-based index of the slice to be exploded initially. The default value is `null`.
* `ExplodeAll`: When `true`, all the slices are exploded simultaneously. The default value is `false`.
* `ExplodeOffset`: Specifies the distance, in percentage or pixels, by which the exploded slices are moved. The default value is `30%`.

```cshtml

@using Syncfusion.Blazor.Chart3D

<SfCircularChart3D Title="Mobile Browser Statistics">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@StatisticsDetails" XName="Browser" YName="Users" Name="Browser"
                               Explode="true" ExplodeIndex="0" ExplodeOffset="20%">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>

    <CircularChart3DLegendSettings Visible="true"></CircularChart3DLegendSettings>
</SfCircularChart3D>

@code {
    public class Statistics
    {
        public string Browser { get; set; }
        public double Users { get; set; }
    }

    public List<Statistics> StatisticsDetails = new List<Statistics>
    {
        new Statistics { Browser = "Chrome", Users = 37 },
        new Statistics { Browser = "UC Browser", Users = 17 },
        new Statistics { Browser = "iPhone", Users = 19 },
        new Statistics { Browser = "Others", Users = 4 },
        new Statistics { Browser = "Opera", Users = 11 },
        new Statistics { Browser = "Android", Users = 12 },
    };
}

```

![Blazor 3D Circular Chart - Slice explosion](images/appearance/blazor-3d-circular-chart-slice-explosion.webp)

## Animation

Use the `EnableAnimation` property of `SfCircularChart3D` to enable or disable the initial sweep animation that plays when the chart renders for the first time. The default value is `true`. The animation is skipped automatically when the user's system prefers reduced motion.

```cshtml

@using Syncfusion.Blazor.Chart3D

<SfCircularChart3D Title="Mobile Browser Statistics" EnableAnimation="false">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@StatisticsDetails" XName="Browser" YName="Users" Name="Browser">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>

    <CircularChart3DLegendSettings Visible="true"></CircularChart3DLegendSettings>
</SfCircularChart3D>

@code {
    public class Statistics
    {
        public string Browser { get; set; }
        public double Users { get; set; }
    }

    public List<Statistics> StatisticsDetails = new List<Statistics>
    {
        new Statistics { Browser = "Chrome", Users = 37 },
        new Statistics { Browser = "UC Browser", Users = 17 },
        new Statistics { Browser = "iPhone", Users = 19 },
        new Statistics { Browser = "Others", Users = 4 },
        new Statistics { Browser = "Opera", Users = 11 },
        new Statistics { Browser = "Android", Users = 12 },
    };
}

```

![Blazor 3D Circular Chart - Animation](images/appearance/blazor-3d-circular-chart-animation.webp)

### Series animation settings

Use the `CircularChart3DAnimation` child component of `CircularChart3DSeries` to configure the entry animation of a series with the following properties:

* `Enable`: Specifies whether the series is animated. The default value is `true`.
* `Duration`: Specifies the animation duration in milliseconds. The default value is `1000`.
* `Delay`: Specifies the delay, in milliseconds, before the animation starts. The default value is `0`.

```cshtml

@using Syncfusion.Blazor.Chart3D

<SfCircularChart3D Title="Mobile Browser Statistics">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@StatisticsDetails" XName="Browser" YName="Users" Name="Browser">
            <CircularChart3DAnimation Enable="true" Duration="2000" Delay="500"></CircularChart3DAnimation>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>

    <CircularChart3DLegendSettings Visible="true"></CircularChart3DLegendSettings>
</SfCircularChart3D>

@code {
    public class Statistics
    {
        public string Browser { get; set; }
        public double Users { get; set; }
    }

    public List<Statistics> StatisticsDetails = new List<Statistics>
    {
        new Statistics { Browser = "Chrome", Users = 37 },
        new Statistics { Browser = "UC Browser", Users = 17 },
        new Statistics { Browser = "iPhone", Users = 19 },
        new Statistics { Browser = "Others", Users = 4 },
        new Statistics { Browser = "Opera", Users = 11 },
        new Statistics { Browser = "Android", Users = 12 },
    };
}

```

![Blazor 3D Circular Chart - Series animation settings](images/appearance/blazor-3d-circular-chart-series-animation-settings.gif)

## Title and subtitle

The 3D Circular Chart exposes a chart heading through the `Title` property and an optional secondary line through the `SubTitle` property on `SfCircularChart3D`. These strings default to empty, so the chart renders without a heading unless one is supplied. Use title text to identify the data being shown and subtitle text to add a reporting period, source, or other context.

```cshtml

@using Syncfusion.Blazor.Chart3D

<SfCircularChart3D Title="Mobile Browser Statistics" SubTitle="Market share by users">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@StatisticsDetails" XName="Browser" YName="Users" Name="Browser">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>

    <CircularChart3DLegendSettings Visible="true"></CircularChart3DLegendSettings>
</SfCircularChart3D>

@code {
    public class Statistics
    {
        public string Browser { get; set; }
        public double Users { get; set; }
    }

    public List<Statistics> StatisticsDetails = new List<Statistics>
    {
        new Statistics { Browser = "Chrome", Users = 37 },
        new Statistics { Browser = "UC Browser", Users = 17 },
        new Statistics { Browser = "iPhone", Users = 19 },
        new Statistics { Browser = "Others", Users = 4 },
        new Statistics { Browser = "Opera", Users = 11 },
        new Statistics { Browser = "Android", Users = 12 },
    };
}

```

![Blazor 3D Circular Chart - Title and subtitle](images/appearance/blazor-3d-circular-chart-title-and-subtitle.webp)

## Customize the title and subtitle

Use `CircularChart3DTitleStyle` and `CircularChart3DSubTitleStyle` to customize how the heading and subheading appear. Both child components expose the same font-level styling properties.

### CircularChart3DTitleStyle properties

Configure the main title appearance:

In the `CircularChart3DTitleStyle`:
* `Size`: Specifies the font size of the title text (for example `"22px"`). When unset, the value falls back to the active Syncfusion theme.
* `Color`: Specifies the font color of the title text. Any valid CSS color value is accepted. When unset, the value falls back to the active theme.
* `FontFamily`: Specifies the font family of the title text. When unset, the value falls back to the active theme.
* `FontWeight`: Specifies the font weight of the title text, for example `Bold`, `400`, or `600`. When unset, the value falls back to the active theme.
* `FontStyle`: Specifies the font style of the title text, for example `normal` or `italic`. The default value is `normal`.
* `Opacity`: Specifies the opacity of the title text. The default value is `1`.

### CircularChart3DSubTitleStyle properties

Configure the subtitle appearance:

In the `CircularChart3DSubTitleStyle`:
* `Size`: Specifies the font size of the subtitle text (for example `"14px"`). When unset, the value falls back to the active Syncfusion theme.
* `Color`: Specifies the font color of the subtitle text. Any valid CSS color value is accepted. When unset, the value falls back to the active theme.
* `FontFamily`: Specifies the font family of the subtitle text. When unset, the value falls back to the active theme.
* `FontWeight`: Specifies the font weight of the subtitle text, for example `Bold`, `400`, or `600`. When unset, the value falls back to the active theme.
* `FontStyle`: Specifies the font style of the subtitle text, for example `normal` or `italic`. The default value is `normal`.
* `Opacity`: Specifies the opacity of the subtitle text. The default value is `1`.

```cshtml

@using Syncfusion.Blazor.Chart3D

<SfCircularChart3D Title="Mobile Browser Statistics" SubTitle="Market share by users">
    <CircularChart3DTitleStyle Size="22px" Color="#2c3e50" FontFamily="Segoe UI" FontWeight="Bold" FontStyle="normal"></CircularChart3DTitleStyle>
    <CircularChart3DSubTitleStyle Size="14px" Color="#7f8c8d" FontFamily="Arial, sans-serif" FontWeight="600" FontStyle="normal"></CircularChart3DSubTitleStyle>
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@StatisticsDetails" XName="Browser" YName="Users" Name="Browser">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>

    <CircularChart3DLegendSettings Visible="true"></CircularChart3DLegendSettings>
</SfCircularChart3D>

@code {
    public class Statistics
    {
        public string Browser { get; set; }
        public double Users { get; set; }
    }

    public List<Statistics> StatisticsDetails = new List<Statistics>
    {
        new Statistics { Browser = "Chrome", Users = 37 },
        new Statistics { Browser = "UC Browser", Users = 17 },
        new Statistics { Browser = "iPhone", Users = 19 },
        new Statistics { Browser = "Others", Users = 4 },
        new Statistics { Browser = "Opera", Users = 11 },
        new Statistics { Browser = "Android", Users = 12 },
    };
}

```

![Blazor 3D Circular Chart with custom title and subtitle styling](images/appearance/blazor-3d-circular-chart-title-subtitle-custom.webp)

## See also

* [Pie and Doughnut](./pie-and-donut)
* [Empty points](./empty-points)
* [Getting started with Blazor Web App](./getting-started-with-web-app)
