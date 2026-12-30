---
layout: post
title: Understanding JavaScript Charts control | Syncfusion
description: Learn here all about Understanding the Syncfusion JavaScript Chart control of Syncfusion Essential JS 2 and more.
platform: chart-sdk
control: Chart
documentation: ug
domainurl: https://help.syncfusion.com/chart-sdk
appliesto: UI Component Suite, Chart SDK
---

# Understanding JavaScript Charts

The JavaScript Chart control presents data through configurable structural and interactive elements. Structural elements such as the title, series, axes, chart area, and legend organize the visualization, while interactive elements such as tooltips, crosshairs, zooming, and selection help users inspect the data.

The following image identifies the primary elements of a Chart:

<img src="../images/chart_elements.png" alt="JavaScript Chart showing the title, legend, axes, plotted series, data labels, and tooltip">

## Structural elements

### Title and subtitle

The Chart title identifies the subject or purpose of the visualization. A subtitle can provide supporting information such as a time range, data source, or explanatory note. Both elements support alignment, styling, positioning, and text formatting.

For configuration details, see [Title and subtitle](./title-subtitle).

### Series

A series represents a group of related data points. The series `dataSource` provides the data, while properties such as `xName` and `yName` map fields from each data object to the Chart axes. A Chart can contain one or more series and can combine supported series types such as Line, Column, and Area.

For configuration details, see [Chart series](./series/series-types/chart-series) and [Data binding](./data-binding/working-with-data).

### Axes

Axes define the scales and positions used to plot data. Cartesian Charts typically use an X-axis for independent values and a Y-axis for dependent values. Additional axes can be added when series require different scales or units.

The Chart supports numeric, category, DateTime, and logarithmic axes. Polar and radar Charts instead use angular and radial coordinate behavior.

For configuration details, see:

- [Numeric axis](./axis/axis-types/numeric-axis)
- [Category axis](./axis/axis-types/category-axis)
- [DateTime axis](./axis/axis-types/date-time-axis)
- [Logarithmic axis](./axis/axis-types/logarithmic-axis)
- [Multiple axes](./axis/axis-customization#multiple-axis)
- [Polar and radar Charts](./polar-radar)

### Chart area

The chart area contains the plotted series and axes. Its background, border, and margins can be customized to match the application layout.

For configuration details, see [Chart appearance](./appearance).

### Legend

The legend identifies each series by its name, color, and shape. By default, selecting a legend item toggles the visibility of its corresponding series. This behavior can be disabled or customized through the legend settings.

For configuration details, see [Legend](./chart-elements/legend).

### Data labels and markers

Markers identify individual points in supported series, while data labels display point values or related text near the plotted points. Both elements can be styled and positioned independently.

For configuration details, see [Data labels](./chart-elements/data-labels) and [Markers](./chart-elements/data-markers).

## Interactive elements

### Tooltip

A tooltip displays contextual information when a user hovers over or interacts with a data point on a touch device. Tooltips are disabled by default and can be enabled and customized through the Chart tooltip settings.

For configuration details, see [Tooltip](./chart-interactive/tool-tip).

### Crosshair and trackball

Crosshair and trackball features help locate and compare values near the pointer position. These features can display axis-level or point-level information without permanently adding labels to the Chart.

For configuration details, see [Crosshair and trackball](./chart-interactive/cross-hair-and-track-ball).

### Zooming and panning

Zooming allows users to inspect a selected data range, while panning moves through a zoomed Chart. The interaction can be configured along the horizontal axis, vertical axis, or both axes.

For configuration details, see [Zooming](./chart-interactive/zooming).

### Selection and highlighting

Selection identifies points, series, clusters, or regions for focused analysis. Highlighting visually emphasizes points or series during pointer interaction.

For configuration details, see [Selection](./chart-interactive/selection).

## See also

- [Getting started](./es5-getting-started)
- [Chart series](./series/series-types/chart-series)
- [Axis customization](./axis/axis-customization)
- [Title and subtitle](./title-subtitle)
- [Tooltip](./chart-interactive/tool-tip)
- [Legend](./chart-elements/legend)