---
layout: post
title: Chart events in ASP.NET Core Charts | Syncfusion
description: Learn here all about Chart events in Syncfusion ASP.NET Core Charts component of Syncfusion Essential JS 2 and more.
platform: chart-sdk
control: Chart events 
documentation: ug
domainurl: https://help.syncfusion.com/chart-sdk
appliesto: UI Component Suite, Chart SDK
---

# Chart events in ASP.NET Core Chart Component

Chart events are callback functions that the Syncfusion EJ2 Chart component triggers at different stages of its life cycle. They allow developers to respond to user interactions, customize rendering, control behavior, and extend chart functionality without modifying the core component. These events enable developers to implement custom logic, enhance interactivity, and tailor the chart's behavior to specific requirements, thereby providing a more dynamic and responsive user experience.

For a complete list of supported ASP.NET Core and Syncfusion package versions, see the [Getting Started](./getting-started) page. In the tag-helper views, every event is attached as an attribute on `<ejs-chart>` (for example, `pointClick`, `tooltipRender`) and points to a JavaScript handler function defined in a `<script>` block on the same page; in the Razor views the same events are configured fluently on `Html.EJS().Chart(...)`.

**Available events**

| Group | Events |
| --- | --- |
| Animation | `animationComplete` | 
| Labels and Axes | `axisLabelRender`, `axisLabelClick`, `axisRangeCalculated`, `axisMultiLabelRender`, `multiLevelLabelClick` |
| Series and Points | `seriesRender`, `pointClick`, `pointDoubleClick`, `pointMove`, `pointRender`, `textRender` |
| Data Editing (Drag) | `dragStart`, `drag`, `dragEnd` |
| Tooltip | `tooltipRender`, `sharedTooltipRender` |
| Legend | `legendRender`, `legendClick` |
| Annotations | `annotationRender` |
| Zooming and Scrolling | `zooming` (exposed as `OnZooming`), `zoomComplete`, `scrollChanged`, `scrollStart`, `scrollEnd` |
| Selection and Drag | `dragComplete`, `selectionComplete` |
| Mouse Events | `chartMouseDown`, `chartMouseMove`, `chartMouseUp`, `chartMouseLeave`, `chartMouseClick`, `chartDoubleClick` |
| Life cycle and Layout | `load`, `loaded`, `beforeResize`, `resized`, `beforePrint`, `beforeExport`, `afterExport` |
| WebGL Boost | `boostStateChanged`, `boostFallback` |


## Animation

### animationComplete
Triggered after a series animation completes. Use this event to chain additional UI work, run custom transitions, or release a loading indicator. The series must have `animation.enable = true` for this event to fire. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_AnimationComplete).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/animationComplete/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="AnimationComplete.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/animationComplete/animationComplete.cs %}
{% endhighlight %}
{% endtabs %}
  


## Labels and Axes

### axisLabelRender
Triggered before an axis label is rendered so you can customize its text and style. Set `args.cancel = true` to hide an individual label. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_AxisLabelRender).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/axisLabelRender/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="AxisLabelRender.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/axisLabelRender/axisLabelRender.cs %}
{% endhighlight %}
{% endtabs %}
  

### axisLabelClick
Triggered when an axis label is clicked. Use it to drill into a category, toggle an axis-level filter, or open a side panel for the clicked label. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_AxisLabelClick).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/axisLabelClick/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="AxisLabelClick.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/axisLabelClick/axisLabelClick.cs %}
{% endhighlight %}
{% endtabs %}
  

### axisRangeCalculated
Triggered after the axis range (minimum, maximum, and interval) is calculated, allowing you to override the values. For category axes, `minimum` and `maximum` apply to category index positions rather than labels. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_AxisRangeCalculated).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/axisRangeCalculated/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="AxisRangeCalculated.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/axisRangeCalculated/axisRangeCalculated.cs %}
{% endhighlight %}
{% endtabs %}
  

### axisMultiLabelRender
Triggered before multi-level axis labels are rendered so you can customize their text and style. Multi-level labels must be configured on the axis via the `MultiLevelLabels` property. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_AxisMultiLabelRender).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/axisMultiLabelRender/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="AxisMultiLabelRender.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/axisMultiLabelRender/axisMultiLabelRender.cs %}
{% endhighlight %}
{% endtabs %}
  

### multiLevelLabelClick
Triggered when a multi-level axis label segment is clicked. Requires `MultiLevelLabels` to be configured on the axis. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_MultiLevelLabelClick).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/multiLevelLabelClick/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="MultiLevelLabelClick.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/multiLevelLabelClick/multiLevelLabelClick.cs %}
{% endhighlight %}
{% endtabs %}
  

