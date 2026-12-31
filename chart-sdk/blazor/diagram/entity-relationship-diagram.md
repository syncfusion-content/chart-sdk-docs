---
layout: post
title: Entity Relationship Diagram in Blazor Diagram Component | Syncfusion®
description: Learn how to create and customize Entity Relationship Diagrams in Blazor Diagram using entities, fields, primary keys, constraints, and relationships.
platform: diagram-sdk
control: Blazor Diagram Component
documentation: ug
---

# Entity Relationship Diagram in Blazor Diagram Component

An Entity Relationship (ER) diagram visually represents database entities, their fields, and the relationships between them. The Blazor Diagram component provides built-in support for designing and editing ER diagrams using entities, fields, and Crow's Foot relationship notation. The [SfDiagramComponent](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Diagram.SfDiagramComponent.html) in the Syncfusion<sup style="font-size:70%">&reg;</sup> Blazor suite draws ER diagrams.

The component supports drawing, editing, selecting, and reordering entities, fields, and relationships.

![Entity Relationship Diagram in Blazor Diagram](./images/ERDiagram.webp)

## ER diagram elements

An ER diagram is built using the following main elements:

* **Entities** - Represent database tables, such as Customer, Order, or Product.
* **Fields** - Represent columns or attributes inside an entity, such as CustomerID, Name, or Email.
* **Relationships** - Represent how one entity is associated with another entity.

## Create an entity

An entity is built from two parts: the header, the fields, and the node that holds them.

- The `ERHeader` holds the entity name. Set the name with `Header.Annotation.Content`. Use `Header.Height` (default **30**) to change the header height, and `Header.Style` to change its fill and stroke.
- Each `ERField` is one row. Fields are kept in the `Fields` collection of the `ERShape`, in display order.
- The [Node](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Diagram.Node.html) defines the entity position and identifier. Relationships reference entities through their node IDs.

### Field properties

| Property | Description |
|---|---|
| `ID` | The field identifier. It must be unique within the entity. If it is empty, the component generates one when the field is added or loaded. |
| `Name` | The field name. It is shown as plain text. |
| `DataType` | The data type, such as `INT`. It is shown as plain text and is not checked. |
| `IsPrimaryKey` | When **true**, the key cell shows `PK`. |
| `IsForeignKey` | When **true**, the key cell shows `FK`. |
| `Constraints` | An `ERFieldConstraints` value. `NotNull` shows `NN`, and `Unique` shows `UQ`. The default is `None`. |
| `Height` | The height of the row in pixels. The default is **25**. A value that is zero, negative, or not a finite number is drawn as `25`. |
| `Style` | A `ShapeStyle` for the row. |
| `TextStyle` | A `TextStyle` for the text of the row, such as its color, font size, or bold setting. |

### Entity layout

- The entity height is calculated from the header height and the height of all field rows. The header is **30 px** by default. Any value set on `Node.Height` is ignored.
- The entity width is automatically calculated from its content. During rendering, the calculated width takes precedence over values assigned through `Node.Width`.

### Entity creation example

The following example creates a `Customer` entity with three fields. The `CustomerID` field is a primary key, and it has the `NN` constraint.

```cshtml
@using Syncfusion.Blazor.Diagram

<SfDiagramComponent @ref="diagram" Height="600px" Width="100%" Nodes="@nodes">
</SfDiagramComponent>

@code {
    private SfDiagramComponent? diagram;
    private DiagramObjectCollection<Node> nodes = new DiagramObjectCollection<Node>();

    protected override void OnInitialized()
    {
        nodes.Add(new Node()
        {
            ID = "Customer",
            OffsetX = 250,
            OffsetY = 200,
            Shape = new ERShape()
            {
                Header = new ERHeader()
                {
                    Annotation = new ShapeAnnotation() { Content = "Customer" }
                },
                Fields = new DiagramObjectCollection<ERField>()
                {
                    new ERField()
                    {
                        ID = "customerId",
                        Name = "CustomerID",
                        DataType = "INT",
                        IsPrimaryKey = true,
                        Constraints = ERFieldConstraints.NotNull
                    },
                    new ERField()
                    {
                        ID = "email",
                        Name = "Email",
                        DataType = "VARCHAR(255)",
                        Constraints = ERFieldConstraints.NotNull | ERFieldConstraints.Unique
                    },
                    new ERField()
                    {
                        ID = "name",
                        Name = "Name",
                        DataType = "VARCHAR(100)"
                    }
                }
            }
        });
    }
}
```

