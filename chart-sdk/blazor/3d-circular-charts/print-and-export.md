---
layout: post
title: Blazor 3D Circular Chart Print and Export | Syncfusion®
description: Print the Blazor 3D Circular Chart or export it to PNG, JPEG, SVG, PDF, XLSX, and CSV by using the PrintAsync and ExportAsync methods.
platform: chart-sdk
control: 3D Circular Chart
documentation: ug
keywords: Blazor 3D Circular Chart, SfCircularChart3D, print, export, PrintAsync, ExportAsync, ExportType, PDF, PNG, JPEG, SVG, XLSX, CSV, Syncfusion Blazor Charts
appliesto: UI Component Suite, Chart SDK
---

# Blazor 3D Circular Chart Print and Export

The Blazor 3D Circular Chart can be printed directly from the browser and exported to image, document, and data formats. Both operations are available as methods on the [SfCircularChart3D](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html) component, which you call through a component reference created with `@ref`.

N> The samples on this page use the `SfButton` component, which requires the [Syncfusion.Blazor.Buttons](https://www.nuget.org/packages/Syncfusion.Blazor.Buttons) NuGet package. You can use a plain HTML `<button>` instead.

N> **Default values:** The `fileName` parameter of [ExportAsync](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_ExportAsync_Syncfusion_Blazor_Chart3D_ExportType_System_String_System_Nullable_Syncfusion_PdfExport_PdfPageOrientation__System_Boolean_System_Boolean_) is `CircularChart3D`, `orientation` is `null`, `allowDownload` is `true`, and `isBase64` is `false`.

## Print

The [PrintAsync](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_PrintAsync_Microsoft_AspNetCore_Components_ElementReference_) method opens the browser print dialog for the rendered chart. Create a reference to the chart with `@ref` and call the method from an event handler such as a button click. The [PrintCompleted](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_PrintCompleted) event is raised after printing completes.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
@using Syncfusion.Blazor.Buttons
<SfCircularChart3D @ref="Chart" Depth="60" Tilt="-35" RotationAngle="20">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@CommuteData" XName="Mode" YName="Share" Name="Commute">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
<SfButton Content="Print" IsPrimary="true" CssClass="e-flat" @onclick="PrintChart"></SfButton>
@code {
    private SfCircularChart3D Chart = null!;
    private async Task PrintChart()
    {
        await Chart.PrintAsync();
    }
    public class CommuteMode
    {
        public string Mode { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<CommuteMode> CommuteData = new List<CommuteMode>
    {
        new CommuteMode { Mode = "Car", Share = 45 },
        new CommuteMode { Mode = "Bus", Share = 20 },
        new CommuteMode { Mode = "Train", Share = 15 },
        new CommuteMode { Mode = "Bicycle", Share = 12 },
        new CommuteMode { Mode = "Walk", Share = 8 },
    };
}

{% endhighlight %}
{% endtabs %}

## Export

The [ExportAsync](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_ExportAsync_Syncfusion_Blazor_Chart3D_ExportType_System_String_System_Nullable_Syncfusion_PdfExport_PdfPageOrientation__System_Boolean_System_Boolean_) method exports the rendered chart. It accepts the following parameters:

* [ExportType](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.ExportType.html): The file format of the exported chart, specified by using the `ExportType` enum. The supported values are:
    * `ExportType.PNG` - Exports the chart as a PNG image.
    * `ExportType.JPEG` - Exports the chart as a JPEG image.
    * `ExportType.SVG` - Exports the chart as an SVG vector image.
    * `ExportType.PDF` - Exports the chart to a PDF document.
    * `ExportType.XLSX` - Exports the chart points to an Excel workbook.
    * `ExportType.CSV` - Exports the chart points to a comma-separated values file.
* `fileName`: The name of the exported file, without the extension.
* [PdfPageOrientation](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Spreadsheet.PdfPageOrientation.html): The page orientation of the exported PDF document, specified by using `PdfPageOrientation`. It applies only to the `ExportType.PDF` format.
* `allowDownload`: Set this parameter to `true` to show the browser download prompt, or to `false` to get the exported content without downloading it.
* [Base64](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DExportedEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DExportedEventArgs_Base64): Set this parameter to `true` to get the exported content as a Base64 string, or to `false` to get it as a data URL.

N> Add `@using Syncfusion.PdfExport` to use `PdfPageOrientation`.

### Image formats

Pass `ExportType.PNG`, `ExportType.JPEG`, or `ExportType.SVG` to export the chart as an image.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
@using Syncfusion.Blazor.Buttons
<SfCircularChart3D @ref="Chart" Depth="60" Tilt="-40" RotationAngle="35">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@CommuteData" XName="Mode" YName="Share" Name="Commute">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
<SfButton Content="Export as PNG" IsPrimary="true" CssClass="e-flat" @onclick="ExportChart"></SfButton>
@code {
    private SfCircularChart3D Chart = null!;
    private async Task ExportChart()
    {
        await Chart.ExportAsync(ExportType.PNG, "CommuteChart");
    }
    public class CommuteMode
    {
        public string Mode { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<CommuteMode> CommuteData = new List<CommuteMode>
    {
        new CommuteMode { Mode = "Car", Share = 45 },
        new CommuteMode { Mode = "Bus", Share = 20 },
        new CommuteMode { Mode = "Train", Share = 15 },
        new CommuteMode { Mode = "Bicycle", Share = 12 },
        new CommuteMode { Mode = "Walk", Share = 8 },
    };
}

{% endhighlight %}
{% endtabs %}

### PDF

Pass `ExportType.PDF` to export the chart to a PDF document. Use the `orientation` parameter to set the page orientation to `PdfPageOrientation.Landscape` or `PdfPageOrientation.Portrait`.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor.Chart3D
@using Syncfusion.Blazor.Buttons
@using Syncfusion.PdfExport
<SfCircularChart3D @ref="Chart" Depth="50" Tilt="-30" RotationAngle="50">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@CommuteData" XName="Mode" YName="Share" Name="Commute">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
<SfButton Content="Export as PDF" IsPrimary="true" CssClass="e-flat" @onclick="ExportChart"></SfButton>
@code {
    private SfCircularChart3D Chart = null!;
    private async Task ExportChart()
    {
        await Chart.ExportAsync(ExportType.PDF, "CommuteChart", PdfPageOrientation.Landscape);
    }
    public class CommuteMode
    {
        public string Mode { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<CommuteMode> CommuteData = new List<CommuteMode>
    {
        new CommuteMode { Mode = "Car", Share = 45 },
        new CommuteMode { Mode = "Bus", Share = 20 },
        new CommuteMode { Mode = "Train", Share = 15 },
        new CommuteMode { Mode = "Bicycle", Share = 12 },
        new CommuteMode { Mode = "Walk", Share = 8 },
    };
}

{% endhighlight %}
{% endtabs %}

### Excel and CSV

Pass `ExportType.XLSX` or `ExportType.CSV` to export the data of the chart as a worksheet or a comma-separated file instead of an image.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor.Chart3D
@using Syncfusion.Blazor.Buttons
<SfCircularChart3D @ref="Chart" Depth="70" Tilt="-35" RotationAngle="15">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@CommuteData" XName="Mode" YName="Share" Name="Commute">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
<SfButton Content="Export as XLSX" IsPrimary="true" CssClass="e-flat" @onclick="ExportChart"></SfButton>
@code {
    private SfCircularChart3D Chart = null!;
    private async Task ExportChart()
    {
        await Chart.ExportAsync(ExportType.XLSX, "CommuteChart");
    }
    public class CommuteMode
    {
        public string Mode { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<CommuteMode> CommuteData = new List<CommuteMode>
    {
        new CommuteMode { Mode = "Car", Share = 45 },
        new CommuteMode { Mode = "Bus", Share = 20 },
        new CommuteMode { Mode = "Train", Share = 15 },
        new CommuteMode { Mode = "Bicycle", Share = 12 },
        new CommuteMode { Mode = "Walk", Share = 8 },
    };
}

{% endhighlight %}
{% endtabs %}

### Allow download and Base64 output

By default, the exported file is downloaded by the browser. Set `allowDownload` to `false` to skip the download prompt, and set `isBase64` to `true` to receive the content as a Base64 string. Handle the [ExportCompleted](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_ExportCompleted) event to read the result, which is available in the [DataUrl](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DExportedEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DExportedEventArgs_DataUrl) and [Base64](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DExportedEventArgs.html#Syncfusion_Blazor_Chart3D_CircularChart3DExportedEventArgs_Base64) properties of [CircularChart3DExportedEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DExportedEventArgs.html).

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
@using Syncfusion.Blazor.Buttons
<SfCircularChart3D @ref="Chart" ExportCompleted="@OnExportCompleted" Depth="60" Tilt="-30" RotationAngle="40">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@CommuteData" XName="Mode" YName="Share" Name="Commute">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>
<SfButton Content="Export" IsPrimary="true" CssClass="e-flat" @onclick="ExportChart"></SfButton>
@code {
    private SfCircularChart3D Chart = null!;
    private async Task ExportChart()
    {
        await Chart.ExportAsync(ExportType.PNG, "CommuteChart", null, false, true);
    }
    private void OnExportCompleted(CircularChart3DExportedEventArgs args)
    {
        // args.Base64 holds the Base64 string of the exported chart.
        // args.DataUrl holds the data URL when isBase64 is false.
    }
    public class CommuteMode
    {
        public string Mode { get; set; } = string.Empty;
        public double Share { get; set; }
    }
    private List<CommuteMode> CommuteData = new List<CommuteMode>
    {
        new CommuteMode { Mode = "Car", Share = 45 },
        new CommuteMode { Mode = "Bus", Share = 20 },
        new CommuteMode { Mode = "Train", Share = 15 },
        new CommuteMode { Mode = "Bicycle", Share = 12 },
        new CommuteMode { Mode = "Walk", Share = 8 },
    };
}

{% endhighlight %}
{% endtabs %}

N> The `ExportCompleted` and `PrintCompleted` events are described on the [Events](./events#interaction-and-export-events) page.

## See also

* [Appearance](./appearance)
* [Legend](./legend)
* [Events](./events)
* [Accessibility](./accessibility)
* [Blazor 3D Chart print and export](../3d-charts/print-export)
