---
layout: post
title: Blazor 3D Circular Chart Getting Started (Server App) | Syncfusion®
description: Create a Blazor Web App with Server interactivity, install Syncfusion.Blazor.Chart3D, and render your first 3D pie or doughnut chart with step-by-step code.
platform: chart-sdk
control: 3D Circular Chart
documentation: ug
keywords: Blazor 3D Circular Chart, SfCircularChart3D, 3D pie chart, 3D doughnut chart, getting started, Blazor Server App, Blazor Web App Server interactivity
appliesto: UI Component Suite, Chart SDK
---

# Getting Started with Blazor 3D Circular Chart in a Server App

This section explains how to add the Blazor 3D Circular Chart to a Blazor Web App with the Server interactivity mode by using [Visual Studio](https://visualstudio.microsoft.com/vs/), [Visual Studio Code](https://code.visualstudio.com/), or the [.NET CLI](https://learn.microsoft.com/en-us/dotnet/core/tools/).

> **Ready to streamline your Blazor development?** <br/>Discover the full potential of Blazor components with AI Coding Assistants. Effortlessly integrate, configure, and enhance your projects with intelligent, context-aware code suggestions, streamlined setups, and real-time insights—all seamlessly integrated into your preferred AI-powered IDEs like VS Code, Cursor, Code Studio and more. [Explore AI Coding Assistants](https://blazor.syncfusion.com/documentation/ai-coding-assistant/overview)

## Create a new Blazor Web App with Server interactivity

{% tabcontents %}

{% tabcontent Visual Studio %}

Create a **Blazor Web App** with the **Server** interactivity mode in Visual Studio via [Microsoft Templates](https://learn.microsoft.com/en-us/aspnet/core/blazor/tooling?view=aspnetcore-10.0&pivots=vs) or the [Syncfusion® Blazor Extension](https://blazor.syncfusion.com/documentation/visual-studio-integration/template-studio).

{% endtabcontent %}

{% tabcontent Visual Studio Code %}

Run the following command to create a Blazor Web App with the Server interactivity mode.

{% tabs %}
{% highlight razor tabtitle="Terminal" %}

dotnet new blazor -o BlazorApp --interactivity Server
cd BlazorApp

{% endhighlight %}
{% endtabs %}

Alternatively, create a **Blazor Web App** with the **Server** interactivity mode in Visual Studio Code by using [Microsoft Templates](https://learn.microsoft.com/en-us/aspnet/core/blazor/tooling?view=aspnetcore-10.0&pivots=vsc), the [Syncfusion® Blazor Extension](https://blazor.syncfusion.com/documentation/visual-studio-code-integration/create-project), or the [C# Dev Kit](https://marketplace.visualstudio.com/items?itemName=ms-dotnettools.csdevkit) extension.

{% endtabcontent %}

{% tabcontent .NET CLI %}

Run the following command to create a Blazor Web App with the Server interactivity mode.

{% tabs %}
{% highlight razor tabtitle="Command Prompt" %}

dotnet new blazor -o BlazorApp --interactivity Server
cd BlazorApp

{% endhighlight %}
{% endtabs %}

{% endtabcontent %}

{% endtabcontents %}

N> Configure the appropriate [Interactive render mode](https://learn.microsoft.com/en-us/aspnet/core/blazor/components/render-modes?view=aspnetcore-10.0#render-modes) and [Interactivity location](https://learn.microsoft.com/en-us/aspnet/core/blazor/tooling?view=aspnetcore-10.0&pivots=vs) while creating the Blazor Web App. For detailed information, refer to the [interactive render mode documentation](https://blazor.syncfusion.com/documentation/common/interactive-render-mode).

### Install the required Blazor package

Install the [Syncfusion.Blazor.Chart3D](https://www.nuget.org/packages/Syncfusion.Blazor.Chart3D/) NuGet package. This package delivers every Blazor 3D chart component, including the Blazor 3D Circular Chart. All Syncfusion Blazor packages are available on [nuget.org](https://www.nuget.org/packages?q=syncfusion.blazor). See the [NuGet packages](https://blazor.syncfusion.com/documentation/nuget-packages) topic for details.

{% tabcontents %}

{% tabcontent Visual Studio %}

1. Go to *Tools → NuGet Package Manager → Manage NuGet Packages for Solution*.
2. Search the required NuGet package (`Syncfusion.Blazor.Chart3D`) and install it.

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

{% tabcontent .NET CLI %}

Open the command prompt and run the following command.

{% tabs %}
{% highlight razor tabtitle="Command Prompt" %}

dotnet add package Syncfusion.Blazor.Chart3D -v {{ site.releaseversion }}

{% endhighlight %}
{% endtabs %}

{% endtabcontent %}

{% endtabcontents %}

### Add import namespaces

After the package is installed, open the **~/Components/_Imports.razor** file and import the `Syncfusion.Blazor` and `Syncfusion.Blazor.Chart3D` namespaces.

{% tabs %}
{% highlight razor tabtitle="~/_Imports.razor" %}

@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D

{% endhighlight %}
{% endtabs %}

### Register the Blazor service

Open the **Program.cs** file in the Blazor Web App and register the Blazor service. Add `using Syncfusion.Blazor;` at the top of the file.

{% tabs %}
{% highlight C# tabtitle="Program.cs" %}

builder.Services.AddSyncfusionBlazor();

{% endhighlight %}
{% endtabs %}

## Add script resource

The script can be accessed from NuGet through [Static Web Assets](https://blazor.syncfusion.com/documentation/appearance/themes#static-web-assets). Include the required [script references](https://blazor.syncfusion.com/documentation/common/adding-script-references) before the closing `</body>` tag in the **~/Components/App.razor** file to enable 3D Circular Chart functionality.

{% tabs %}
{% highlight razor tabtitle="App.razor" %}

<script src="_content/Syncfusion.Blazor.Chart3D/scripts/sf-circular-chart-3d.min.js" type="text/javascript"></script>

{% endhighlight %}
{% endtabs %}

## Add the Blazor 3D Circular Chart component

Open a Razor file in the **~/Components/Pages** folder (for example, **Home.razor**) and add the Blazor 3D Circular Chart.

N> If the interactivity location is set to `Per page/component`, define a render mode at the top of the razor file. For example, use `@rendermode InteractiveServer`. If the Interactivity is set to `Global`, the render mode is automatically configured in the `App.razor` file by default.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@rendermode InteractiveServer
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Title="Browser Market Share" Tilt="-45">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@BrowserShareData" XName="X" YName="Y">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DLegendSettings Visible="true" Position="LegendPosition.Bottom" />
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

### Run the application

{% tabcontents %}

{% tabcontent Visual Studio %}

Press <kbd>Ctrl</kbd>+<kbd>F5</kbd> (Windows) or <kbd>⌘</kbd>+<kbd>F5</kbd> (macOS) to launch the application. The Blazor 3D Circular Chart renders in your default web browser.

{% endtabcontent %}

{% tabcontent Visual Studio Code %}

Open the terminal and run the following command.

{% tabs %}
{% highlight razor tabtitle="Terminal" %}

dotnet run

{% endhighlight %}
{% endtabs %}

{% endtabcontent %}

{% tabcontent .NET CLI %}

Open the command prompt and run the following command.

{% tabs %}
{% highlight razor tabtitle="Command Prompt" %}

dotnet run

{% endhighlight %}
{% endtabs %}

{% endtabcontent %}

{% endtabcontents %}

![3D pie chart of browser market share in a Blazor app](images/getting-started/blazor-3d-circular-chart.webp)

## Populate the 3D Circular Chart with data

The Blazor 3D Circular Chart (`SfCircularChart3D`) shows categorical data as 3D pie or doughnut slices. The sample uses the following settings:

* `DataSource` supplies the collection of data (`BrowserShareData`).
* `XName` maps the property that holds the category names (`BrowserData.X`). The names appear in the legend and tooltip.
* `YName` maps the numeric property (`BrowserData.Y`). Each slice size is its share of the total.
* `CircularChart3DLegendSettings` shows the legend when `Visible` is `true`. `Position` places it at the `Left`, `Right`, `Top`, `Bottom`, or `Auto` position.
* `Tilt` sets the viewing angle of the chart in degrees.

## See also

* [Getting started with Blazor WebAssembly App](https://blazor.syncfusion.com/documentation/getting-started/blazor-webassembly-app)
* [Getting started with Blazor Web App](https://blazor.syncfusion.com/documentation/getting-started/blazor-web-app)
