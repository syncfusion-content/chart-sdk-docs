---
layout: post
title: Blazor 3D Circular Chart Getting Started (Web App) | Syncfusion®
description: Add the Blazor 3D Circular Chart to a Blazor Web App with global or per-page interactivity and render a 3D pie or doughnut chart.
platform: chart-sdk
control: 3D Circular Chart
documentation: ug
keywords: Blazor 3D Circular Chart, SfCircularChart3D, 3D pie chart, 3D doughnut chart, getting started, Blazor Web App, interactive render mode
appliesto: UI Component Suite, Chart SDK
---

# Getting Started with Blazor 3D Circular Chart in a Web App

In this guide, you build a 3D pie chart of browser market share with a title, legend, data labels, and tooltip.

This section explains how to add the Blazor 3D Circular Chart to a Blazor Web App by using [Visual Studio](https://visualstudio.microsoft.com/vs/), [Visual Studio Code](https://code.visualstudio.com/), or the [.NET CLI](https://learn.microsoft.com/en-us/dotnet/core/tools/).

> **Ready to streamline your Blazor development?** <br/>Discover the full potential of Blazor components with AI Coding Assistants. Effortlessly integrate, configure, and enhance your projects with intelligent, context-aware code suggestions, streamlined setups, and real-time insights—all seamlessly integrated into your preferred AI-powered IDEs like VS Code, Cursor, Code Studio and more. [Explore AI Coding Assistants](https://blazor.syncfusion.com/documentation/ai-coding-assistant/overview)

## Using .NET CLI Templates

Quickly set up a Blazor application using the preconfigured [Syncfusion Web App Template](https://help.syncfusion.com/extension/syncfusion-blazor-webapp-template-via-nuget/installation).

First, install the template using the .NET CLI.

{% tabs %}
{% highlight razor tabtitle=".NET CLI" %}

dotnet new install Syncfusion.Blazor.WebApp.Templates

{% endhighlight %}
{% endtabs %}

Next, create a new project with following command.

{% tabs %}
{% highlight razor tabtitle="Server" %}

dotnet new syncfusionblazorwebapp --name MyApp --interactivity Server --all-interactive Global

{% endhighlight %}
{% highlight razor tabtitle="WebAssembly" %}

dotnet new syncfusionblazorwebapp --name MyApp --interactivity WebAssembly --all-interactive Global

{% endhighlight %}
{% highlight razor tabtitle="Auto" %}

dotnet new syncfusionblazorwebapp --name MyApp --interactivity Auto --all-interactive Global

{% endhighlight %}
{% endtabs %}

> If you prefer per-page/component interactivity instead of global interactivity, replace `--all-interactive Global` with `--all-interactive PerPage/component` (or omit the `--all-interactive` flag).

After creating the project, navigate to the main project folder (for example, `MyApp`) and run the following command.

{% tabs %}
{% highlight razor tabtitle="Server" %}

cd MyApp
dotnet run

{% endhighlight %}
{% highlight razor tabtitle="WebAssembly" %}

cd MyApp
dotnet run

{% endhighlight %}
{% highlight razor tabtitle="Auto" %}

cd MyApp
dotnet run

{% endhighlight %}
{% endtabs %}

## Manually creating a new Blazor Web App

{% tabcontents %}

{% tabcontent Visual Studio %}

Create a **Blazor Web App** using Visual Studio via [Microsoft Templates](https://learn.microsoft.com/en-us/aspnet/core/blazor/tooling?view=aspnetcore-10.0&pivots=vs) or the [Syncfusion® Blazor Extension](https://blazor.syncfusion.com/documentation/visual-studio-integration/template-studio).

{% endtabcontent %}

{% tabcontent Visual Studio Code %}

Run the following command to create a new Blazor Web App.

{% tabs %}
{% highlight razor tabtitle="Terminal" %}

dotnet new blazor -o BlazorWebApp --interactivity Auto
cd BlazorWebApp
cd BlazorWebApp.Client

{% endhighlight %}
{% endtabs %}

Alternatively, create a **Blazor Web App** using Visual Studio Code via [Microsoft Templates](https://learn.microsoft.com/en-us/aspnet/core/blazor/tooling?view=aspnetcore-10.0&pivots=vsc), the [Syncfusion® Blazor Extension](https://blazor.syncfusion.com/documentation/visual-studio-code-integration/create-project), or the [C# Dev Kit](https://marketplace.visualstudio.com/items?itemName=ms-dotnettools.csdevkit) extension.

{% endtabcontent %}

{% endtabcontents %}

N> Configure the appropriate [Interactive render mode](https://learn.microsoft.com/en-us/aspnet/core/blazor/components/render-modes?view=aspnetcore-10.0#render-modes) and [Interactivity location](https://learn.microsoft.com/en-us/aspnet/core/blazor/tooling?view=aspnetcore-10.0&pivots=vs) while creating a Blazor Web App. For detailed information, refer to the [interactive render mode documentation](https://blazor.syncfusion.com/documentation/common/interactive-render-mode).

### Install the required Blazor package

Install the [Syncfusion.Blazor.Chart3D](https://www.nuget.org/packages/Syncfusion.Blazor.Chart3D/) NuGet package. All Syncfusion Blazor packages are available on [nuget.org](https://www.nuget.org/packages?q=syncfusion.blazor). See the [NuGet packages](https://blazor.syncfusion.com/documentation/nuget-packages) topic for details. If using the `WebAssembly` or `Auto` render modes in the Blazor Web App, install this package in the `.Client` project.

{% tabcontents %}

{% tabcontent Visual Studio %}

1. Go to *Tools → NuGet Package Manager → Manage NuGet Packages for Solution*.
2. Search for the `Syncfusion.Blazor.Chart3D` NuGet package and install it.

Alternatively, you can install the same package using the Package Manager Console with the following command.

{% tabs %}
{% highlight razor tabtitle="Package Manager Console" %}

Install-Package Syncfusion.Blazor.Chart3D -Version {{ site.releaseversion }}

{% endhighlight %}
{% endtabs %}

{% endtabcontent %}

{% tabcontent Visual Studio Code %}

Open the terminal and run the following command.

{% tabs %}
{% highlight razor tabtitle="Terminal" %}

dotnet add package Syncfusion.Blazor.Chart3D -v {{ site.releaseversion }}

{% endhighlight %}
{% endtabs %}

{% endtabcontent %}

{% endtabcontents %}

### Add import namespaces

After the package is installed, open the **~/_Imports.razor** file from the `.Client` project and import the `Syncfusion.Blazor` and `Syncfusion.Blazor.Chart3D` namespaces.

{% tabs %}
{% highlight C# tabtitle="~/_Imports.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D

{% endhighlight %}
{% endtabs %}

### Register the Blazor service

Open the **Program.cs** file in the Blazor Web App and register the Blazor service and include the required namespace reference `using Syncfusion.Blazor;` at the top. If the **Interactive Render Mode** is set to `WebAssembly` or `Auto`, register the Blazor service in **Program.cs** files of both the server and client projects in your Blazor Web App.

{% tabs %}
{% highlight C# tabtitle="Program.cs" %}

builder.Services.AddSyncfusionBlazor();

{% endhighlight %}
{% endtabs %}

### Add script resource

Include the required [script references](https://blazor.syncfusion.com/documentation/common/adding-script-references) before the closing `</body>` tag in the **App.razor** file to enable 3D Circular Chart functionality.

{% tabs %}
{% highlight razor tabtitle="App.razor" %}

<script src="_content/Syncfusion.Blazor.Chart3D/scripts/sf-circular-chart-3d.min.js" type="text/javascript"></script>

{% endhighlight %}
{% endtabs %}

### Add the Blazor 3D Circular Chart component

Open a Razor file located in the **~/Pages/*.razor** (for example, **Home.razor**) and add the Blazor 3D Circular Chart component inside the `.Client` project razor file.

N> If the interactivity location is set to `Per page/component` in the Web App, define a render mode at the top of the razor file. (For example, `InteractiveServer`, `InteractiveWebAssembly` or `InteractiveAuto`). If the **Interactivity** is set to `Global` with `Auto` or `WebAssembly`, the render mode is automatically configured in the `App.razor` file by default.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@rendermode InteractiveAuto
@using Syncfusion.Blazor.Chart3D

<SfCircularChart3D Depth="50" Tilt="-30" RotationAngle="30"></SfCircularChart3D>

{% endhighlight %}
{% endtabs %}

## Run the application

{% tabcontents %}

{% tabcontent Visual Studio %}

Press <kbd>Ctrl</kbd>+<kbd>F5</kbd> (Windows) or <kbd>⌘</kbd>+<kbd>F5</kbd> (macOS) to launch the application. The Blazor 3D Circular Chart renders in your default web browser.

{% endtabcontent %}

{% tabcontent Visual Studio Code %}

Open the terminal and navigate to the main project folder (for example, `BlazorWebApp`) and run the following command.

{% tabs %}
{% highlight razor tabtitle="Terminal" %}

cd ..
cd BlazorWebApp
dotnet run

{% endhighlight %}
{% endtabs %}

{% endtabcontent %}

{% endtabcontents %}

## Populate the 3D Circular Chart with data

To bind data, assign a collection to the [DataSource](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSeries.html#Syncfusion_Blazor_Chart3D_CircularChart3DSeries_DataSource) property of [CircularChart3DSeries](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSeries.html). Map the property that holds the category names to [XName](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSeries.html#Syncfusion_Blazor_Chart3D_CircularChart3DSeries_XName) and the numeric property to [YName](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DSeries.html#Syncfusion_Blazor_Chart3D_CircularChart3DSeries_YName). Each slice size is its share of the total.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@rendermode InteractiveAuto
@using Syncfusion.Blazor.Chart3D

<SfCircularChart3D Depth="50" Tilt="-30" RotationAngle="30">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@BrowserShareData" XName="X" YName="Y">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>

@code {
    public class BrowserData
    {
        public string X { get; set; } = string.Empty;
        public double Y { get; set; }
    }

    private List<BrowserData> BrowserShareData = new List<BrowserData>
    {
        new BrowserData { X = "Chrome", Y = 65.4 },
        new BrowserData { X = "Safari", Y = 18.1 },
        new BrowserData { X = "Edge", Y = 5.2 },
        new BrowserData { X = "Firefox", Y = 2.5 },
        new BrowserData { X = "Opera", Y = 2.1 },
        new BrowserData { X = "Others", Y = 6.7 }
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/hNVxWVBOGrEWDptg?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" %}

## Add a title

Use the [Title](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_Title) property to add a title that describes the plotted data.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@rendermode InteractiveAuto
@using Syncfusion.Blazor.Chart3D

<SfCircularChart3D Title="Browser Market Share" Depth="50" Tilt="-30" RotationAngle="30">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@BrowserShareData" XName="X" YName="Y">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
</SfCircularChart3D>

@code {
    public class BrowserData
    {
        public string X { get; set; } = string.Empty;
        public double Y { get; set; }
    }

    private List<BrowserData> BrowserShareData = new List<BrowserData>
    {
        new BrowserData { X = "Chrome", Y = 65.4 },
        new BrowserData { X = "Safari", Y = 18.1 },
        new BrowserData { X = "Edge", Y = 5.2 },
        new BrowserData { X = "Firefox", Y = 2.5 },
        new BrowserData { X = "Opera", Y = 2.1 },
        new BrowserData { X = "Others", Y = 6.7 }
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/LtVdWLLErnrCSrPm?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" %}

## Enable the legend

Set the [Visible](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_Visible) property of [CircularChart3DLegendSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html) to **true** to show the legend. Use [Position](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_Position) to place it at the `Left`, `Right`, `Top`, `Bottom`, or `Auto` position.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@rendermode InteractiveAuto
@using Syncfusion.Blazor.Chart3D

<SfCircularChart3D Title="Browser Market Share" Depth="50" Tilt="-30" RotationAngle="30">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@BrowserShareData" XName="X" YName="Y">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DLegendSettings Visible="true" Position="LegendPosition.Bottom"></CircularChart3DLegendSettings>
</SfCircularChart3D>

@code {
    public class BrowserData
    {
        public string X { get; set; } = string.Empty;
        public double Y { get; set; }
    }

    private List<BrowserData> BrowserShareData = new List<BrowserData>
    {
        new BrowserData { X = "Chrome", Y = 65.4 },
        new BrowserData { X = "Safari", Y = 18.1 },
        new BrowserData { X = "Edge", Y = 5.2 },
        new BrowserData { X = "Firefox", Y = 2.5 },
        new BrowserData { X = "Opera", Y = 2.1 },
        new BrowserData { X = "Others", Y = 6.7 }
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/BDBxMLLaiZSqOjPL?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" %}

## Add a data label

Set the [Visible](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DDataLabelSettings_Visible) property of [CircularChart3DDataLabelSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DDataLabelSettings.html) to **true** to show the value of each slice.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@rendermode InteractiveAuto
@using Syncfusion.Blazor.Chart3D

<SfCircularChart3D Title="Browser Market Share" Depth="50" Tilt="-30" RotationAngle="30">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@BrowserShareData" XName="X" YName="Y">
            <CircularChart3DDataLabelSettings Visible="true"></CircularChart3DDataLabelSettings>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DLegendSettings Visible="true" Position="LegendPosition.Bottom"></CircularChart3DLegendSettings>
</SfCircularChart3D>

@code {
    public class BrowserData
    {
        public string X { get; set; } = string.Empty;
        public double Y { get; set; }
    }

    private List<BrowserData> BrowserShareData = new List<BrowserData>
    {
        new BrowserData { X = "Chrome", Y = 65.4 },
        new BrowserData { X = "Safari", Y = 18.1 },
        new BrowserData { X = "Edge", Y = 5.2 },
        new BrowserData { X = "Firefox", Y = 2.5 },
        new BrowserData { X = "Opera", Y = 2.1 },
        new BrowserData { X = "Others", Y = 6.7 }
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/LNrHirBuwobxBIts?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" %}

## Enable tooltip

Set the [Enable](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DTooltipSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DTooltipSettings_Enable) property of [CircularChart3DTooltipSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DTooltipSettings.html) to **true** to show the details of a slice when you hover over it.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@rendermode InteractiveAuto
@using Syncfusion.Blazor.Chart3D

<SfCircularChart3D Title="Browser Market Share" Depth="50" Tilt="-30" RotationAngle="30">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@BrowserShareData" XName="X" YName="Y">
            <CircularChart3DDataLabelSettings Visible="true"></CircularChart3DDataLabelSettings>
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DLegendSettings Visible="true" Position="LegendPosition.Bottom"></CircularChart3DLegendSettings>
    <CircularChart3DTooltipSettings Enable="true"></CircularChart3DTooltipSettings>
</SfCircularChart3D>

@code {
    public class BrowserData
    {
        public string X { get; set; } = string.Empty;
        public double Y { get; set; }
    }

    private List<BrowserData> BrowserShareData = new List<BrowserData>
    {
        new BrowserData { X = "Chrome", Y = 65.4 },
        new BrowserData { X = "Safari", Y = 18.1 },
        new BrowserData { X = "Edge", Y = 5.2 },
        new BrowserData { X = "Firefox", Y = 2.5 },
        new BrowserData { X = "Opera", Y = 2.1 },
        new BrowserData { X = "Others", Y = 6.7 }
    };
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/VDBHWVCYUGojBipG?appbar=false&editor=false&result=true&errorlist=false&theme=bootstrap5" backgroundimage "[Blazor 3D circular chart of browser market share with a title, data labels, and the legend at the bottom](images/getting-started/blazor-3d-circular-chart.webp)" %}

## See also

* [Getting started with Blazor WebAssembly App](https://blazor.syncfusion.com/documentation/getting-started/blazor-webassembly-app)
* [Getting started with Blazor Web App](https://blazor.syncfusion.com/documentation/getting-started/blazor-web-app)
* [Getting started with the Blazor 3D Chart](../3d-charts/getting-started-with-web-app)
