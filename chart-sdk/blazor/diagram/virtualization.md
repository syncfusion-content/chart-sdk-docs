---
layout: post
title: Virtualization in Blazor Diagram Component | Syncfusion®
description: Enhance diagram performance with virtualization by rendering only visible nodes and connectors within the current viewport.
platform: diagram-sdk
control: Blazor Diagram Component
documentation: ug
---

# Virtualization in Blazor Diagram

Virtualization improves rendering performance in large diagrams by rendering only the nodes and connectors visible within the current viewport, along with a small buffer region. Elements outside this region remain in the diagram model, allowing all diagram operations, such as API interactions, layouts, and serialization to continue working on the complete diagram.

Virtualization is disabled by default. Enable it for diagrams containing a large number of elements when rendering performance, initial load time, memory consumption, or viewport navigation responsiveness become concerns.

## Enable virtualization

To enable virtualization, add `DiagramConstraints.Virtualization` to the [Constraints](https://blazor.syncfusion.com/documentation/diagram/constraints) property. Since virtualization is not included in `DiagramConstraints.Default`, combine it with Default to preserve the default diagram behavior.

Virtualization can also be enabled or disabled dynamically at runtime by adding or removing the `DiagramConstraints.Virtualization` flag from the existing constraints.

The following example creates 5,000 nodes and provides buttons to enable or disable virtualization at runtime. Although all nodes are part of the diagram model, only the nodes near the viewport are rendered when virtualization is enabled.

```cshtml
@using Syncfusion.Blazor.Diagram
@using Syncfusion.Blazor.Buttons
@using System.Collections.ObjectModel

<SfButton @onclick="EnableVirtualization">Enable Virtualization</SfButton>
<SfButton @onclick="DisableVirtualization">Disable Virtualization</SfButton>

<SfDiagramComponent @ref="Diagram"
                    Width="100%"
                    Height="600px"
                    Nodes="@Nodes"
                    Constraints="@Constraints">
</SfDiagramComponent>

@code {
    /// <summary>
    /// Represents the diagram instance.
    /// </summary>
    private SfDiagramComponent Diagram;

    /// <summary>
    /// Defines the diagram constraints. Virtualization is enabled by default.
    /// </summary>
    private DiagramConstraints Constraints =
        DiagramConstraints.Default | DiagramConstraints.Virtualization;

    /// <summary>
    /// Collection of nodes displayed in the diagram.
    /// </summary>
    public ObservableCollection<Node> Nodes { get; set; } = new();

    /// <summary>
    /// Initializes the diagram with 5,000 nodes.
    /// </summary>
    protected override void OnInitialized()
    {
        for (int i = 0; i < 5000; i++)
        {
            Nodes.Add(new Node()
            {
                ID = $"node{i}",
                OffsetX = (i % 100) * 150,
                OffsetY = (i / 100) * 100,
                Width = 80,
                Height = 40
            });
        }
    }

    /// <summary>
    /// Enables virtualization by adding the Virtualization constraint.
    /// </summary>
    private void EnableVirtualization()
    {
        Constraints |= DiagramConstraints.Virtualization;
    }

    /// <summary>
    /// Disables virtualization by removing the Virtualization constraint.
    /// </summary>
    private void DisableVirtualization()
    {
        Constraints &= ~DiagramConstraints.Virtualization;
    }
}
```

![Virtualization diagram interactions](images/Virtualization/Virtualization.webp)

## Virtualization in the Overview

When you use the [Overview](https://blazor.syncfusion.com/documentation/diagram/overview) component with virtualization, it shows both kinds of content:

* Rendered elements appear as they do in the diagram.
* Elements that are not rendered appear as simple outlines drawn from their stored position, size, and path. This keeps the whole diagram visible without creating wrappers.

Outlines approximate the element's position and size. They do not show its fill, text, or other styling. Without virtualization, the Overview works as usual.

![Virtualization with overview panel](images/Virtualization/Virtualization_With_Overview.webp)

## Best practices

* Enable virtualization for diagrams containing hundreds or thousands of elements.
* Combine virtualization with data binding and automatic layouts to improve loading performance.
* Use appropriate node dimensions when working with templates to ensure accurate rendering.

## Limitations

* Virtualization affects rendering only and does not remove elements from the diagram model.
* Rendered elements that move out of the viewport are retained internally for performance.
* Template content that exceeds its declared size may be measured after rendering, causing a slight delay before the element appears.