## Series and Points

### seriesRender
Triggered before a series is rendered so you can customize its appearance and properties (for example, fill, opacity, border, width, or `columnWidth`). To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_SeriesRender).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/seriesRender/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="SeriesRender.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/seriesRender/seriesRender.cs %}
{% endhighlight %}
{% endtabs %}
  

### pointClick
Triggered when a data point or its symbol is clicked. Use this event to perform actions such as highlighting, drilling down, or showing custom details for the selected point. Inspect `args.point`, `args.series`, `args.pointIndex`, and `args.seriesIndex` for details. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_PointClick).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/pointClick/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="PointClick.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/pointClick/pointClick.cs %}
{% endhighlight %}
{% endtabs %}


### pointDoubleClick
Triggered when a data point or its symbol is double-clicked. Use this event for quick-edit workflows, navigation, or toggling detailed views for the target point. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_PointDoubleClick).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/pointDoubleClick/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="PointDoubleClick.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/pointDoubleClick/pointDoubleClick.cs %}
{% endhighlight %}
{% endtabs %}


### pointMove
Triggered when the pointer moves over a data point. Use this event to show contextual UI, update external indicators, or track the hovered point dynamically. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_PointMove).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/pointMove/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="PointMove.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/pointMove/pointMove.cs %}
{% endhighlight %}
{% endtabs %}


### pointRender
Triggered before an individual data point is rendered so you can customize its visual properties such as `fill`, `border`, `shape`, size, and corner radius. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_PointRender).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/pointRender/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="PointRender.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/pointRender/pointRender.cs %}
{% endhighlight %}
{% endtabs %}


### textRender (Data Labels)
Triggered before a data label is rendered so you can customize label text, style, template, or position. You can also set `args.font` and `args.color` to format the label. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_TextRender).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/textRender/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="TextRender.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/textRender/textRender.cs %}
{% endhighlight %}
{% endtabs %}
  

## Data Editing (Drag)

### dragStart

Triggered when a data point drag operation begins on a series with dragging enabled (via `dragSettings`). Requires the series to have `DragSettings.Enable = true`. Use this event to validate the drag action, apply constraints, or cancel the drag before it proceeds. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_DragStart).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/dragStart/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="DragStart.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/dragStart/dragStart.cs %}
{% endhighlight %}
{% endtabs %}
  

### drag

Triggered continuously while a data point is being dragged. Use this event to provide live feedback, enforce boundaries, or update the UI as the point’s position changes. Requires the series to have `DragSettings.Enable = true`. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_Drag).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/drag/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Drag.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/drag/drag.cs %}
{% endhighlight %}
{% endtabs %}
  

### dragEnd

Triggered when a data point drag operation completes (pointer released) and the new value is committed. Use this event to persist changes, refresh related UI, or perform post-edit actions. Requires the series to have `DragSettings.Enable = true`. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_DragEnd).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/dragEnd/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="DragEnd.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/dragEnd/dragEnd.cs %}
{% endhighlight %}
{% endtabs %}
  

## Tooltip

### tooltipRender
Triggered before a tooltip for a point in a single-series tooltip is shown so you can customize content and style. Requires `Tooltip.Enable = true`. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_TooltipRender).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/tooltipRender/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="TooltipRender.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/tooltipRender/tooltipRender.cs %}
{% endhighlight %}
{% endtabs %}
  

### sharedTooltipRender
Triggered before a shared tooltip is shown (aggregating multiple series at the same x-value) so you can customize the aggregated content. Requires `Tooltip.Enable = true` and `Tooltip.Shared = true`. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_SharedTooltipRender).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/sharedTooltipRender/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="SharedTooltipRender.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/sharedTooltipRender/sharedTooltipRender.cs %}
{% endhighlight %}
{% endtabs %}
  

## Legend

### legendRender
Triggered before a legend item is rendered so you can customize the legend text, shape, and fill. The `shape` value must be a valid `LegendShape` enum value (for example, `Circle`, `Rectangle`, `Diamond`). To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_LegendRender).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/legendRender/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="LegendRender.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/legendRender/legendRender.cs %}
{% endhighlight %}
{% endtabs %}
  

### legendClick
Triggered when a legend item is clicked. Use this event to filter, isolate, or highlight related data in response to the selection. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_LegendClick).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/legendClick/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="LegendClick.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/legendClick/legendClick.cs %}
{% endhighlight %}
{% endtabs %}
  

## Annotations

