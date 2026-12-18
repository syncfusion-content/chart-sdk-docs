---
layout: post
title: Blazor Accumulation Chart Center Label | Syncfusion®
description: Learn how to add, format, and template center labels in Blazor Accumulation Chart to show text, totals, or percentages in pie and donut charts.
platform: chart-sdk
control: Accumulation Chart
documentation: ug
appliesto: UI Component Suite, Chart SDK
---

# Blazor Pie and Donut Chart Center Label

The center label feature allows you to place custom text in the middle of pie and donut charts using the [AccumulationChartCenterLabel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.AccumulationChartCenterLabel.html). This is especially useful for displaying the chart's title, percentage distribution, or other key metrics pertinent to the visualized data.

You can configure the text that appears in the center using the [Text](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.AccumulationChartCenterLabel.html#Syncfusion_Blazor_Charts_AccumulationChartCenterLabel_Text) property within the `AccumulationChartCenterLabel`.

```cshtml
@using Syncfusion.Blazor.Charts

<SfAccumulationChart>
    <AccumulationChartSeriesCollection>
        <AccumulationChartSeries DataSource="@DonutChartPoints" XName="Browser" YName="Users" InnerRadius="60%">
        </AccumulationChartSeries>
    </AccumulationChartSeriesCollection>
    <AccumulationChartCenterLabel Text="Mobile Browser<br>Statistics 2024">
    </AccumulationChartCenterLabel>
    <AccumulationChartLegendSettings Visible="false"></AccumulationChartLegendSettings>
</SfAccumulationChart>

@code {
    public List<DonutData> DonutChartPoints { get; set; } = new List<DonutData>
    {
        new DonutData { Browser = "Chrome", Users = 63.5, DataLabelMappingName = "Chrome: 63.5%"},
        new DonutData { Browser = "Safari", Users = 25.0, DataLabelMappingName = "Safari: 25.0%"},
        new DonutData { Browser = "Samsung Internet", Users = 6.0, DataLabelMappingName = "Samsung Internet: 6.0%"},
        new DonutData { Browser = "UC Browser", Users = 2.5, DataLabelMappingName = "UC Browser: 2.5%"},
        new DonutData { Browser = "Opera", Users = 1.5, DataLabelMappingName = "Opera: 1.5%"},
        new DonutData { Browser = "Others", Users = 1.5, DataLabelMappingName = "Others: 1.5%"}
    };
    public class DonutData
    {
        public string Browser { get; set; }
        public double Users { get; set; }
        public string DataLabelMappingName { get; set; }
    }
}
```
{% previewsample "https://blazorplayground.syncfusion.com/embed/htVRXmBNzZUaifGk?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Accumulation Chart with Center Label](./images/center-label/blazor-accumulation-chart-with-center-label.webp)" %}

## Hover Text

The center label text can be dynamically updated when hovering over pie or donut chart slices using the [HoverTextFormat](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.AccumulationChartCenterLabel.html#Syncfusion_Blazor_Charts_AccumulationChartCenterLabel_HoverTextFormat) property. This interactive feature enhances user engagement by offering relevant information about specific segments during the exploration of the visualization.

N> Line breaks can be provided to texts in the `HoverTextFormat` property using the `<br>` tag.

```cshtml
@using Syncfusion.Blazor.Charts

<SfAccumulationChart>
    <AccumulationChartSeriesCollection>
        <AccumulationChartSeries DataSource="@DonutChartPoints" XName="Browser" YName="Users" InnerRadius="60%">
        </AccumulationChartSeries>
    </AccumulationChartSeriesCollection>
    <AccumulationChartCenterLabel Text="Mobile Browser<br>Statistics 2024" HoverTextFormat="${point.x} <br> Browser Share <br> ${point.y}%">
    </AccumulationChartCenterLabel>
    <AccumulationChartLegendSettings Visible="false"></AccumulationChartLegendSettings>
</SfAccumulationChart>

@code {
    public List<DonutData> DonutChartPoints { get; set; } = new List<DonutData>
    {
        new DonutData { Browser = "Chrome", Users = 63.5, DataLabelMappingName = "Chrome: 63.5%"},
        new DonutData { Browser = "Safari", Users = 25.0, DataLabelMappingName = "Safari: 25.0%"},
        new DonutData { Browser = "Samsung Internet", Users = 6.0, DataLabelMappingName = "Samsung Internet: 6.0%"},
        new DonutData { Browser = "UC Browser", Users = 2.5, DataLabelMappingName = "UC Browser: 2.5%"},
        new DonutData { Browser = "Opera", Users = 1.5, DataLabelMappingName = "Opera: 1.5%"},
        new DonutData { Browser = "Others", Users = 1.5, DataLabelMappingName = "Others: 1.5%"}
    };
    public class DonutData
    {
        public string Browser { get; set; }
        public double Users { get; set; }
        public string DataLabelMappingName { get; set; }
    }
}
```
{% previewsample "https://blazorplayground.syncfusion.com/embed/LNhRjGrZpXdgJBwK?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Accumulation Chart with Center Label Dynamic Text](./images/center-label/blazor-accumulation-chart-with-center-label-hover-text.webp)" %}

## Format center label values

The [`Format`](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.AccumulationChartCenterLabel.html#Syncfusion_Blazor_Charts_AccumulationChartCenterLabel_Format) property formats the total value displayed in the center label. `Format` is either a .NET numeric format such as `C0` or `N2`, or a pattern in which each `{value}` is replaced by the total and the rest is literal text (`<br>` adds a line break). To format the total inside a pattern, add a .NET numeric format after a colon, such as `{value:C0}`. When `Format` is set, it replaces `Text` in the default state. If no data point is visible, the center label shows `Text` instead.

| Format | Total | Center label output (en-US) |
|---|---|---|
| `C2` | `1250.5` | `$1,250.50` |
| `Total Sales<br>{value}` | `1250.5` | Line 1: `Total Sales`<br>Line 2: `1250.5` |
| `Total Sales<br>{value:C0}` | `1250.5` | Line 1: `Total Sales`<br>Line 2: `$1,251` |

The [`HoverFormat`](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.AccumulationChartCenterLabel.html#Syncfusion_Blazor_Charts_AccumulationChartCenterLabel_HoverFormat) property applies a .NET numeric format to the active data point's Y value. It formats the `${point.y}` token in [HoverTextFormat](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.AccumulationChartCenterLabel.html#Syncfusion_Blazor_Charts_AccumulationChartCenterLabel_HoverTextFormat) or displays the formatted value directly when `HoverTextFormat` is not specified.

In the following sample, the four quarterly sales add up to 6602, so the default state of the center label shows `$6,602`. When a slice is hovered, the center label shows the quarter name and its sales formatted with `HoverFormat`, for example `First Quarter` and `$1,250.50`.

```cshtml
@using Syncfusion.Blazor.Charts
@using Syncfusion.Blazor

<SfAccumulationChart Title="Quarterly Sales" Theme="Theme.Bootstrap5">
    <AccumulationChartTitleStyle TextAlignment="Alignment.Center"></AccumulationChartTitleStyle>
    <AccumulationChartSeriesCollection>
        <AccumulationChartSeries DataSource="@SalesData" XName="Quarter" YName="Sales" InnerRadius="65%">
        </AccumulationChartSeries>
    </AccumulationChartSeriesCollection>
    <AccumulationChartCenterLabel Format="Total Sales<br>{value:C0}" HoverTextFormat="${point.x}<br>${point.y}" HoverFormat="C2">
    </AccumulationChartCenterLabel>
    <AccumulationChartLegendSettings Visible="false">
    </AccumulationChartLegendSettings>
</SfAccumulationChart>

@code {
    public List<SalesInfo> SalesData { get; set; } = new()
    {
        new SalesInfo { Quarter = "First Quarter", Sales = 1250.5 },
        new SalesInfo { Quarter = "Second Quarter", Sales = 1800.75 },
        new SalesInfo { Quarter = "Third Quarter", Sales = 1450.25 },
        new SalesInfo { Quarter = "Fourth Quarter", Sales = 2100.5 }
    };

    public class SalesInfo
    {
        public string Quarter { get; set; } = string.Empty;
        public double Sales { get; set; }
    }
}
```

{% previewsample "https://blazorplayground.syncfusion.com/embed/VjVHWBiFnoSTpycc?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor Accumulation Chart with formatted center label](./images/center-label/blazor-accumulation-chart-formatted-center-label.webp)" %}

## Customization

The appearance of the center label can be customized by using the [AccumulationChartCenterLabelFont](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.AccumulationChartCenterLabelFont.html), which allows you to modify font properties such as size, font-family, font-style, font-weight, and color to enhance the visual presentation of the text displayed in the center of the chart.

The position of the center label can be adjusted using the [XOffset](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.AccumulationChartCenterLabel.html#Syncfusion_Blazor_Charts_AccumulationChartCenterLabel_XOffset) and [YOffset](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.AccumulationChartCenterLabel.html#Syncfusion_Blazor_Charts_AccumulationChartCenterLabel_YOffset) properties in the `AccumulationChartCenterLabel`.

```cshtml
@using Syncfusion.Blazor.Charts

<SfAccumulationChart>
    <AccumulationChartSeriesCollection>
        <AccumulationChartSeries DataSource="@DonutChartPoints" XName="Browser" YName="Users" InnerRadius="60%">
        </AccumulationChartSeries>
    </AccumulationChartSeriesCollection>
    <AccumulationChartCenterLabel Text="Mobile Browser<br>Statistics 2024">
        <AccumulationChartCenterLabelFont Size="15px" FontWeight="600" FontFamily="Roboto" fontStyle="Italic" Color="Blue" ></AccumulationChartCenterLabelFont>
    </AccumulationChartCenterLabel>
    <AccumulationChartLegendSettings Visible="false"></AccumulationChartLegendSettings>
</SfAccumulationChart>

@code {
    public List<DonutData> DonutChartPoints { get; set; } = new List<DonutData>
    {
        new DonutData { Browser = "Chrome", Users = 63.5, DataLabelMappingName = "Chrome: 63.5%"},
        new DonutData { Browser = "Safari", Users = 25.0, DataLabelMappingName = "Safari: 25.0%"},
        new DonutData { Browser = "Samsung Internet", Users = 6.0, DataLabelMappingName = "Samsung Internet: 6.0%"},
        new DonutData { Browser = "UC Browser", Users = 2.5, DataLabelMappingName = "UC Browser: 2.5%"},
        new DonutData { Browser = "Opera", Users = 1.5, DataLabelMappingName = "Opera: 1.5%"},
        new DonutData { Browser = "Others", Users = 1.5, DataLabelMappingName = "Others: 1.5%"}
    };
    public class DonutData
    {
        public string Browser { get; set; }
        public double Users { get; set; }
        public string DataLabelMappingName { get; set; }
    }
}
```
{% previewsample "https://blazorplayground.syncfusion.com/embed/rZVdNQBtpjwhfBMg?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Accumulation Chart with Center Label Customization](./images/center-label/blazor-accumulation-chart-with-center-label-customization.webp)" %}

N> Refer to the [Blazor Charts](https://www.syncfusion.com/blazor-components/blazor-charts) feature tour page for its groundbreaking feature representations and also explore the [Blazor Accumulation Chart Example](https://blazor.syncfusion.com/demos/chart/pie?theme=fluent2) to know about the various features of accumulation charts and how it is used to represent numeric proportional data.

## Center label template

The center label supports custom Razor content using the [`Template`](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.AccumulationChartCenterLabel.html#Syncfusion_Blazor_Charts_AccumulationChartCenterLabel_Template) and [`HoverTemplate`](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.AccumulationChartCenterLabel.html#Syncfusion_Blazor_Charts_AccumulationChartCenterLabel_HoverTemplate) properties. The `Template` property displays custom content in the default state, while the `HoverTemplate` property displays custom content when a data point is active.

The template context is of type [AccumulationChartDataPointInfo](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.AccumulationChartDataPointInfo.html). In the default template, the `Y` property, of type `object`, contains the total value of the visible data points. Convert it, for example with `Convert.ToDouble`, before doing arithmetic or formatting. In the hover template, the context contains information about the active data point.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Charts
@using System.Globalization

<SfAccumulationChart Title="Mobile Browser Statistics" Theme="Theme.Bootstrap5" Height="460px" Width="100%" EnableBorderOnMouseMove="false" HighlightMode="AccumulationSelectionMode.Point">
    <AccumulationChartTooltipSettings Enable="false"></AccumulationChartTooltipSettings>
    <AccumulationChartLegendSettings Visible="false" />
    <AccumulationChartSeriesCollection>
        <AccumulationChartSeries DataSource="@StatisticsDetails" XName="Browser" YName="Users" Radius="85%" InnerRadius="68%" BorderRadius="4">
            <AccumulationChartSeriesBorder Color="#FFFFFF" Width="2"></AccumulationChartSeriesBorder>
        </AccumulationChartSeries>
    </AccumulationChartSeriesCollection>
    <AccumulationChartCenterLabel Text="No browsers selected">
        <Template>
            <div class="donut-center-kpi">
                @if (context.Y is null)
                {
                    <span class="kpi-caption">Total Users</span>
                    <span class="kpi-hint">No browsers selected</span>
                }
                else
                {
                    var total = Convert.ToDouble(context.Y);

                    <span class="kpi-icon" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false">
                            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                    </span>
                    <span class="kpi-caption">Total Users</span>
                    <span class="kpi-value">@total.ToString("0.#")M</span>
                    <span class="kpi-chip">All Browsers</span>
                }
            </div>
        </Template>
        <HoverTemplate>
            @{
                var browser = StatisticsDetails.FirstOrDefault(item => item.Browser == context.X?.ToString());
                var users = context.Y is null ? 0 : Convert.ToDouble(context.Y);
                var totalUsers = StatisticsDetails.Sum(item => item.Users);
                var otherUsers = totalUsers - users;
                var rank = StatisticsDetails
                    .OrderByDescending(item => item.Users)
                    .Select((item, index) => new { item.Browser, Rank = index + 1 })
                    .FirstOrDefault(item => item.Browser == browser?.Browser)?.Rank ?? 0;
            }

            <div class="donut-center-kpi kpi-details">
                <span class="kpi-region">
                    <span>@context.X</span>
                </span>

                <span class="kpi-value">@users.ToString("0.#")M</span>

                <span class="kpi-share">
                    @context.Percentage.ToString("0.#", CultureInfo.CurrentCulture)% of total
                </span>

                @if (browser is not null)
                {
                    <span class="kpi-badges">
                        <span class="kpi-badge kpi-up">
                            Rank #@rank
                        </span>
                        <span class="kpi-badge kpi-target">
                            @otherUsers.ToString("0.#")M Other Users
                        </span>
                    </span>
                }
            </div>
        </HoverTemplate>
        <ChildContent>
            <AccumulationChartCenterLabelFont Size="22px" FontWeight="600" FontFamily="inherit"></AccumulationChartCenterLabelFont>
        </ChildContent>
    </AccumulationChartCenterLabel>
</SfAccumulationChart>

<style>
    .donut-center-kpi {
        box-sizing: border-box;
        width: 100%;
        height: 100%;
        padding: 4px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        text-align: center;
        line-height: 1.2;
        font-family: inherit;
        color: #1F2937;
    }

        .donut-center-kpi .kpi-icon {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 36px;
            height: 36px;
            margin-bottom: 2px;
            border-radius: 10px;
            background: linear-gradient(135deg, #4F46E5 0%, #0EA5E9 100%);
            color: #FFFFFF;
            box-shadow: 0 4px 10px rgba(79, 70, 229, 0.3);
        }

        .donut-center-kpi .kpi-caption {
            font-size: 12px;
            font-weight: 600;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: #4B5563;
        }

        .donut-center-kpi .kpi-value {
            font-size: 34px;
            font-weight: 700;
            letter-spacing: -0.02em;
            line-height: 1.1;
            font-variant-numeric: tabular-nums;
            white-space: nowrap;
        }

        .donut-center-kpi .kpi-chip {
            font-size: 12px;
            font-weight: 600;
            padding: 3px 10px;
            border-radius: 999px;
            background: #EEF2FF;
            color: #3730A3;
        }

        .donut-center-kpi .kpi-hint,
        .donut-center-kpi .kpi-share {
            font-size: 13px;
            color: #4B5563;
            white-space: nowrap;
        }

        .donut-center-kpi .kpi-region {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            font-size: 15px;
            font-weight: 600;
            color: #374151;
            white-space: nowrap;
        }

        .donut-center-kpi .kpi-badges {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 5px;
            margin-top: 4px;
        }

        .donut-center-kpi .kpi-badge {
            font-size: 12px;
            font-weight: 600;
            padding: 3px 8px;
            border-radius: 999px;
            white-space: nowrap;
            font-variant-numeric: tabular-nums;
        }

        .donut-center-kpi .kpi-up {
            background: #DCFCE7;
            color: #166534;
        }

        .donut-center-kpi .kpi-target {
            background: #F3F4F6;
            color: #374151;
        }

        .donut-center-kpi.kpi-details {
            animation: donut-center-kpi-fade 0.2s ease-out;
        }

    @@keyframes donut-center-kpi-fade {
        from {
            opacity: 0;
            transform: scale(0.96);
        }

        to {
            opacity: 1;
            transform: scale(1);
        }
    }

    @@media (prefers-reduced-motion: reduce) {
        .donut-center-kpi.kpi-details {
            animation: none;
        }
    }
</style>

@code {
    public class Statistics
    {
        public string Browser { get; set; } = string.Empty;
        public double Users { get; set; }
    }

    public List<Statistics> StatisticsDetails { get; set; } = new()
    {
        new Statistics { Browser = "Chrome", Users = 37 },
        new Statistics { Browser = "UC Browser", Users = 17 },
        new Statistics { Browser = "iPhone", Users = 19 },
        new Statistics { Browser = "Others", Users = 4 },
        new Statistics { Browser = "Opera", Users = 11 },
        new Statistics { Browser = "Android", Users = 12 }
    };
}

```

{% previewsample "https://blazorplayground.syncfusion.com/embed/BNhdCBWPCoTUYYHL?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor Accumulation Chart center label template in its default state](./images/center-label/blazor-accumulation-chart-center-label-template-default.webp)" %}

## See also

* [Data Label](./data-label)
* [Title and Subtitle](./title-and-sub-title)
* [Annotation](./annotation)
