---
layout: post
title: WebMCP Tools for Blazor Chart | Syncfusion®
description: Learn about WebMCP (Model Context Protocol) and how to use it with the Syncfusion Blazor Chart component to expose chart operations to AI agents.
platform: chart-sdk
control: Charts
documentation: ug
appliesto: UI Component Suite, Chart SDK
---

# WebMCP Tools for Blazor Chart

**WebMCP** (Model Context Protocol) brings AI automation capabilities directly into the Syncfusion® Blazor Chart component. Instead of AI agents attempting to inspect the DOM or simulate user interactions, the chart explicitly exposes its capabilities through structured tool definitions, giving agents reliable and deterministic ways to inspect, modify, and interact with charts.

## What is WebMCP?

WebMCP is a proposed web standard that enables web applications to expose functionality as structured tools that AI agents can invoke directly. Each tool includes:

* **Natural Language Description** - Explains what the tool does in human-readable terms
* **Input Schema** - JSON Schema definitions describing the parameters the tool accepts
* **Execution Context** - Direct invocation through the chart APIs without DOM manipulation or UI simulation

### Key concepts

* **Tool**: A chart operation with schema definitions that agents can invoke
* **ModelContext**: The browser API (`document.modelContext`) that manages tool registration and invocation
* **Schema**: JSON Schema definitions describing tool inputs and constraints
* **Agent**: An autonomous LLM-powered assistant that can understand goals and invoke registered tools to accomplish tasks

### Browser support

WebMCP support depends on the browser exposing the `document.modelContext` API. When the API is unavailable, the chart skips tool registration and continues to render and behave normally.

N> **Note:** WebMCP is an experimental browser standard. The API and browser behavior may change as the standard evolves.

## Why use WebMCP for Chart?

The Syncfusion Blazor Chart integration with WebMCP provides significant benefits for building AI-powered data visualization applications.

### Key benefits