### annotationRender
Triggered before each chart annotation is rendered so you can customize or cancel it. Requires an `Annotations` configuration on the chart. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_AnnotationRender).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/annotationRender/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="AnnotationRender.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/annotationRender/annotationRender.cs %}
{% endhighlight %}
{% endtabs %}
  

## Zooming and Scrolling

### onZooming
Triggered during zoom or pan interactions, providing per-axis zoom information that can be modified or canceled. Requires `ZoomSettings` to be configured on the chart (for example, `EnableSelectionZooming = true`). To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_OnZooming).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/zooming/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Zooming.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/zooming/zooming.cs %}
{% endhighlight %}
{% endtabs %}
  

### zoomComplete
Triggered after a zoom or pan action completes for an axis. Requires `ZoomSettings` to be configured on the chart (for example, `EnableSelectionZooming = true`). To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_ZoomComplete).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/zoomComplete/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="ZoomComplete.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/zoomComplete/zoomComplete.cs %}
{% endhighlight %}
{% endtabs %}
  

### scrollChanged
Triggered during scrollbar interactions to indicate visible range or zoom changes. Requires `ScrollbarSettings.Enable = true` on the axis. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_ScrollChanged).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/scrollChanged/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="scrollChanged.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/scrollChanged/scrollChanged.cs %}
{% endhighlight %}
{% endtabs %}
  

### scrollStart
Triggered when a scrollbar interaction begins. Use this event to capture the previous range before the user changes the viewport, or to apply initial constraints when scrolling starts. Requires `ScrollbarSettings.Enable = true` on the axis. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_ScrollStart).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/scrollStart/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="ScrollStart.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/scrollStart/scrollStart.cs %}
{% endhighlight %}
{% endtabs %}


### scrollEnd
Triggered when a scrollbar interaction ends and the new viewport range is committed. Use this event to persist the visible range or to refresh related UI. Requires `ScrollbarSettings.Enable = true` on the axis. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_ScrollEnd).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/scrollEnd/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="ScrollEnd.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/scrollEnd/scrollEnd.cs %}
{% endhighlight %}
{% endtabs %}


## Selection and Drag

### dragComplete
Triggered after a drag-selection area or zoom region is completed. Requires `SelectionMode` to be set to a drag-based value (for example, `DragXY`, `DragX`, or `DragY`). To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_DragComplete).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/dragComplete/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="DragComplete.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/dragComplete/dragComplete.cs %}
{% endhighlight %}
{% endtabs %}
  

### selectionComplete
Triggered after a selection action (by click or drag) completes. Requires `SelectionMode` to be set to a value that enables selection (for example, `Point`, `Series`, `Cluster`, `DragXY`). To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_SelectionComplete).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/selectionComplete/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="SelectionComplete.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/selectionComplete/selectionComplete.cs %}
{% endhighlight %}
{% endtabs %}
  

## Mouse Events

### chartMouseDown
Triggered when a mouse down action occurs over the chart area. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_ChartMouseDown).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/chartMouseDown/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="ChartMouseDown.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/chartMouseDown/chartMouseDown.cs %}
{% endhighlight %}
{% endtabs %}
  

### chartMouseMove
Triggered when the mouse moves over the chart area. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_ChartMouseMove).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/chartMouseMove/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="ChartMouseMove.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/chartMouseMove/chartMouseMove.cs %}
{% endhighlight %}
{% endtabs %}
  

### chartMouseUp
Triggered when a mouse up action occurs over the chart area. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_ChartMouseUp).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/chartMouseUp/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="ChartMouseUp.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/chartMouseUp/chartMouseUp.cs %}
{% endhighlight %}
{% endtabs %}
  

### chartMouseLeave
Triggered when the mouse leaves the chart area. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_ChartMouseLeave).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/chartMouseLeave/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="ChartMouseLeave.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/chartMouseLeave/chartMouseLeave.cs %}
{% endhighlight %}
{% endtabs %}
  

### chartMouseClick
Triggered when a mouse click occurs within the chart area (axes, series, legend, tooltip, etc.). To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_ChartMouseClick).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/chartMouseClick/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="ChartMouseClick.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/chartMouseClick/chartMouseClick.cs %}
{% endhighlight %}
{% endtabs %}
  

### chartDoubleClick
Triggered when a double-click occurs within the chart area. Use this event to reset zoom, toggle modes, or open detailed panels based on the double-click location. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_ChartDoubleClick).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/chartDoubleClick/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="ChartDoubleClick.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/chartDoubleClick/chartDoubleClick.cs %}
{% endhighlight %}
{% endtabs %}


