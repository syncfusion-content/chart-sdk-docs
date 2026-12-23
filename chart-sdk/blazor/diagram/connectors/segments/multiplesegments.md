---
layout: post
title: Multiple Segments in Blazor Diagram Component | Syncfusion®
description: Combine multiple connector segments into a single connector in the Blazor Diagram Component to build complex paths between source and target.
platform: diagram-sdk
control: Blazor Diagram Component
documentation: ug
---

# Multiple Segments in Blazor Diagram Component

A segment represents a single line or curve between two points within a connector. By combining multiple segments, connectors can follow complex paths, change direction, or route around obstacles between the source and target points.

## How to Create Connectors with Multiple Segments

Connectors can include a sequence of segment objects. To create a connector with multiple segments, define the segments with [ConnectorSegment](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Diagram.ConnectorSegment.html) class and add the segments to the [Segments](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Diagram.Connector.html#Syncfusion_Blazor_Diagram_Connector_Segments) collection. The following code example illustrates how to create a connector with multiple segments.

```cshtml
@using Syncfusion.Blazor.Diagram

<SfDiagramComponent Width="1000px" Height="500px" Connectors="@_connectors">
    <SnapSettings Constraints="SnapConstraints.None"></SnapSettings>
</SfDiagramComponent>

@code
{
    //Defines diagram's connector collection.
    private DiagramObjectCollection<Connector> _connectors = new DiagramObjectCollection<Connector>();

    protected override void OnInitialized()
    {
        Connector connector1 = new Connector()
        {
            ID = "Connector1",
            Type = ConnectorSegmentType.Orthogonal,
            SourcePoint = new DiagramPoint()
            {
                X = 100,
                Y = 100
            },
            TargetPoint = new DiagramPoint() { X = 300, Y = 200 },
            Segments = new DiagramObjectCollection<ConnectorSegment>()
            {
                new OrthogonalSegment
                {
                    Length = 100,
                    Direction = Direction.Right
                },
                new OrthogonalSegment
                {
                    Length = 100,
                    Direction = Direction.Bottom
                }
            },
        };
        //Add the connector into connectors' collection.
        _connectors.Add(connector1);
    }
}
```
A complete working sample can be downloaded from [GitHub](https://github.com/SyncfusionExamples/Blazor-UG-Examples/blob/master/Diagram/Server/Pages/Connectors/Segments/MultipleSegments.razor)

{% previewsample "https://blazorplayground.syncfusion.com/embed/BNhRZRroJwivHxsq?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[Blazor Diagram with Multiple Segment](../../images/blazor-diagram-multiple-segment.webp)" %}

* Similarly, you can create multiple segments for all connector type.


## See also

* [How to customize the connector properties](https://help.syncfusion.com/diagram-sdk/blazor/connectors/customization)

* [How to interact with the connector](https://help.syncfusion.com/diagram-sdk/blazor/connectors/interactions)

* [How to get the connector events](https://help.syncfusion.com/diagram-sdk/blazor/connectors/events)