* **Universal Tool Access** - AI agents and compatible clients can discover and invoke chart operations
* **Zero Custom Integration** - Set [EnableWebMcp](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfChart.html#Syncfusion_Blazor_Charts_SfChart_EnableWebMcp) to `true`, and the component manages tool registration and schema binding
* **Schema-Validated I/O** - Tool inputs use JSON Schema, helping clients validate requests before they are sent
* **Controlled Execution** - Applications can monitor, validate, restrict, or cancel tool operations before execution
* **Multi-Instance Friendly** - Unique tool prefixes prevent naming conflicts when multiple chart instances are present
* **Native Chart Integration** - Tools operate through the chart APIs instead of DOM inspection
* **Real-Time Feedback** - Structured responses allow agents to confirm results and continue multi-step workflows

## How WebMCP works in Chart

Understanding how WebMCP processes a request helps you write clearer prompts and obtain more reliable results.

### The execution pipeline

When an AI agent invokes a Chart WebMCP tool, the following process occurs:

* **Tool Discovery** - The agent retrieves the available chart tool schemas
* **Tool Registration** - The chart registers its tools on `document.modelContext` with an instance-specific prefix
* **Tool Invocation** - The agent invokes a registered tool with structured input
* **Adapter Routing** - The WebMCP adapter resolves the tool and validates the request
* **Host Review** - The [OnWebMcpExecute](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartEvents.html#Syncfusion_Blazor_Charts_ChartEvents_OnWebMcpExecute) event lets the host audit, restrict, or cancel the call before it runs
* **Confirmation** - Tools that require confirmation prompt the user, and the user's decision is honored
* **Execution** - The requested chart operation is performed
* **Response Formatting** - A structured success or error response is returned to the agent

## Integration

WebMCP integrates into Syncfusion Blazor Chart applications once the chart is configured and the Blazor service is registered. The steps below enable WebMCP support, register the chart tools, customize tool exposure, and monitor tool execution.

### Step 1: Enable WebMCP support

Set [EnableWebMcp](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfChart.html#Syncfusion_Blazor_Charts_SfChart_EnableWebMcp) to `true` on the `SfChart` component to opt in. The chart creates its WebMCP adapter and registers the catalog with the browser on first render. WebMCP is disabled by default and must be opted into explicitly.

N> WebMCP support requires `Syncfusion.Blazor.Charts` **35.1.41 or later**. Earlier 35.1.x packages do not expose `EnableWebMcp`, `ChartWebMcpSettings`, [ChartWebMcpTool](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpTool.html), or [ChartEvents.OnWebMcpExecute](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartEvents.html#Syncfusion_Blazor_Charts_ChartEvents_OnWebMcpExecute).

```cshtml

@using Syncfusion.Blazor.Charts

<SfChart ID="sales" Title="Monthly Sales" EnableWebMcp="true">
    <ChartPrimaryXAxis ValueType="Syncfusion.Blazor.Charts.ValueType.Category"></ChartPrimaryXAxis>
    <ChartSeriesCollection>
        <ChartSeries DataSource="@Sales" XName="Month" YName="SalesValue" Type="ChartSeriesType.Column" Name="Sales">
        </ChartSeries>
    </ChartSeriesCollection>
</SfChart>

@code {
    public class SalesInfo
    {
        public string Month { get; set; }
        public double SalesValue { get; set; }
    }

    public List<SalesInfo> Sales = new List<SalesInfo>
    {
        new SalesInfo { Month = "Jan", SalesValue = 35 },
        new SalesInfo { Month = "Feb", SalesValue = 28 },
        new SalesInfo { Month = "Mar", SalesValue = 34 }
    };
}

```

N> When WebMCP is enabled, read-only catalog tools (such as `getInfo`, `getSeriesData`, and `getAxes`) return chart data to the calling agent. Enable WebMCP only when that data exposure is acceptable for your application.

### Step 2: Register chart tools

With [EnableWebMcp](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfChart.html#Syncfusion_Blazor_Charts_SfChart_EnableWebMcp) set to `true`, the supported chart tools are registered with the WebMCP runtime and become discoverable by authorized clients. No additional component or module injection is required in Blazor.

The tools are registered under an instance-specific prefix so that multiple charts on the same page do not conflict. The prefix is derived from the [ChartWebMcpSettings.Name](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpSettings.html#Syncfusion_Blazor_Charts_ChartWebMcpSettings_Name) value when it is set, then the chart `ID`, and finally `SfChart-{DataId}`.

### Step 3: Customize tool registration

Use the [ChartWebMcpSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpSettings.html) child component to give the chart a logical tool-group name. The [Name](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpSettings.html#Syncfusion_Blazor_Charts_ChartWebMcpSettings_Name) becomes the browser registration prefix (`{Name}_{toolName}`). When [Name](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpSettings.html#Syncfusion_Blazor_Charts_ChartWebMcpSettings_Name) is empty, the parent chart's `ID` is used, then `SfChart-{DataId}`. Give each chart a unique `ID` or `Name` when more than one chart has WebMCP enabled.

```cshtml

<SfChart ID="sales" Title="Monthly Sales" EnableWebMcp="true">
    <ChartWebMcpSettings Name="SalesChart">
    </ChartWebMcpSettings>
    <ChartPrimaryXAxis ValueType="Syncfusion.Blazor.Charts.ValueType.Category"></ChartPrimaryXAxis>
    <ChartSeriesCollection>
        <ChartSeries DataSource="@Sales" XName="Month" YName="SalesValue" Type="ChartSeriesType.Column" Name="Sales">
        </ChartSeries>
    </ChartSeriesCollection>
</SfChart>

```

To select which tools the agent sees, nest one or more [ChartWebMcpTool](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpTool.html) entries inside [ChartWebMcpSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpSettings.html). The [ChartWebMcpTools](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpTools.html) component groups the tool entries, and each entry maps to a built-in operation through the [Command](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpTool.html#Syncfusion_Blazor_Charts_ChartWebMcpTool_Command) parameter, which accepts a value from the [ChartWebMcpToolCommand](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpToolCommand.html) enumeration.

Each entry supports the following customizations:

* Set [Enabled](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpTool.html#Syncfusion_Blazor_Charts_ChartWebMcpTool_Enabled) to `false` to remove a built-in tool from the registered set.
* Override [Name](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpTool.html#Syncfusion_Blazor_Charts_ChartWebMcpTool_Name) and [Description](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpTool.html#Syncfusion_Blazor_Charts_ChartWebMcpTool_Description) to give a built-in tool a different agent-facing identity.
* Set [Command](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpTool.html#Syncfusion_Blazor_Charts_ChartWebMcpTool_Command) to `Custom` and supply [Name](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpTool.html#Syncfusion_Blazor_Charts_ChartWebMcpTool_Name), [Description](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpTool.html#Syncfusion_Blazor_Charts_ChartWebMcpTool_Description), and [InputSchema](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpTool.html#Syncfusion_Blazor_Charts_ChartWebMcpTool_InputSchema) to register a fully custom tool. [InputSchema](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpTool.html#Syncfusion_Blazor_Charts_ChartWebMcpTool_InputSchema) is a JSON-encoded string (for example `{"type":"object","properties":{}}`).

```cshtml

@using Syncfusion.Blazor.Charts

<SfChart ID="sales" Title="Monthly Sales" EnableWebMcp="true">
    <ChartWebMcpSettings Name="SalesChart">
        <ChartWebMcpTools>
            <ChartWebMcpTool Command="@ChartWebMcpToolCommand.Print" Enabled="false" />
            <ChartWebMcpTool Command="@ChartWebMcpToolCommand.GetInfo" Name="getSalesChartInfo" Description="Return the current chart configuration." />
            <ChartWebMcpTool Command="@ChartWebMcpToolCommand.Custom" Name="getPeakMonth" Description="Returns the month with the highest sales value." InputSchema="@PeakMonthSchema" />
        </ChartWebMcpTools>
    </ChartWebMcpSettings>
    <ChartPrimaryXAxis ValueType="Syncfusion.Blazor.Charts.ValueType.Category"></ChartPrimaryXAxis>
    <ChartSeriesCollection>
        <ChartSeries DataSource="@Sales" XName="Month" YName="SalesValue" Type="ChartSeriesType.Column" Name="Sales">
        </ChartSeries>
    </ChartSeriesCollection>
</SfChart>

@code {
    private readonly string PeakMonthSchema = "{\"type\":\"object\",\"properties\":{\"seriesName\":{\"type\":\"string\"}}}";

    public class SalesInfo
    {
        public string Month { get; set; }
        public double SalesValue { get; set; }
    }

    public List<SalesInfo> Sales = new List<SalesInfo>
    {
        new SalesInfo { Month = "Jan", SalesValue = 35 },
        new SalesInfo { Month = "Feb", SalesValue = 28 },
        new SalesInfo { Month = "Mar", SalesValue = 34 }
    };
}

```

N> A misconfiguration in `ChartWebMcpTool` is logged and skipped instead of throwing, so a partially configured entry does not break the page. A `Command="Custom"` tool requires `Name`, `Description`, and `InputSchema`. `InputSchema` applies only to custom tools; setting it on a built-in command logs a configuration warning and skips that entry, so its `Name` and `Description` overrides are not applied either.

### Step 4: Monitor and control tool execution

Bind [ChartEvents.OnWebMcpExecute](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartEvents.html#Syncfusion_Blazor_Charts_ChartEvents_OnWebMcpExecute) to a host handler to audit, cancel, or reshape a WebMCP write-tool call before it runs. The dispatcher raises this event before the confirmation dialog, so the host can audit, veto, or customize the response before the user is prompted. The event fires for every write tool that reaches the dispatcher, including built-in tools that are not registered through [ChartWebMcpTool](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpTool.html), so a single binding defends against any built-in write tool.

The event argument [ChartWebMcpExecuteEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpExecuteEventArgs.html) exposes the following members:

* [Command](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpExecuteEventArgs.html#Syncfusion_Blazor_Charts_ChartWebMcpExecuteEventArgs_Command) - The built-in operation this invocation maps to (or `Custom` for host-registered tools).
* [Name](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpExecuteEventArgs.html#Syncfusion_Blazor_Charts_ChartWebMcpExecuteEventArgs_Name) - The bare catalog name the dispatcher is about to execute.
* [Arguments](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpExecuteEventArgs.html#Syncfusion_Blazor_Charts_ChartWebMcpExecuteEventArgs_Arguments) - The agent's arguments as a read-only dictionary of CLR objects.
* [Cancel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpExecuteEventArgs.html#Syncfusion_Blazor_Charts_ChartWebMcpExecuteEventArgs_Cancel) - Set to `true` to veto the operation without showing the dialog.
* [ShowConfirmationDialog](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpExecuteEventArgs.html#Syncfusion_Blazor_Charts_ChartWebMcpExecuteEventArgs_ShowConfirmationDialog) - Override the catalog-driven dialog flag to force or suppress the prompt.
* [CancellationResponse](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpExecuteEventArgs.html#Syncfusion_Blazor_Charts_ChartWebMcpExecuteEventArgs_CancellationResponse) - Customize the message returned to the agent when the host vetoes the call or the user denies the dialog.
* [Result](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpExecuteEventArgs.html#Syncfusion_Blazor_Charts_ChartWebMcpExecuteEventArgs_Result) - Supply a JSON string to short-circuit a per-instance entry (a custom tool or a built-in override) with a host-produced result. Required for `Command="Custom"` tools; ignored for plain built-ins that have no matching `ChartWebMcpTool` entry.

```cshtml

@using Syncfusion.Blazor.Charts

<SfChart ID="sales" Title="Monthly Sales" EnableWebMcp="true">
    <ChartEvents OnWebMcpExecute="OnWebMcpExecute" />
    <ChartWebMcpSettings Name="SalesChart">
    </ChartWebMcpSettings>
    <ChartPrimaryXAxis ValueType="Syncfusion.Blazor.Charts.ValueType.Category"></ChartPrimaryXAxis>
    <ChartSeriesCollection>
        <ChartSeries DataSource="@Sales" XName="Month" YName="SalesValue" Type="ChartSeriesType.Column" Name="Sales">
        </ChartSeries>
    </ChartSeriesCollection>
</SfChart>

@code {
    public class SalesInfo
    {
        public string Month { get; set; }
        public double SalesValue { get; set; }
    }

    public List<SalesInfo> Sales = new List<SalesInfo>
    {
        new SalesInfo { Month = "Jan", SalesValue = 35 },
        new SalesInfo { Month = "Feb", SalesValue = 28 },
        new SalesInfo { Month = "Mar", SalesValue = 34 }
    };

    private void OnWebMcpExecute(ChartWebMcpExecuteEventArgs args)
    {
        // Veto a write tool by name without showing the user a prompt.
        if (args.Name == "updateTitle")
        {
            args.Cancel = true;
            args.CancellationResponse = "[USER_CANCELLED] title changes are disabled for this chart.";
            return;
        }

        // Force a confirmation dialog for any tool that reaches the event.
        args.ShowConfirmationDialog = true;
    }
}

```

### Step 5: Discover tools at runtime

Call [GetWebMcpToolsAsync](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.SfChart.html#Syncfusion_Blazor_Charts_SfChart_GetWebMcpToolsAsync_System_Collections_Generic_IEnumerable_System_String__) on the chart instance to read the current effective tool list, including any per-instance overrides applied through [ChartWebMcpSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpSettings.html). Pass an optional list of tool names to filter the result. Each entry implements [IChartWebMcpTool](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.IChartWebMcpTool.html) and exposes [Name](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.IChartWebMcpTool.html#Syncfusion_Blazor_Charts_IChartWebMcpTool_Name), [Description](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.IChartWebMcpTool.html#Syncfusion_Blazor_Charts_IChartWebMcpTool_Description), and [InputSchema](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.IChartWebMcpTool.html#Syncfusion_Blazor_Charts_IChartWebMcpTool_InputSchema).

```cshtml

@using Syncfusion.Blazor.Charts

<SfChart @ref="ChartRef" ID="sales" Title="Monthly Sales" EnableWebMcp="true">
    <ChartPrimaryXAxis ValueType="Syncfusion.Blazor.Charts.ValueType.Category"></ChartPrimaryXAxis>
    <ChartSeriesCollection>
        <ChartSeries DataSource="@Sales" XName="Month" YName="SalesValue" Type="ChartSeriesType.Column" Name="Sales">
        </ChartSeries>
    </ChartSeriesCollection>
</SfChart>

@code {
    private SfChart ChartRef;

    private async Task ListChartTools()
    {
        IReadOnlyList<IChartWebMcpTool> tools = await ChartRef.GetWebMcpToolsAsync();
        foreach (var tool in tools)
        {
            // Inspect tool.Name, tool.Description, and tool.InputSchema here.
        }
    }
}

```

## Common use cases

### AI-assisted chart inspection

Agents can inspect the current chart configuration, series, axes, annotations, legend, indicators, and selected data.

**Example:** "Show the current chart configuration, including the series names, series types, axis settings, and zoom state."

### Series and data management

Agents can add, update, remove, or hide series and can append, query, update, or remove data points.

**Example:** "Add a line series named 'Revenue' with the provided data, and update the chart title to 'Sales Trends 2024'."

### Axis and zoom configuration

Agents can add or update axes, set ranges and intervals, configure zoom behavior, and reset the zoom state.

**Example:** "Update the primary Y-axis range from 0 to 1000 with an interval of 100."

### Interactive data exploration

Agents can select data points, query selected data, display tooltips or crosshairs, and toggle series visibility.

**Example:** "Select the highest value in the Revenue series and show its tooltip."

### Annotation and reporting workflows

Agents can add or update annotations, export charts, and print visualizations.

**Example:** "Add an annotation labeled 'Peak Sales' to the highest point in the Revenue series and export the chart as a PNG."

## Supported features

The Syncfusion Blazor Chart component exposes 36 WebMCP tools for inspecting chart state, managing data and configuration, controlling interactions, and exporting visualizations.

| Category | Tools | Purpose |
| --- | --- | --- |
| **Chart Inspection** | `getInfo`, `getAxes`, `getLegend`, `getIndicators`, `getStriplines`, `getAnnotations` | Inspect chart configuration and visual metadata |
| **Series and Data** | `addSeries`, `updateSeries`, `removeSeries`, `clearSeries`, `setSeriesVisibility`, `getSeriesData`, `appendData`, `updateDataSource`, `getPoint`, `updatePoint`, `removePoints` | Manage series configuration and data points |
| **Axes and Zoom** | `addAxis`, `updateAxis`, `removeAxis`, `setZoom`, `resetZoom` | Manage axes and zoom behavior |
| **Annotations** | `addAnnotation`, `updateAnnotation`, `removeAnnotation` | Create and maintain chart annotations |
| **Selection and Interaction** | `selectPoints`, `clearSelection`, `getSelectedData`, `showTooltip`, `hideTooltip`, `showCrosshair`, `hideCrosshair` | Control point selection and interactive elements |
| **Chart Configuration** | `updateTitle`, `animate` | Update the chart title and run the chart animation |
| **Export and Output** | `export`, `print` | Export or print the chart |

### Complete tool reference

| Tool | Description |
| --- | --- |
| `addAnnotation` | Adds one or more annotations to the chart. Use `text` for the annotation content, and set `coordinateUnits` to `Point` to place the annotation at chart data values. |
| `addAxis` | Adds secondary axes to the chart. |
| `addSeries` | Adds one or more series to the chart. |
| `animate` | Starts chart animation with an optional duration in milliseconds (defaults to 1000 ms). |
| `appendData` | Appends data records to one or more chart series in a single operation and optionally limits the retained records. |
| `clearSelection` | Clears all chart selections. |
| `clearSeries` | Removes all series from the chart. |
| `export` | Exports the chart in PNG, JPEG, SVG, PDF, XLSX, or CSV format. |
| `getAnnotations` | Returns all chart annotations. |
| `getAxes` | Returns chart axis information. |
| `getIndicators` | Returns configured chart indicators. |
| `getInfo` | Returns the current chart configuration and series information. |
| `getLegend` | Returns chart legend information. |
| `getPoint` | Returns information about a specific chart point. |
| `getSelectedData` | Returns the currently selected chart data points. |
| `getSeriesData` | Returns data points from a chart series. |
| `getStriplines` | Returns chart stripline information. |
| `hideCrosshair` | Hides the displayed chart crosshair and, by default, disables the crosshair module so later hovers and show calls do not display it. |
| `hideTooltip` | Hides the displayed chart tooltip and, by default, disables the tooltip module so later hovers and show calls do not display it. |
| `print` | Prints the chart. |
| `removeAnnotation` | Removes a chart annotation. |
| `removeAxis` | Removes a secondary chart axis. |
| `removePoints` | Removes data points from one or more chart series in a single operation. |
| `removeSeries` | Removes a series from the chart. |
| `resetZoom` | Resets chart zoom settings. |
| `selectPoints` | Selects chart data points. |
| `setSeriesVisibility` | Shows or hides a chart series. |
| `setZoom` | Updates chart zoom settings. |
| `showCrosshair` | Displays the chart crosshair at the given coordinates, optionally customizing the line color, dash pattern, and width. |
| `showTooltip` | Displays the chart tooltip at the given point, optionally customizing the header, format, shared mode, and fill. |
| `updateAnnotation` | Updates the position and coordinate settings of an existing chart annotation that was created through WebMCP. |
| `updateAxis` | Updates chart axis properties. |
| `updateDataSource` | Updates the chart data source or a series data source. |
| `updatePoint` | Updates a data point in a chart series. |
| `updateSeries` | Updates properties of an existing chart series. |
| `updateTitle` | Updates the chart title and subtitle. |

## Writing effective prompts

AI responses are only as reliable as the prompt provided. Specific prompts help the agent choose the appropriate chart tools and supply valid parameters.

**Good prompt example:** "Update the primary Y-axis minimum to 0, maximum to 1000, and interval to 100, then export the chart as a PNG named sales-report-2024."

**Vague prompt example:** "Make the chart better."

### Tips for effective prompts

* **Identify the chart element** - Specify a series name or index, axis name, annotation ID, or point index
* **Provide exact values** - Include data, ranges, intervals, colors, dimensions, and export formats
* **State the intended action** - Clearly distinguish between adding, updating, removing, selecting, showing, or hiding
* **Use precise point references** - Provide an X value or point index when targeting a data point
* **Limit large results** - Specify a result count when requesting data from large series
* **Describe multi-step order** - State the required sequence when combining inspection, modification, and export operations

## Limitations

* **Experimental status** - WebMCP is a preview standard, so APIs and browser support may change
* **Browser dependency** - The browser must expose the `document.modelContext` API for the tools to be registered
* **Chart instance scope** - A tool operates on the chart instance with which it is registered
* **Data exposure through read tools** - Read-only tools return chart series, axis, and configuration data to the agent, so enable WebMCP only when that exposure is acceptable
* **Write tools require host review** - Write tools can be vetoed or gated by the [OnWebMcpExecute](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartEvents.html#Syncfusion_Blazor_Charts_ChartEvents_OnWebMcpExecute) handler, and tools flagged for confirmation prompt the user
* **Invalid tool entries are skipped** - A [ChartWebMcpTool](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Charts.ChartWebMcpTool.html) with an invalid configuration is logged and omitted from the registered set instead of throwing. This includes custom tools missing any of `Name`/`Description`/`InputSchema`, and built-in overrides that set `InputSchema` (the entry is dropped, taking its `Name`/`Description` overrides with it).
* **Prompt clarity affects results** - Ambiguous series, axis, annotation, or point references can produce unintended results
* **Application authorization remains required** - Applications should validate AI-generated requests before allowing configuration changes, data mutations, exports, or printing

## See also

* [Getting Started with Blazor Charts](./getting-started-with-web-app)
* [Blazor Charts Overview](./overview)
* [Chart Events](./events)