>**Note:** ER diagrams are visual modeling elements only. The component does not generate database schemas, execute SQL, or connect to databases.

## Create relationships

A relationship connects two entities and defines how their records are associated. The multiplicity at each end indicates how many records of one entity can be related to records of the other entity.

A relationship is a [Connector](https://help.syncfusion.com/diagram-sdk/blazor/connectors/connectors) with an `ERConnectorShape`. Set `SourceID` and `TargetID` to the IDs of the two entities. Set the `RelationshipType` and the `Multiplicity` at each end on the shape.

| Property | Description |
|---|---|
| `RelationshipType` | The kind of relationship, as an `ERRelationshipType`. **ERRelationshipType.NonIdentifying** (the default) draws a dashed line. **ERRelationshipType.Identifying** draws a solid line. |
| `Multiplicity` | An `ERMultiplicity` that sets the symbol at each end. Its `Source` property sets the symbol at the source end, and its `Target` property sets the symbol at the target end. |

Each end is an `ERMultiplicityType`. The symbols use Crow's Foot notation. The two ends are independent, so any value can be used with any other value. The default type is **ERMultiplicityType.One**.

| Type | Meaning |
|---|---|
| `One` | Single instance |
| `OneAndOnlyOne` | Exactly one |
| `Many` | Multiple instances |
| `ZeroOrOne` | Optional single |
| `OneOrMany` | Required multiple |
| `ZeroOrMany` | Optional multiple |

The following example creates a non-identifying relationship between Customer and Order, where a customer can have zero or more orders, and each order belongs to exactly one customer.

```cshtml
@using Syncfusion.Blazor.Diagram

<SfDiagramComponent Height="600px" Width="100%" Nodes="@nodes" Connectors="@connectors">
</SfDiagramComponent>

@code {
    private DiagramObjectCollection<Node> nodes = new DiagramObjectCollection<Node>();
    private DiagramObjectCollection<Connector> connectors = new DiagramObjectCollection<Connector>();

    protected override void OnInitialized()
    {
        nodes.Add(new Node()
        {
            ID = "Customer",
            OffsetX = 200,
            OffsetY = 200,
            Width = 240,
            Shape = new ERShape()
            {
                Header = new ERHeader() { Annotation = new ShapeAnnotation() { Content = "Customer" } },
                Fields = new DiagramObjectCollection<ERField>()
                {
                    new ERField() { ID = "customerId", Name = "CustomerID", DataType = "INT", IsPrimaryKey = true }
                }
            }
        });

        nodes.Add(new Node()
        {
            ID = "Order",
            OffsetX = 600,
            OffsetY = 350,
            Width = 240,
            Shape = new ERShape()
            {
                Header = new ERHeader() { Annotation = new ShapeAnnotation() { Content = "Order" } },
                Fields = new DiagramObjectCollection<ERField>()
                {
                    new ERField() { ID = "orderId", Name = "OrderID", DataType = "INT", IsPrimaryKey = true },
                    new ERField() { ID = "customerRef", Name = "CustomerID", DataType = "INT", IsForeignKey = true }
                }
            }
        });

        connectors.Add(new Connector()
        {
            ID = "customerOrder",
            SourceID = "Customer",
            TargetID = "Order",
            Type = ConnectorSegmentType.Orthogonal,
            Shape = new ERConnectorShape()
            {
                RelationshipType = ERRelationshipType.NonIdentifying,
                Multiplicity = new ERMultiplicity()
                {
                    Source = ERMultiplicityType.One,
                    Target = ERMultiplicityType.ZeroOrMany
                }
            }
        });
    }
}
```

The relationship type and multiplicity can be updated at runtime by modifying the corresponding properties of the `ERConnectorShape`.

```csharp
ERConnectorShape relation = (ERConnectorShape)connectors[0].Shape;
relation.RelationshipType = ERRelationshipType.Identifying;
relation.Multiplicity.Target = ERMultiplicityType.OneOrMany;
```

## Interactions

ER diagrams support mouse and keyboard interactions for modifying entities, fields, and relationships.

### Mouse interactions

ER diagrams support the following mouse interactions:

- Click the entity header to select the entire entity, a field row to select that specific field.
- Drag an entity to reposition it in the diagram.
- Resize an entity from their left and right edges.
- Reorder fields by dragging a field row to a new position.

> **Note:** Resizing from the top, bottom edges and rotating an entity are not supported.

![Interaction](./images/Interaction.webp)

### Keyboard interactions

ER diagrams support the standard keyboard commands available in the Diagram component. For more information, refer to the [Keyboard Interaction](https://help.syncfusion.com/diagram-sdk/blazor/commands#how-to-nudge-elements-with-arrow-keys).

An entity header or field value can also be edited by double-clicking it or pressing the F2 key.

![Editing](./images/Editing.webp)

## Customize entity appearance

ER entities support the same `Style` and `TextStyle` customization options used throughout the Diagram component. Styles can be applied at the entity, header, and field levels to control colors, borders, fonts, and text formatting.

The following example shows how to customize entity appearance:

```cshtml
@using Syncfusion.Blazor.Diagram

<SfDiagramComponent Height="500px" Width="100%" Nodes="@nodes">
</SfDiagramComponent>

@code {
    private DiagramObjectCollection<Node> nodes = new();

    protected override void OnInitialized()
    {
        nodes.Add(new Node()
        {
            ID = "Customer",
            OffsetX = 250,
            OffsetY = 200,
            Width = 240,
            Style = new ShapeStyle()
            {
                Fill = "#FFFFFF",
                StrokeColor = "#1F2937",
                StrokeWidth = 2
            },
            Shape = new ERShape()
            {
                Header = new ERHeader()
                {
                    Annotation = new ShapeAnnotation()
                    {
                        Content = "Customer",
                        Style = new TextStyle()
                        {
                            Color = "#FFFFFF",
                            FontSize = 14,
                            FontFamily = "Arial",
                            Bold = true
                        }
                    },
                    Style = new ShapeStyle()
                    {
                        Fill = "#1D4ED8",
                        StrokeColor = "#1F2937"
                    }
                },
                Fields = new DiagramObjectCollection<ERField>()
                {
                    new ERField()
                    {
                        ID = "customerId",
                        Name = "CustomerID",
                        DataType = "INT",
                        IsPrimaryKey = true,
                        Constraints = ERFieldConstraints.NotNull,
                        Style = new ShapeStyle()
                        {
                            Fill = "#EFF6FF"
                        },
                        TextStyle = new TextStyle()
                        {
                            Color = "#1E3A8A",
                            FontSize = 12
                        }
                    },
                    new ERField()
                    {
                        ID = "name",
                        Name = "Name",
                        DataType = "VARCHAR(100)",
                        Style = new ShapeStyle()
                        {
                            Fill = "#FFFFFF"
                        }
                    }
                }
            }
        });
    }
}
```

## Events

The [CollectionChanging](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Diagram.SfDiagramComponent.html#Syncfusion_Blazor_Diagram_SfDiagramComponent_CollectionChanging) and [CollectionChanged](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Diagram.SfDiagramComponent.html#Syncfusion_Blazor_Diagram_SfDiagramComponent_CollectionChanged) event occurs before and after an item is added to or removed from a `ERShape` node collection. Use this event to validate or customize the item before the change is applied. Set `args.Cancel` to **true** to cancel the change.

The [HistoryChangedEventArgs](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Diagram.HistoryChangedEventArgs.html) provides notifications about changes occurring during the undo/redo process. Each field add, remove, or move records one undo entry. The entry's type is **HistoryEntryType.ERFieldCollectionChanged**. 

Change the fields with the methods at runtime.

- `Add` and `Insert` add a field.
- `Remove` and `RemoveAt` delete a field.
- `Move` changes the position of a field.

The following example shows how to add, remove, and move fields programatically.

```cshtml
@using Syncfusion.Blazor.Diagram

<button class="e-btn" @onclick="AddField">Add field</button>
<button class="e-btn" @onclick="RemoveLastField">Remove last field</button>
<button class="e-btn" @onclick="MoveLastFieldToTop">Move last field to top</button>
<p>Last event: @log</p>

<SfDiagramComponent @ref="diagram" Height="560px" Width="100%" Nodes="@nodes"
                    CollectionChanging="OnChanging" CollectionChanged="OnChanged"
                    HistoryChanged="OnHistoryChanged">
</SfDiagramComponent>

@code {
    private SfDiagramComponent? diagram;
    private DiagramObjectCollection<Node> nodes = new DiagramObjectCollection<Node>();
    private string log = "none";
    private int counter = 1;

    protected override void OnInitialized()
    {
        nodes.Add(new Node()
        {
            ID = "Customer",
            OffsetX = 250,
            OffsetY = 200,
            Width = 240,
            Shape = new ERShape()
            {
                Header = new ERHeader() { Annotation = new ShapeAnnotation() { Content = "Customer" } },
                Fields = new DiagramObjectCollection<ERField>()
                {
                    new ERField() { ID = "customerId", Name = "CustomerID", DataType = "INT", IsPrimaryKey = true },
                    new ERField() { ID = "name", Name = "Name", DataType = "VARCHAR(100)" }
                }
            }
        });
    }

    private ERShape? CustomerShape => nodes.FirstOrDefault(n => n.ID == "Customer")?.Shape as ERShape;

    private void AddField()
    {
        CustomerShape?.Fields.Add(new ERField() { Name = "Field" + counter++, DataType = "TEXT" });
    }

    private void RemoveLastField()
    {
        if (CustomerShape is { Fields.Count: > 0 } shape) shape.Fields.RemoveAt(shape.Fields.Count - 1);
    }

    private void MoveLastFieldToTop()
    {
        if (CustomerShape is { Fields.Count: > 1 } shape) shape.Fields.Move(shape.Fields.Count - 1, 0);
    }

    private void OnChanging(CollectionChangingEventArgs args)
    {
        if (args.Element is Node { Shape: ERShape shape } && shape.Fields.Count > 0)
        {
            // The latest field is the last item of Fields. For an Add, it is the new field.
            ERField latest = shape.Fields[shape.Fields.Count - 1];
            latest.TextStyle = new TextStyle() { Color = "red", Bold = true };
        }
    }

    private void OnChanged(CollectionChangedEventArgs args)
    {
        if (args.Element is Node { Shape: ERShape shape })
        {
            log = $"CollectionChanged: {args.Action} ({shape.Fields.Count} fields)";
        }
    }
    private void OnHistoryChanged(HistoryChangedEventArgs args)
    {
        if (args.EntryType == HistoryEntryType.ERFieldCollectionChanged)
        {
            log = $"Field {args.ActionTrigger} on the entity";
        }
    }
}
```

## Add entities from a symbol palette

A symbol palette can hold entity and relationship symbols. Drag a symbol onto the diagram to create a copy. The copy gets a new ID and its own fields. Changing the copy does not change the symbol in the palette. See the [symbol palette](./symbol-palette/symbol-palette.md) documentation for how to set up a palette.

The following example shows how to create entity and relationship symbols in palette

```cshtml
@using Syncfusion.Blazor.Diagram
@using Syncfusion.Blazor.Diagram.SymbolPalette

<div>
    <div style="width:260px;float: left;">
        <SfSymbolPaletteComponent @ref="palette"
                                  Width="250px"
                                  Height="600px"
                                  Palettes="@palettes"
                                  SymbolHeight="@symbolHeight"
                                  SymbolWidth="@symbolWidth"
                                  AllowDrag="true"
                                  SymbolDragPreviewSize="@SymbolPreview">
        </SfSymbolPaletteComponent>
    </div>
    <div style="width:400px;float:left">
        <SfDiagramComponent @ref="@diagram"
                            Height="600px"
                            Width="700px">
            <SnapSettings Constraints="SnapConstraints.None" />
        </SfDiagramComponent>
    </div>
</div>
@code {
    private SfDiagramComponent? diagram;
    private SfSymbolPaletteComponent? palette;
    private DiagramObjectCollection<Palette> palettes = new();
    private double symbolHeight = 90;
    private double symbolWidth = 90;
    public DiagramSize? SymbolPreview = new DiagramSize
    {
        Width = 80,
        Height = 80
    };
 
    protected override void OnInitialized()
    {
        // Palette Nodes
        PaletteElements();
    }
    private void PaletteElements()
    {
        DiagramObjectCollection<NodeBase> entitySymbols = new();
        DiagramObjectCollection<NodeBase> relationSymbols = new();
        // Palette Elements
        entitySymbols.Add(new Node()
        {
            ID = "EntityNoFields",
            Width = 240,
            Shape = new ERShape()
            {
                Header = new ERHeader()
                {
                    Annotation = new ShapeAnnotation()
                    {
                        Content = "Entity Name",
                    }
                },
            },
            Style = new ShapeStyle()
            {
                Fill= "#f5f3ff",
                StrokeColor= "#7c3aed",
                StrokeWidth= 1.5
            }
        });

        entitySymbols.Add(new Node()
        {
            ID = "EntityKeyName",
            Width = 240,
            Shape = new ERShape()
            {
                Header = new ERHeader()
                {
                    Annotation = new ShapeAnnotation()
                    {
                        Content = "Entity Name"
                    }
                },
                Fields = new DiagramObjectCollection<ERField>()
                {
                    new ERField()
                    {
                        ID = "ID",
                        Name = "Attribute",
                        IsPrimaryKey = true,
                    },
                    new ERField()
                    {
                        ID = "ID1",
                        Name = "Attribute",
                        IsPrimaryKey = true
                    },
                    new ERField()
                    {
                        ID = "ID2",
                        Name = "Attribute",
                        IsPrimaryKey = true,
                    }
                }
            },
            Style = new ShapeStyle()
            {
                Fill = "#f5f3ff",
                StrokeColor = "#7c3aed",
                StrokeWidth = 1.5
            }
        });
        entitySymbols.Add(new Node()
        {
            ID = "EntityKeyNameType",
            Width = 240,
            Shape = new ERShape()
            {
                Header = new ERHeader()
                {
                    Annotation = new ShapeAnnotation()
                    {
                        Content = "Entity Name"
                    }
                },
                Fields = new DiagramObjectCollection<ERField>()
                {
                    new ERField()
                    {
                    ID = "ID",
                    Name = "Attribute",
                    DataType = "INT",
                    IsPrimaryKey = true
                    }
                }
            },
            Style = new ShapeStyle()
            {
                Fill = "#f5f3ff",
                StrokeColor = "#7c3aed",
                StrokeWidth = 1.5
            }
        });
        entitySymbols.Add(new Node()
        {
            ID = "EntityKeyNameTypeConstraints",
            Width = 240,
            Shape = new ERShape()
            {
                Fields = new DiagramObjectCollection<ERField>()
                {
                    new ERField()
                    {
                    ID = "ID",
                    Name = "Attribute",
                    DataType = "INT",
                    IsPrimaryKey = true,
                    Constraints = ERFieldConstraints.NotNull
                    }
                }
            },
            Style = new ShapeStyle()
            {
                Fill = "#f5f3ff",
                StrokeColor = "#7c3aed",
                StrokeWidth = 1.5
            }
        });
        relationSymbols.Add(new Connector()
        {
            ID = "NonIdentify_One",
            SourcePoint = new DiagramPoint { X = 0, Y = 0 },
            TargetPoint = new DiagramPoint { X = 60, Y = 60 },
            Shape = new ERConnectorShape()
            {
                RelationshipType = ERRelationshipType.NonIdentifying,
                Multiplicity = new ERMultiplicity { Source = ERMultiplicityType.One, Target = ERMultiplicityType.One }
           
            }
        });
        relationSymbols.Add(new Connector()
        {
            ID = "NonIdentify_Many",
            SourcePoint = new DiagramPoint { X = 0, Y = 0 },
            TargetPoint = new DiagramPoint { X = 60, Y = 60 },
            Shape = new ERConnectorShape()
            {
                RelationshipType = ERRelationshipType.NonIdentifying,
                Multiplicity = new ERMultiplicity { Source = ERMultiplicityType.Many, Target = ERMultiplicityType.Many }
           
            }
        });
        relationSymbols.Add(new Connector()
        {
            ID = "NonIdentify_ZeroMany",
            SourcePoint = new DiagramPoint { X = 0, Y = 0 },
            TargetPoint = new DiagramPoint { X = 60, Y = 60 },
            Shape = new ERConnectorShape()
            {
                RelationshipType = ERRelationshipType.NonIdentifying,
                Multiplicity = new ERMultiplicity { Source = ERMultiplicityType.OneAndOnlyOne, Target = ERMultiplicityType.OneAndOnlyOne }
           
            }
        });
        relationSymbols.Add(new Connector()
        {
            ID = "Identify_One",
            SourcePoint = new DiagramPoint { X = 0, Y = 0 },
            TargetPoint = new DiagramPoint { X = 60, Y = 60 },
            Shape = new ERConnectorShape()
            {
                RelationshipType = ERRelationshipType.Identifying,
                Multiplicity = new ERMultiplicity { Source = ERMultiplicityType.ZeroOrOne, Target = ERMultiplicityType.ZeroOrOne }
           
            }
        });
        relationSymbols.Add(new Connector()
        {
            ID = "Identify_Many",
            SourcePoint = new DiagramPoint { X = 0, Y = 0 },
            TargetPoint = new DiagramPoint { X = 60, Y = 60 },
            Shape = new ERConnectorShape()
            {
                RelationshipType = ERRelationshipType.Identifying,
                Multiplicity = new ERMultiplicity { Source = ERMultiplicityType.OneOrMany, Target = ERMultiplicityType.OneOrMany }
           
            }
        });
        relationSymbols.Add(new Connector()
        {
            ID = "Identify_ZeroMany",
            SourcePoint = new DiagramPoint { X = 0, Y = 0 },
            TargetPoint = new DiagramPoint { X = 60, Y = 60 },
            Shape = new ERConnectorShape()
            {
                RelationshipType = ERRelationshipType.Identifying,
                Multiplicity = new ERMultiplicity { Source = ERMultiplicityType.ZeroOrMany, Target = ERMultiplicityType.ZeroOrMany }
           
            }
        });
        palettes.Add(new Palette()
        {
            ID = "Entities",
            Title = "ER Entities",
            IsExpanded = true,
            Symbols = entitySymbols
        });
        palettes.Add(new Palette()
        {
            ID = "Relationships",
            Title = "ER Relationships",
            IsExpanded = true,
            Symbols = relationSymbols
        });
    }

    protected override void OnAfterRender(bool firstRender)
    {
        if (firstRender && palette != null && diagram != null)
        {
            palette.Targets =
            new DiagramObjectCollection<SfDiagramComponent>
            {
                diagram
            };
        }
    }    
}
```
![Symbol Palette](./images/ERPalette.webp)