## Life cycle and Layout

### load
Triggered before the chart starts initial rendering. Use this event to set themes, localization, palettes, or modify chart/series properties programmatically prior to rendering. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_Load).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/load/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Load.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/load/load.cs %}
{% endhighlight %}
{% endtabs %}


### loaded
Triggered after the chart is fully loaded and initial rendering is complete. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_Loaded).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/loaded/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Loaded.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/loaded/loaded.cs %}
{% endhighlight %}
{% endtabs %}
  

### beforeResize
Triggered before a resize is performed; you can cancel the subsequent resize by setting `args.cancel = true`. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_BeforeResize).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/beforeResize/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="BeforeResiz.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/beforeResize/beforeResize.cs %}
{% endhighlight %}
{% endtabs %}
  

### resized
Triggered after the chart has been resized. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_Resized).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/resized/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Resized.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/resized/resized.cs %}
{% endhighlight %}
{% endtabs %}
  

### beforePrint
Triggered before the chart is printed, providing access to the HTML content being printed via `args.htmlContent`. Use this to add watermarks, headers/footers, or to modify the cloned chart element before printing. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_BeforePrint).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/beforePrint/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="BeforePrint.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/beforePrint/beforePrint.cs %}
{% endhighlight %}
{% endtabs %}
  

### beforeExport
Triggered before a chart export operation begins (such as exporting to PNG, JPEG, SVG, or PDF), allowing you to customize `fileName`, export type, page settings, theme, or cancel the export. Requires the chart export functionality to be enabled. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_BeforeExport).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/beforeExport/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="BeforeExport.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/beforeExport/beforeExport.cs %}
{% endhighlight %}
{% endtabs %}


### afterExport
Triggered after a chart export operation completes. Use this event to perform post-export actions such as notifications, logging, or initiating downloads in custom flows. Requires the chart export functionality to be enabled. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_AfterExport).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/afterExport/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="AfterExport.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/afterExport/afterExport.cs %}
{% endhighlight %}
{% endtabs %}

## WebGL Boost

### boostStateChanged
Triggered when a series enters or leaves WebGL Boost mode, or when its boost reason changes. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_BoostStateChanged).

| Property | Type | Description |
|---|---|---|
| `name` | `string` | Defines the name of the event. |
| `series` | `Series` | The series that changed state. |
| `isBoosted` | `boolean` | Whether the series is drawn with WebGL. |
| `reason` | `BoostReason` | Reason of the state (`'Threshold'`, `'SeriesThreshold'`, `'BelowThreshold'`, `'UnsupportedFeature'`, `'NoWebGL'`, `'ContextLost'`, `'Disabled'`, or `'GPUMemory'`). |

### boostFallback
Triggered when WebGL rendering is not possible and the chart falls back to SVG rendering. To know more about the arguments of this event, refer [`here`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Charts.Chart.html#Syncfusion_EJ2_Charts_Chart_BoostFallback).

| Property | Type | Description |
|---|---|---|
| `name` | `string` | Defines the name of the event. |
| `reason` | `'NoWebGL' \| 'ContextLost'` | Reason of the fallback. |
| `message` | `string` | Description of the fallback. |

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/boostEvents/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="BoostEvents.cs" %}
{% include code-snippet/chart-sdk/asp-net-core/charts/chart-events/boostEvents/boostEvents.cs %}
{% endhighlight %}
{% endtabs %}

## Troubleshooting

- **Event does not fire** — Make sure the event attribute/Fluent method name in the view matches exactly the JavaScript handler function defined in the `<script>` block of the same page.
- **`args.cancel` has no effect** — Only events that explicitly mention cancellation in the API reference support `args.cancel`. For example, `beforeResize` supports cancellation, but `loaded` does not.
- **`tooltipRender` does not fire** — Tooltip events only fire when `tooltip.enable = true`. `sharedTooltipRender` additionally requires `tooltip.shared = true`.
- **`onZooming` / `zoomComplete` do not fire** — Configure `zoomSettings` and ensure `enableSelectionZooming`, `enableMouseWheelZooming`, or `enablePinchZooming` is set to `true`.
- **`selectionComplete` / `dragComplete` do not fire** — Set `selectionMode` to a value other than `None` (for example, `Point`, `Series`, `Cluster`, `DragXY`).
- **`dragStart` / `drag` / `dragEnd` do not fire** — The series must have `DragSettings.Enable = true`.
- **`scrollChanged` / `scrollStart` / `scrollEnd` do not fire** — Enable the scrollbar on the axis (`ScrollbarSettings.Enable = true`).