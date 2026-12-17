---
layout: post
title: PDF417 Generator in Blazor Barcode Component | Syncfusion®
description: Learn how to generate and customize Standard, Compact, Micro, and Macro PDF417 barcodes in the Syncfusion Blazor Barcode component.
platform: chart-sdk
control: Barcode
documentation: ug
---

# PDF417 Generator in Blazor Barcode Component

## PDF417

PDF417 is a stacked two-dimensional barcode that stores data across multiple rows. It can encode text, numbers, and binary data, and includes error correction to help recover information when part of the barcode is damaged. PDF417 is commonly used for identification documents, boarding passes, shipping labels, inventory records, and other applications that require a compact barcode with a high data capacity.

The [SfPdf417Generator](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html) component generates **Standard**, **Compact**, and **Micro** PDF417 barcodes. Use the [Type](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Type) property to select the required type. The component also supports Macro PDF417 for splitting a large message across multiple related symbols.

| Type | Description |
|---|---|
| [Standard](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417Type.html#Syncfusion_Blazor_BarcodeGenerator_Pdf417Type_Standard) | A complete PDF417 format suitable for identification cards, shipping labels, and document management. |
| [Compact](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417Type.html#Syncfusion_Blazor_BarcodeGenerator_Pdf417Type_Compact) | A space-saving PDF417 format suitable for narrow labels and documents with limited horizontal space. |
| [Micro](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417Type.html#Syncfusion_Blazor_BarcodeGenerator_Pdf417Type_Micro) | A smaller PDF417 format suitable for product labels, packaging, and other space-constrained applications. |

## Getting Started

Add the `SfPdf417Generator` component to a Razor page and set the `Value` property. The component renders a Standard PDF417 barcode by default.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px" Height="200px" Value="SYNCFUSION"></SfPdf417Generator>
```

A complete working sample can be downloaded from [GitHub](https://github.com/SyncfusionExamples/Blazor-UG-Examples/blob/master/Barcode/BarcodeSamples/BarcodeSamples.Client/Pages/PDF417Generator/PDF417GettingStarted.razor)

{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_1?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[PDF417 Generator in Blazor Barcode](images/standard-pdf417.png)" %}

## PDF417 Types

The type determines the structure, capacity, and layout of the generated barcode. The [Type](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Type) property supports **Standard**, **Compact**, and **Micro** PDF417 types. **Macro** PDF417 is configured with `Pdf417MacroSettings` components, as described in [Macro PDF417](#macro-pdf417).

### Standard PDF417

**Standard** PDF417 is the default type and uses the complete barcode structure. It provides dependable detection and scanning, making it suitable for driver’s licenses, boarding passes, shipping labels, warehouse inventory records, and government documents where sufficient printing space is available.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px" Height="220px" Value="SHIPMENT-ID:US-WH01-20261209-00012345">
    <Pdf417DisplayText Visibility="true" Text="Shipping Label"></Pdf417DisplayText>
</SfPdf417Generator>
```

A complete working sample can be downloaded from [GitHub](https://github.com/SyncfusionExamples/Blazor-UG-Examples/blob/master/Barcode/BarcodeSamples/BarcodeSamples.Client/Pages/PDF417Generator/PDF417Standard.razor)

{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_2?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[PDF417 Generator in Blazor Barcode](images/standard-pdf417.png)" %}

### Compact PDF417

**Compact** PDF417 is a space-saving type that produces a narrower barcode than Standard PDF417. It is suitable for narrow shipping labels, packaging labels, event tickets, and transportation documents where horizontal space is limited and the barcode is protected from physical damage.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px" Height="220px"
                   Type="Pdf417Type.Compact"
                   Value="PKG-20261209-004582">
    <Pdf417DisplayText Visibility="true" Text="Package ID"></Pdf417DisplayText>
</SfPdf417Generator>
```

A complete working sample can be downloaded from [GitHub](https://github.com/SyncfusionExamples/Blazor-UG-Examples/blob/master/Barcode/BarcodeSamples/BarcodeSamples.Client/Pages/PDF417Generator/PDF417Compact.razor)

{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_3?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[PDF417 Generator in Blazor Barcode](images/compact-pdf417.png)" %}

### Micro PDF417

Micro PDF417 is intended for applications where the available label space is limited. Unlike Standard PDF417, Micro PDF417 supports only predefined combinations of rows and data columns. When both [Rows](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Rows) and [Columns](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Columns) are set to 0, the component automatically selects a supported row and column combination that can contain the encoded value.

Micro PDF417 differs from Standard PDF417 in the following ways:

- It supports 1 to 4 data columns and only predefined row and column combinations.
- The selected combination must have sufficient capacity for the encoded value.
- The error correction level is determined by the selected Micro PDF417 combination. Therefore, the [ErrorCorrectionLevel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_ErrorCorrectionLevel) property does not affect a Micro PDF417 barcode.

When both `Rows` and `Columns` are **0**, the component selects a combination from the table below automatically. The following row and column combinations are supported:

| Columns | Supported rows |
| --- | --- |
| 1 | 11, 14, 17, 20, 24, 28 |
| 2 | 8, 11, 14, 17, 20, 23, 26 |
| 3 | 6, 8, 10, 12, 15, 20, 26, 32, 38, 44 |
| 4 | 4, 6, 8, 10, 12, 15, 20, 26, 32, 38, 44 |

> **Note:** A supported row and column combination can still fail validation when the selected combination does not have sufficient capacity for the encoded value.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Type="Pdf417Type.Micro" Value="ASSET-1024">
    <Pdf417DisplayText Visibility="true" Text="Asset Tag" FontSize="22"></Pdf417DisplayText>
</SfPdf417Generator>
```

A complete working sample can be downloaded from [GitHub](https://github.com/SyncfusionExamples/Blazor-UG-Examples/blob/master/Barcode/BarcodeSamples/BarcodeSamples.Client/Pages/PDF417Generator/PDF417Micro.razor)

{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_4?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[PDF417 Generator in Blazor Barcode](images/micro-pdf417.png)" %}

### Macro PDF417

Macro PDF417 splits a large payload into multiple linked PDF417 symbols. Each symbol represents one segment of the complete message and shares a common file identifier. A compatible scanner reconstructs the original message after all segments are scanned.

In the following example, each `Pdf417MacroSettings` component represents one symbol in the Macro PDF417 set.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Type="Pdf417Type.Standard"
                   Width="400px"
                   Height="420px"
                   Value="Quarterly financial report archived across multiple PDF417 symbols for reliable storage and retrieval.">
    <Pdf417MacroSettings FileName="FIN_REPORT_Q4_2026" IsLastSegment="false" />
    <Pdf417MacroSettings FileName="FIN_REPORT_Q4_2026" IsLastSegment="false" />
    <Pdf417MacroSettings FileName="FIN_REPORT_Q4_2026" IsLastSegment="true" />
    <Pdf417DisplayText Visibility="true" Text="Financial Report Archive"></Pdf417DisplayText>
</SfPdf417Generator>
```

A complete working sample can be downloaded from [GitHub](https://github.com/SyncfusionExamples/Blazor-UG-Examples/blob/master/Barcode/BarcodeSamples/BarcodeSamples.Client/Pages/PDF417Generator/PDF417Macro.razor)

{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_5?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[PDF417 Generator in Blazor Barcode](images/macro-pdf417.png)" %}

#### Macro PDF417 Settings

Each [`Pdf417MacroSettings`](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417MacroSettings.html) component defines one segment of the Macro PDF417 set. Place the components directly inside `SfPdf417Generator` and configure the following properties:

- [`FileName`](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417MacroSettings.html#Syncfusion_Blazor_BarcodeGenerator_Pdf417MacroSettings_FileName): the identifier shared by every segment of the set.
- [`IsLastSegment`](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417MacroSettings.html#Syncfusion_Blazor_BarcodeGenerator_Pdf417MacroSettings_IsLastSegment): **True** for the final segment of the set.

Use the following guidelines when configuring the segments:

- Add at least two `Pdf417MacroSettings` components. Each component represents one symbol in the Macro PDF417 set.
- Assign the same non-empty `FileName` to every segment.
- Set `IsLastSegment` to **True** on exactly one segment.

## Compaction Mode

The [CompactionMode](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_CompactionMode) property controls how the input data is encoded. It accepts a value from the [Pdf417CompactionMode](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417CompactionMode.html) enumeration. The default value is **[Auto](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417CompactionMode.html#Syncfusion_Blazor_BarcodeGenerator_Pdf417CompactionMode_Auto)**.

| Value | Description |
|---|---|
| Auto | Automatically selects and switches between the supported compaction modes to encode the value efficiently. |
| [Text](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417CompactionMode.html#Syncfusion_Blazor_BarcodeGenerator_Pdf417CompactionMode_Text) | Text compaction for printable ASCII text. The value must contain only characters that text compaction supports. |
| [Numeric](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417CompactionMode.html#Syncfusion_Blazor_BarcodeGenerator_Pdf417CompactionMode_Numeric) | Numeric compaction. The value must contain only the digits 0 to 9. |
| [Byte](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417CompactionMode.html#Syncfusion_Blazor_BarcodeGenerator_Pdf417CompactionMode_Byte) | Encodes the value as bytes. Use this mode when the value contains characters that cannot be represented using Text or Numeric compaction. |

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px"
                   Height="200px"
                   CompactionMode="Pdf417CompactionMode.Numeric"
                   Value="12345678901234567890">
    <Pdf417DisplayText Visibility="true" Text="Tracking Number"></Pdf417DisplayText>
</SfPdf417Generator>
```

A complete working sample can be downloaded from [GitHub](https://github.com/SyncfusionExamples/Blazor-UG-Examples/blob/master/Barcode/BarcodeSamples/BarcodeSamples.Client/Pages/PDF417Generator/PDF417CompactionMode.razor)

{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_6?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

## Error Correction Level

The [ErrorCorrectionLevel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_ErrorCorrectionLevel) property sets the amount of error correction. It accepts values of the [Pdf417ErrorCorrectionLevel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417ErrorCorrectionLevel.html) enum. The default value is **Auto**. A higher level adds more correction codewords, which lets the symbol survive more damage but makes it larger.

| Value | Description |
|---|---|
| Auto | The component selects a level based on the data size. |
| [Level0](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417ErrorCorrectionLevel.html#Syncfusion_Blazor_BarcodeGenerator_Pdf417ErrorCorrectionLevel_Level0) to [Level8](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417ErrorCorrectionLevel.html#Syncfusion_Blazor_BarcodeGenerator_Pdf417ErrorCorrectionLevel_Level8) | Specifies a fixed error correction level. Higher levels improve resistance to damage and scanning errors, but increase the symbol size. |

The property applies to **Standard**, **Compact**, and **Macro** PDF417. **Micro** PDF417 uses the fixed error correction of its selected combination.

> **Note:** Level n adds 2^(n+1) error correction codewords. For example, `Level2` adds 8 codewords, whereas `Level5` adds 64 codewords.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px"
                   Height="200px"
                   ErrorCorrectionLevel="Pdf417ErrorCorrectionLevel.Level5"
                   Value="EMPLOYEE-ID:10245|NAME:JOHN SMITH|DEPT:FINANCE">
    <Pdf417DisplayText Visibility="true" Text="Employee Record"></Pdf417DisplayText>
</SfPdf417Generator>
```

A complete working sample can be downloaded from [GitHub](https://github.com/SyncfusionExamples/Blazor-UG-Examples/blob/master/Barcode/BarcodeSamples/BarcodeSamples.Client/Pages/PDF417Generator/PDF417ErrorCorrectionLevel.razor)

{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_8?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

## Rows and Columns

The [Rows](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Rows) and [Columns](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Columns) properties control the layout of the symbol. The default value of both is **0**, which selects the size automatically.

| Property | Standard, Compact, and Macro PDF417 | Micro PDF417 |
|---|---|---|
| `Rows` | `0` (automatic) or 3 to 90. | `0` (automatic) or a row count that a Micro PDF417 combination supports. |
| `Columns` | `0` (automatic) or 1 to 30 data columns. | `0` (automatic) or 1 to 4. |

Set either property to `0` to allow the component to choose the value automatically. If the data does not fit in the fixed layout, or the combination is not valid, the [OnValidationFailed](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_OnValidationFailed) event is raised.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px"
                   Height="250px"
                   Columns="5"
                   Value="ITEM-ID:AX7823|BATCH:1058|LOCATION:WH01">
    <Pdf417DisplayText Visibility="true" Text="Inventory Record"></Pdf417DisplayText>
</SfPdf417Generator>
```

A complete working sample can be downloaded from [GitHub](https://github.com/SyncfusionExamples/Blazor-UG-Examples/blob/master/Barcode/BarcodeSamples/BarcodeSamples.Client/Pages/PDF417Generator/PDF417RowsAndColumns.razor)

{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_9?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

## Validation and Error Handling

The component validates the encoded value and the selected settings before generating the barcode. When validation fails, the [OnValidationFailed](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_OnValidationFailed) event is raised with a `ValidationFailedEventArgs` argument. Use its `Message` property to identify the validation issue. If a valid barcode was rendered previously, it remains visible until the configuration becomes valid.

Validation can fail in the following cases:

**Data-related**

- `Value` is empty or contains an invalid Unicode sequence.
- The value is not supported by the selected `CompactionMode`, such as alphabetic characters in Numeric mode.

**Layout-related**

- The value exceeds the capacity of the selected type or fixed layout.
- `Rows` and `Columns` do not form a supported Micro PDF417 combination.
- `Rows` or `Columns` is outside its supported range.
- The configured barcode cannot fit within the available component dimensions.
- [`XDimension`](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_XDimension), [`QuietZone`](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_QuietZone), or `RowHeight` is outside its supported range.

**Macro PDF417-related**

- Macro PDF417 settings contain inconsistent file identifiers.
- Macro PDF417 settings have an invalid last-segment configuration.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="300px" Height="150px" Type="Pdf417Type.Micro" CompactionMode="Pdf417CompactionMode.Numeric"
                   Value="ABC123" OnValidationFailed="@OnValidationFailed"></SfPdf417Generator>

@code
{
    public void OnValidationFailed(ValidationFailedEventArgs args)
    {
        Console.WriteLine($"PDF417 validation error: {args.Message}");
    }
}
```

A complete working sample can be downloaded from [GitHub](https://github.com/SyncfusionExamples/Blazor-UG-Examples/blob/master/Barcode/BarcodeSamples/BarcodeSamples.Client/Pages/PDF417Generator/PDF417ValidationErrors.razor)

{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_10?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

## PDF417 Customizations

### Color Customization

The [ForeColor](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_ForeColor) property sets the color of the bars and the display text. The default value is **black**. The [BackgroundColor](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_BackgroundColor) property sets the color of the background, the margin, and the quiet zone. The default value is **white**.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px" Height="200px" ForeColor="#003366" BackgroundColor="#FFF9C4" Value="SYNCFUSION"></SfPdf417Generator>
```

A complete working sample can be downloaded from [GitHub](https://github.com/SyncfusionExamples/Blazor-UG-Examples/blob/master/Barcode/BarcodeSamples/BarcodeSamples.Client/Pages/PDF417Generator/PDF417ColorCustomization.razor)

{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_11?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

### Dimension Customization

The [Height](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Height) and [Width](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Width) properties set the size of the component. They accept string values with px and % units. The default value is **100%**.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="450px" Height="200px" Value="SYNCFUSION"></SfPdf417Generator>
```

A complete working sample can be downloaded from [GitHub](https://github.com/SyncfusionExamples/Blazor-UG-Examples/blob/master/Barcode/BarcodeSamples/BarcodeSamples.Client/Pages/PDF417Generator/PDF417DimensionCustomization.razor)

{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_12?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

### Module Width (XDimension)

The [XDimension](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_XDimension) property sets the width of one barcode module, which is the narrowest bar, in CSS pixels. The default value is **0**.

- When the value is **0**, the symbol is in fit mode. The component scales the modules so that the symbol fills the available width and height, and it centers the symbol.
- When the value is greater than **0**, the symbol is in fixed mode. It must be at least 1 pixel. The symbol is placed at the top-left corner of the margin area. If the symbol does not fit in the component, validation fails.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="500px" Height="250px" XDimension="2" Value="Fixed module width"></SfPdf417Generator>
```

A complete working sample can be downloaded from [GitHub](https://github.com/SyncfusionExamples/Blazor-UG-Examples/blob/master/Barcode/BarcodeSamples/BarcodeSamples.Client/Pages/PDF417Generator/PDF417ModuleWidth.razor)

{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_13?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

### Row Height

The [RowHeight](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_RowHeight) property sets the height of each row as a multiple of the module width. The default value is **0**.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="500px" Height="250px" XDimension="2" RowHeight="5" Value="Taller rows"></SfPdf417Generator>
```

A complete working sample can be downloaded from [GitHub](https://github.com/SyncfusionExamples/Blazor-UG-Examples/blob/master/Barcode/BarcodeSamples/BarcodeSamples.Client/Pages/PDF417Generator/PDF417RowHeight.razor)

{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_14?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

### Quiet Zone

The [QuietZone](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_QuietZone) property sets the empty area around the symbol, measured in modules. Barcode scanners rely on the quiet zone to detect the symbol boundary and decode the barcode correctly. It accepts values from **0** to **30**. The default value is **2**.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="500px" Height="250px" XDimension="2" QuietZone="10" Value="SYNCFUSION"></SfPdf417Generator>
```

A complete working sample can be downloaded from [GitHub](https://github.com/SyncfusionExamples/Blazor-UG-Examples/blob/master/Barcode/BarcodeSamples/BarcodeSamples.Client/Pages/PDF417Generator/PDF417QuietZone.razor)

{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_15?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

### Margin Customization

The [Margin](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Margin) property specifies the space that is left around the barcode, outside the quiet zone. It accepts a [Pdf417Margin](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417Margin.html) object with these properties:

| Property | Description | Default Value |
|----------|-------------|---|
| [Left](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417Margin.html#Syncfusion_Blazor_BarcodeGenerator_Pdf417Margin_Left) | Space from the left side | 0 |
| [Right](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417Margin.html#Syncfusion_Blazor_BarcodeGenerator_Pdf417Margin_Right) | Space from the right side | 0 |
| [Top](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417Margin.html#Syncfusion_Blazor_BarcodeGenerator_Pdf417Margin_Top) | Space from the top side | 0 |
| [Bottom](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417Margin.html#Syncfusion_Blazor_BarcodeGenerator_Pdf417Margin_Bottom) | Space from the bottom side | 0 |

All properties accept double values that represent pixels.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px" Height="200px" Value="SYNCFUSION">
    <Pdf417Margin Left="20" Top="20" Right="20" Bottom="20"></Pdf417Margin>
</SfPdf417Generator>
```

A complete working sample can be downloaded from [GitHub](https://github.com/SyncfusionExamples/Blazor-UG-Examples/blob/master/Barcode/BarcodeSamples/BarcodeSamples.Client/Pages/PDF417Generator/PDF417MarginCustomization.razor)

{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_16?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

### Display Text Customization

Display text adds a readable label above or below the barcode. Use the [Pdf417DisplayText](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417DisplayText.html) component to configure its content, visibility, font, alignment, position, and margin. Display text is hidden by default.

#### Text Content

The `Text` property sets the text to display. When `Text` is not specified, the barcode `Value` is displayed.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px" Height="220px" Value="SYNCFUSION">
    <Pdf417DisplayText Visibility="true" Text="Shipping Label"></Pdf417DisplayText>
</SfPdf417Generator>
```

A complete working sample can be downloaded from [GitHub](https://github.com/SyncfusionExamples/Blazor-UG-Examples/blob/master/Barcode/BarcodeSamples/BarcodeSamples.Client/Pages/PDF417Generator/PDF417TextContent.razor)

{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_17?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

#### Text Visibility

The [Visibility](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417DisplayText.html#Syncfusion_Blazor_BarcodeGenerator_Pdf417DisplayText_Visibility) property shows or hides the display text. Set it to `true` to show the text. The default value is **True**.

#### Font Configuration

The [FontFamily](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417DisplayText.html#Syncfusion_Blazor_BarcodeGenerator_Pdf417DisplayText_FontFamily) property sets the font of the display text, and the [`FontSize`](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417DisplayText.html#Syncfusion_Blazor_BarcodeGenerator_Pdf417DisplayText_FontSize) property sets its size in pixels. The text uses the `ForeColor` of the barcode.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px" Height="220px" Value="SYNCFUSION">
    <Pdf417DisplayText Visibility="true" Text="Shipping Label" FontFamily="Arial" FontSize="18"></Pdf417DisplayText>
</SfPdf417Generator>
```

A complete working sample can be downloaded from [GitHub](https://github.com/SyncfusionExamples/Blazor-UG-Examples/blob/master/Barcode/BarcodeSamples/BarcodeSamples.Client/Pages/PDF417Generator/PDF417FontConfiguration.razor)

{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_18?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

#### Text Alignment

The [Alignment](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417DisplayText.html#Syncfusion_Blazor_BarcodeGenerator_Pdf417DisplayText_Alignment) property sets the horizontal alignment of the text. It accepts **Left**, **Center**, or **Right**. The default value is **Center**.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px" Height="220px" Value="SYNCFUSION">
    <Pdf417DisplayText Visibility="true" Text="Shipping Label" Alignment="Alignment.Left"></Pdf417DisplayText>
</SfPdf417Generator>
```

A complete working sample can be downloaded from [GitHub](https://github.com/SyncfusionExamples/Blazor-UG-Examples/blob/master/Barcode/BarcodeSamples/BarcodeSamples.Client/Pages/PDF417Generator/PDF417TextAlignment.razor)

{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_19?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

#### Text Position

The [Position](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417DisplayText.html#Syncfusion_Blazor_BarcodeGenerator_Pdf417DisplayText_Position) property sets the position of the text relative to the barcode. It accepts **Top** or **Bottom**. The default value is **Bottom**.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px" Height="220px" Value="SYNCFUSION">
    <Pdf417DisplayText Visibility="true" Text="Shipping Label" Position="TextPosition.Top"></Pdf417DisplayText>
</SfPdf417Generator>
```

A complete working sample can be downloaded from [GitHub](https://github.com/SyncfusionExamples/Blazor-UG-Examples/blob/master/Barcode/BarcodeSamples/BarcodeSamples.Client/Pages/PDF417Generator/PDF417TextPosition.razor)

{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_20?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

#### Text Margin

The `Margin` property sets the space around the text. It accepts a [Pdf417TextMargin](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.Pdf417TextMargin.html) object with these properties:

| Property | Description | Default Value |
|----------|-------------|---|
| Left | Space from the left side | 0 |
| Right | Space from the right side | 0 |
| Top | Space from the top side | 0 |
| Bottom | Space from the bottom side | 0 |

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px" Height="220px" Value="SYNCFUSION">
    <Pdf417DisplayText Visibility="true" Text="Shipping Label">
        <Pdf417TextMargin Left="0" Top="10" Right="0" Bottom="10"></Pdf417TextMargin>
    </Pdf417DisplayText>
</SfPdf417Generator>
```

A complete working sample can be downloaded from [GitHub](https://github.com/SyncfusionExamples/Blazor-UG-Examples/blob/master/Barcode/BarcodeSamples/BarcodeSamples.Client/Pages/PDF417Generator/PDF417TextMargin.razor)

{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_21?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

## Export

The `SfPdf417Generator` component supports the same export methods as the other barcode generators. Use the [Export](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Export_System_String_Syncfusion_Blazor_BarcodeGenerator_BarcodeExportType_) method to save the barcode as an image file, and the [ExportAsBase64Image](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_ExportAsBase64Image) method to get the image as a Base64 string. The supported types are **PNG** and **JPG**.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator @ref="Pdf417" Width="400px" Height="200px" Value="SYNCFUSION"></SfPdf417Generator>
<button @onclick="ExportImage">Export</button>

@code
{
    SfPdf417Generator Pdf417;

    private async Task ExportImage()
    {
        await Pdf417.Export("PDF417", BarcodeExportType.PNG);
    }
}
```

A complete working sample can be downloaded from [GitHub](https://github.com/SyncfusionExamples/Blazor-UG-Examples/blob/master/Barcode/BarcodeSamples/BarcodeSamples.Client/Pages/PDF417Generator/PDF417Export.razor)

{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_22?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

## Dynamic Property Updates

The barcode refreshes automatically when a bound property changes at runtime, which allows users to update its value, type, color, or size without reloading the page. If an updated value is invalid, the `OnValidationFailed` event is raised and the last valid barcode remains visible.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

@using Syncfusion.Blazor.Inputs
@using Syncfusion.Blazor.DropDowns

<div style="margin: 20px;">
    <div style="margin-bottom: 10px;">
        <label>Value: </label>
        <SfTextBox @bind-Value="@BarcodeValue" Placeholder="Enter data"></SfTextBox>
    </div>
    <div style="margin-bottom: 10px;">
        <label>Type: </label>
        <SfDropDownList TValue="Pdf417Type" TItem="Pdf417Type" @bind-Value="@BarcodeType" DataSource="@Types"></SfDropDownList>
    </div>
    <div style="margin-bottom: 10px;">
        <label>Foreground Color: </label>
        <input type="color" @bind="@ForeColor" />
    </div>
    <div style="margin-bottom: 10px;">
        <label>Width (px): </label>
        <SfSlider @bind-Value="@BarcodeWidth" Min="200" Max="600" Step="10"></SfSlider>
    </div>
</div>

<SfPdf417Generator Width="@($"{BarcodeWidth}px")" Height="200px" Type="@BarcodeType" Value="@BarcodeValue" ForeColor="@ForeColor"></SfPdf417Generator>

@code
{
    private string BarcodeValue = "SYNCFUSION";
    private string ForeColor = "black";
    private int BarcodeWidth = 400;
    private Pdf417Type BarcodeType = Pdf417Type.Standard;
    private Pdf417Type[] Types = { Pdf417Type.Standard, Pdf417Type.Compact, Pdf417Type.Micro };
}
```

A complete working sample can be downloaded from [GitHub](https://github.com/SyncfusionExamples/Blazor-UG-Examples/blob/master/Barcode/BarcodeSamples/BarcodeSamples.Client/Pages/PDF417Generator/PDF417UpdateProperties.razor)

{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_23?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}