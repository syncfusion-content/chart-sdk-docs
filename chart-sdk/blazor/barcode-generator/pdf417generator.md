---
layout: post
title: PDF417 Generator in Blazor Barcode Component | Syncfusion®
description: Learn here all about the PDF417, Compact PDF417, Micro PDF417 and Macro PDF417 generator in the Blazor Barcode component and much more.
platform: chart-sdk
control: Barcode
documentation: ug
---

# PDF417 Generator in Blazor Barcode Component

## PDF417

PDF417 is a stacked linear two-dimensional (2D) barcode. It stores large amounts of text and binary data in rows of codewords, and it uses error correction to stay readable when the symbol is damaged. It is common on identity documents, boarding passes, shipping labels, and transport and inventory documents.

The `SfPdf417Generator` component supports four PDF417 barcode types, which you select with the [Type](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Type) property:

| Type | Description |
|---|---|
| `Standard` | Full PDF417 symbol with a left row indicator, a right row indicator, and a full stop pattern. This is the default type. |
| `Compact` | Compact (truncated) PDF417 symbol. It omits the right row indicator and uses a shortened stop pattern, so the symbol is narrower. Use it where space is limited and the label is not likely to be damaged. |
| `Micro` | Micro PDF417 symbol. It uses a fixed set of predefined formats of 1 to 4 data columns for small labels. |
| `Macro` | Macro PDF417 stores one logical value across an ordered set of PDF417 symbols. |

**Key Features**

- Four barcode types: PDF417, Compact PDF417, Micro PDF417, and Macro PDF417.
- Text, Numeric, and Byte compaction, or automatic selection of the most compact one.
- Automatic selection of Latin-1 or UTF-8 data, so Unicode text is supported.
- Error correction levels 0 to 8.
- Automatic or fixed row and column layout.
- Fit-to-container or fixed module width rendering.
- Quiet zone, margin, and display text customization.
- Validation event and export to PNG, JPEG, and Base64.

## Getting Started

Add the `SfPdf417Generator` component to a Razor page and set the [Value](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Value) property. The component renders a standard PDF417 symbol by default.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px" Height="200px" Value="Syncfusion PDF417 Barcode"></SfPdf417Generator>
```
{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_1?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[PDF417 Generator in Blazor Barcode](images/PDF417Barcode.png)" %}

>**Note:** The barcode generator is a Blazor Barcode component. For the steps to install the NuGet package and register the styles and services, see the [Getting Started](https://blazor.syncfusion.com/documentation/barcode-generator/getting-started-with-web-app) topic.

## PDF417 Types

The [Type](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Type) property accepts values of the `Pdf417Type` enum. All the common properties described in the later sections apply to every type unless a section says otherwise.

### Standard PDF417

Standard PDF417 is the default type. It supports error correction levels 0 to 8, 3 to 90 rows, and 1 to 30 data columns.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px" Height="200px" Type="Pdf417Type.Standard" Value="Standard PDF417"></SfPdf417Generator>
```
{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_2?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[PDF417 Generator in Blazor Barcode](images/PDF417Standard.png)" %}

### Compact PDF417

Compact PDF417 removes the right row indicator and uses a shortened stop pattern. The data capacity, rows, columns, and error correction options are the same as Standard PDF417. The symbol is narrower, but it is less tolerant to damage on the right edge. Use it when the label is clean and space is limited.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px" Height="200px" Type="Pdf417Type.Compact" Value="Compact PDF417"></SfPdf417Generator>
```
{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_3?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[PDF417 Generator in Blazor Barcode](images/PDF417Compact.png)" %}

### Micro PDF417

Micro PDF417 is designed for small items. The component selects the smallest predefined Micro PDF417 format that holds the data and meets the [Rows](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Rows) and [Columns](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Columns) you set. Micro PDF417 has these differences from Standard PDF417:

- It supports 1 to 4 data columns. The Rows value must match a row count that exists in a Micro PDF417 format.
- The error correction level is fixed by the selected format, so the [ErrorCorrectionLevel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_ErrorCorrectionLevel) property does not change the symbol.
- The automatic row height is 2 times the module width. See [Row Height](#row-height).
- Macro PDF417 is not available for Micro PDF417.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="300px" Height="150px" Type="Pdf417Type.Micro" Value="MICRO PDF417"></SfPdf417Generator>
```
{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_4?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[PDF417 Generator in Blazor Barcode](images/PDF417Micro.png)" %}

### Macro PDF417

Macro PDF417 stores one logical value across several PDF417 symbols, for example when the data is too large for one symbol. A scanner can read the symbols in any order and rebuild the original value by using the segment index of each symbol.

You assign the whole value to the [Value](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Value) property, and describe the symbols in the `MacroPdf417Settings` child component. Each `MacroSegment` child produces one symbol. The component splits the value between the symbols, adds the macro control information, and renders all symbols in one SVG, stacked from top to bottom in ascending segment index order. Do not add macro control text to `Value`.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Type="Pdf417Type.Macro" Width="400px" Height="420px"
                   Value="This value is split across three linked PDF417 symbols to demonstrate Macro PDF417 generation.">
    <MacroPdf417Settings>
        <MacroSegment FileId="DOC001" SegmentIndex="0" LastSegment="false"></MacroSegment>
        <MacroSegment FileId="DOC001" SegmentIndex="1" LastSegment="false"></MacroSegment>
        <MacroSegment FileId="DOC001" SegmentIndex="2" LastSegment="true"></MacroSegment>
    </MacroPdf417Settings>
</SfPdf417Generator>
```
{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_5?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" backgroundimage "[PDF417 Generator in Blazor Barcode](images/PDF417Macro.png)" %}

#### Macro PDF417 Settings

The `MacroPdf417Settings` component is valid only when [Type](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Type) is `Pdf417Type.Macro`. It hosts the collection of `MacroSegment` components.

| Component | Property | Type | Default | Description |
|---|---|---|---|---|
| `MacroPdf417Settings` | `ChildContent` | `RenderFragment` | `null` | Hosts the `MacroSegment` components. |
| `MacroSegment` | `FileId` | `string` | `""` | Identifier shared by all symbols of the same logical file. |
| `MacroSegment` | `SegmentIndex` | `int` | `0` | Zero-based position of the symbol in the set. |
| `MacroSegment` | `LastSegment` | `bool` | `false` | Marks the final symbol of the set. |

Follow these rules when you define the segments:

- Add at least two `MacroSegment` components. The number of segments sets the number of symbols. There is no separate segment count property.
- Use the same non-empty `FileId` on every segment.
- Use unique, contiguous `SegmentIndex` values that start at `0`. For example, a set of three symbols uses `0`, `1`, and `2`.
- Set `LastSegment` to `true` on exactly one segment, and it must be the segment with the highest index.
- The order in which you declare the segments does not matter. The symbols are always ordered by `SegmentIndex`.
- `MacroPdf417Settings` cannot be used with Micro PDF417 or the other types.

#### Behavior of Macro PDF417

- The component splits the value as evenly as possible between the symbols. Every symbol receives data.
- All symbols in a set have the same rows, columns, and error correction level, sized for the largest segment. The [Rows](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Rows), [Columns](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Columns), and [ErrorCorrectionLevel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_ErrorCorrectionLevel) values apply to every symbol.
- All symbols use the same module width and row height. Symbols are aligned at the left edge and do not overlap. The gap between symbols equals the effective quiet zone.
- The common sizing properties apply to the whole set. [Width](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Width) and [Height](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Height) are the bounds of the set, and [Margin](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Margin) surrounds the set. The display text is shown once for the set.
- If any symbol cannot be generated, for example because the value does not fit, the component does not render a partial set. The last valid set stays visible and the [OnValidationFailed](#validation-and-error-handling) event is raised.
- In fit mode, a large number of symbols in a small area can make the modules too small to render. Increase the [Height](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Height) or reduce the number of segments.
- Export includes every symbol of the set. See [Export](#export).

## Encoding Settings

These settings apply to all PDF417 types.

### Encoding Mode

The [EncodingMode](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_EncodingMode) property sets how the value is compacted into codewords. It accepts values of the `Pdf417EncodingMode` enum. The default value is `Auto`.

| Value | Description |
|---|---|
| `Auto` | Chooses the combination of Text, Numeric, and Byte compaction that produces the fewest codewords. |
| `Text` | Text compaction for printable ASCII text. The value must contain only characters that text compaction supports, otherwise validation fails. |
| `Numeric` | Numeric compaction. The value must contain only the digits 0 to 9. |
| `Byte` | Byte compaction. Accepts any character. |

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px" Height="200px" EncodingMode="Pdf417EncodingMode.Numeric" Value="012345678901234567890"></SfPdf417Generator>
```
{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_6?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

### Character Set and Unicode Support

The `Value` is a string. The component chooses the character set automatically:

- If every character is in the Latin-1 range (`U+0000` to `U+00FF`), the data is encoded as ISO-8859-1.
- If the value contains any other character, the whole value is encoded as UTF-8 and the symbol includes an ECI designator so that compliant scanners read it as UTF-8.

A value that contains an unpaired surrogate character is invalid. An empty value is also invalid.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px" Height="200px" Value="Syncfusion – ブラゾール"></SfPdf417Generator>
```
{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_7?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

>**Note:** Scanners must support ECI to read UTF-8 data correctly. If your scanner returns unexpected characters, restrict the value to Latin-1 characters.

### Error Correction Level

The [ErrorCorrectionLevel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_ErrorCorrectionLevel) property sets the amount of error correction. It accepts values of the `Pdf417ErrorCorrectionLevel` enum. The default value is `Auto`. A higher level adds more correction codewords, which lets the symbol survive more damage but makes it larger.

| Value | Description |
|---|---|
| `Auto` | The component selects a level based on the data size. |
| `Level0` to `Level8` | Fixed level. Level `n` adds 2^(n+1) correction codewords. For example, `Level2` adds 8 and `Level5` adds 64. |

The property applies to Standard, Compact, and Macro PDF417. Micro PDF417 uses the fixed error correction of its selected format. A level that you set explicitly is never lowered. If the data does not fit with that level, validation fails.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px" Height="200px" ErrorCorrectionLevel="Pdf417ErrorCorrectionLevel.Level5" Value="Syncfusion PDF417"></SfPdf417Generator>
```
{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_8?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

## Rows and Columns

The [Rows](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Rows) and [Columns](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Columns) properties control the layout of the symbol. The default value of both is `0`, which selects the size automatically.

| Property | Standard, Compact, and Macro PDF417 | Micro PDF417 |
|---|---|---|
| `Rows` | `0` (automatic) or 3 to 90. | `0` (automatic) or a row count that a Micro PDF417 format supports. |
| `Columns` | `0` (automatic) or 1 to 30 data columns. | `0` (automatic) or 1 to 4. |

A value other than `0` is a fixed requirement. The component never changes it. If the data does not fit in the fixed layout, or the combination is not valid, the [OnValidationFailed](#validation-and-error-handling) event is raised. When you fix only one of the two properties, the component selects the other.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px" Height="250px" Columns="5" Value="PDF417 with five data columns"></SfPdf417Generator>
```
{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_9?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

## Validation and Error Handling

The generator validates the input before it draws the barcode. If the value or a property is not valid, the [OnValidationFailed](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_OnValidationFailed) event is raised with a `ValidationFailedEventArgs` argument. The `Message` property describes the problem. The barcode that was last drawn successfully stays visible.

Typical causes of a failure are:

- An empty value, or a value with an unpaired surrogate character.
- Characters that the selected `EncodingMode` does not support, for example letters with `Numeric`.
- A value that exceeds the capacity of the symbol type or the fixed `Rows`, `Columns`, or `ErrorCorrectionLevel`.
- A `Rows`, `Columns`, `XDimension`, `QuietZone`, or `RowHeightIndex` value that is outside its range.
- Incorrect Macro PDF417 segments, such as duplicate indexes, different file identifiers, or no last segment.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="300px" Height="150px" Type="Pdf417Type.Micro" EncodingMode="Pdf417EncodingMode.Numeric"
                   Value="ABC123" OnValidationFailed="@OnValidationFailed"></SfPdf417Generator>

@code
{
    public void OnValidationFailed(ValidationFailedEventArgs args)
    {
        Console.WriteLine($"PDF417 validation error: {args.Message}");
    }
}
```
{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_10?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

## PDF417 Customizations

### Color Customization

The [ForeColor](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_ForeColor) property sets the color of the bars and the display text. The default value is **black**. The [BackgroundColor](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_BackgroundColor) property sets the color of the background, the margin, and the quiet zone. The default value is **white**.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px" Height="200px" ForeColor="darkblue" BackgroundColor="lightyellow" Value="SYNCFUSION"></SfPdf417Generator>
```
{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_11?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

>**Note:** Keep a strong contrast between the foreground and the background so that scanners can read the symbol.

### Dimension Customization

The [Height](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Height) and [Width](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Width) properties set the size of the component. They accept string values with `px` and `%` units. The default value of both is **100%**.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="450px" Height="200px" Value="SYNCFUSION"></SfPdf417Generator>
```
{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_12?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

### Module Width (XDimension)

The [XDimension](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_XDimension) property sets the width of one barcode module, which is the narrowest bar, in CSS pixels. The default value is `0`.

- When the value is `0`, the symbol is in **fit mode**. The component scales the modules so that the symbol fills the available width and height, and it centers the symbol. The module width is uniform and the symbol is never clipped.
- When the value is greater than `0`, the symbol is in **fixed mode**. The module width is the value you set, and it must be at least 1 pixel. The symbol is placed at the top-left corner of the margin area. If the symbol does not fit in the component, validation fails. The symbol is never clipped or compressed.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="500px" Height="250px" XDimension="2" Value="Fixed module width"></SfPdf417Generator>
```
{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_13?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

### Row Height

The [RowHeightIndex](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_RowHeightIndex) property sets the height of each row as a multiple of the module width. The default value is `0`.

- `0` selects the row height automatically: 3 modules for Standard, Compact, and Macro PDF417, and 2 modules for Micro PDF417. In fit mode, the rows stretch or compress to fill the available height.
- A non-zero value must be between the minimum for the symbol (3, or 2 for Micro PDF417) and 10.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="500px" Height="250px" XDimension="2" RowHeightIndex="5" Value="Taller rows"></SfPdf417Generator>
```
{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_14?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

### Quiet Zone

The [QuietZone](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_QuietZone) property sets the empty area around the symbol, measured in modules. Scanners need this area to find the symbol. It accepts values from 0 to 30. The default value is `2`. If you set a value that is smaller than the minimum that the PDF417 standard requires, the component uses the standard minimum.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="500px" Height="250px" XDimension="2" QuietZone="10" Value="SYNCFUSION"></SfPdf417Generator>
```
{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_15?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

### Margin Customization

The [Margin](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_Margin) property specifies the space that is left around the barcode, outside the quiet zone. It accepts a `Pdf417Margin` object with these properties:

| Property | Description | Default Value |
|----------|-------------|---|
| `Left` | Space from the left side | 0 |
| `Right` | Space from the right side | 0 |
| `Top` | Space from the top side | 0 |
| `Bottom` | Space from the bottom side | 0 |

All properties accept double values that represent pixels.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px" Height="200px" Value="SYNCFUSION">
    <Pdf417Margin Left="20" Top="20" Right="20" Bottom="20"></Pdf417Margin>
</SfPdf417Generator>
```
{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_16?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

### Display Text Customization

The [DisplayText](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.BarcodeGenerator.SfPdf417Generator.html#Syncfusion_Blazor_BarcodeGenerator_SfPdf417Generator_DisplayText) property shows a line of text with the barcode. The `Pdf417GeneratorDisplayText` component provides the text options. The display text is hidden by default.

#### Text Content

The `Text` property sets the text to show. If you leave it empty, the barcode `Value` is shown. If the text is wider than the symbol area, it is truncated with an ellipsis.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px" Height="220px" Value="SYNCFUSION">
    <Pdf417GeneratorDisplayText Visibility="true" Text="Shipping Label"></Pdf417GeneratorDisplayText>
</SfPdf417Generator>
```
{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_17?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

#### Text Visibility

The `Visibility` property shows or hides the display text. Set it to `true` to show the text.

#### Font Configuration

The `FontFamily` property sets the font of the display text, and the `FontSize` property sets its size in pixels. The text uses the `ForeColor` of the barcode.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px" Height="220px" Value="SYNCFUSION">
    <Pdf417GeneratorDisplayText Visibility="true" Text="Shipping Label" FontFamily="Arial" FontSize="18"></Pdf417GeneratorDisplayText>
</SfPdf417Generator>
```
{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_18?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

#### Text Alignment

The `Alignment` property sets the horizontal alignment of the text. It accepts `Left`, `Center`, or `Right`. The default value is `Center`.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px" Height="220px" Value="SYNCFUSION">
    <Pdf417GeneratorDisplayText Visibility="true" Text="Shipping Label" Alignment="Alignment.Left"></Pdf417GeneratorDisplayText>
</SfPdf417Generator>
```
{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_19?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

#### Text Position

The `Position` property sets the position of the text relative to the barcode. It accepts `Top` or `Bottom`. The default value is `Bottom`.

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px" Height="220px" Value="SYNCFUSION">
    <Pdf417GeneratorDisplayText Visibility="true" Text="Shipping Label" Position="TextPosition.Top"></Pdf417GeneratorDisplayText>
</SfPdf417Generator>
```
{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_20?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

#### Text Margin

The `Margin` property sets the space around the text. It accepts a `Pdf417TextMargin` object with these properties:

| Property | Description | Default Value |
|----------|-------------|---|
| `Left` | Space from the left side | 0 |
| `Right` | Space from the right side | 0 |
| `Top` | Space from the top side | 0 |
| `Bottom` | Space from the bottom side | 0 |

```cshtml
@using Syncfusion.Blazor.BarcodeGenerator

<SfPdf417Generator Width="400px" Height="220px" Value="SYNCFUSION">
    <Pdf417GeneratorDisplayText Visibility="true" Text="Shipping Label">
        <Pdf417TextMargin Left="0" Top="10" Right="0" Bottom="10"></Pdf417TextMargin>
    </Pdf417GeneratorDisplayText>
</SfPdf417Generator>
```
{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_21?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

## Export

The `SfPdf417Generator` component supports the same export methods as the other barcode generators. Use the `Export` method to save the barcode as an image file, and the `ExportAsBase64Image` method to get the image as a Base64 string. The supported types are `PNG` and `JPEG`. For Macro PDF417, the exported image contains every symbol of the set. For more details, see [Export](https://blazor.syncfusion.com/documentation/barcode-generator/export).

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
{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_22?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

## Dynamic Property Updates

The barcode refreshes when you change a property at runtime. Changes to the value, type, encoding mode, error correction level, rows, columns, or Macro PDF417 segments regenerate the symbol. Changes to size, margin, quiet zone, module width, row height, colors, or display text redraw the existing symbol without encoding it again. If an update is not valid, the previous valid barcode stays visible.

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
{% previewsample "https://blazorplayground.syncfusion.com/embed/PDF417_DUMMY_23?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

## API Reference

### SfPdf417Generator Properties

| Property | Type | Default | Description |
|---|---|---|---|
| `Value` | `string` | `""` | The data to encode. For Macro PDF417, the complete value that is split between the symbols. |
| `Type` | `Pdf417Type` | `Standard` | The barcode type: `Standard`, `Compact`, `Micro`, or `Macro`. |
| `EncodingMode` | `Pdf417EncodingMode` | `Auto` | The compaction mode: `Auto`, `Text`, `Numeric`, or `Byte`. |
| `ErrorCorrectionLevel` | `Pdf417ErrorCorrectionLevel` | `Auto` | The error correction level. Not used by Micro PDF417. |
| `Rows` | `int` | `0` | Number of rows. `0` is automatic. |
| `Columns` | `int` | `0` | Number of data columns. `0` is automatic. |
| `XDimension` | `double` | `0` | Module width in CSS pixels. `0` fits the symbol to the component. |
| `QuietZone` | `int` | `2` | Quiet zone in modules, from 0 to 30. |
| `RowHeightIndex` | `int` | `0` | Row height in module widths. `0` is automatic. |
| `Width` | `string` | `100%` | Width of the component. |
| `Height` | `string` | `100%` | Height of the component. |
| `ForeColor` | `string` | `black` | Color of the bars and display text. |
| `BackgroundColor` | `string` | `white` | Color of the background, margin, and quiet zone. |
| `Margin` | `Pdf417Margin` | `0` on all sides | Space around the barcode, in pixels. |
| `DisplayText` | `Pdf417GeneratorDisplayText` | Hidden | Display text settings. |
| `ChildContent` | `RenderFragment` | `null` | Hosts the margin, display text, and Macro PDF417 child components. |

### SfPdf417Generator Events and Methods

| Member | Description |
|---|---|
| `OnValidationFailed` | Raised when the value or a property is not valid. Provides `ValidationFailedEventArgs`. |
| `Export(string fileName, BarcodeExportType type)` | Saves the barcode as an image file. |
| `ExportAsBase64Image(BarcodeExportType type)` | Returns the barcode as a Base64 image string. |

### Enums

| Enum | Values |
|---|---|
| `Pdf417Type` | `Standard`, `Compact`, `Micro`, `Macro` |
| `Pdf417EncodingMode` | `Auto`, `Text`, `Numeric`, `Byte` |
| `Pdf417ErrorCorrectionLevel` | `Auto`, `Level0`, `Level1`, `Level2`, `Level3`, `Level4`, `Level5`, `Level6`, `Level7`, `Level8` |

### Child Components

| Component | Description |
|---|---|
| `Pdf417Margin` | Margin around the barcode. |
| `Pdf417GeneratorDisplayText` | Display text, with the `Text`, `Visibility`, `FontFamily`, `FontSize`, `Alignment`, and `Position` properties. |
| `Pdf417TextMargin` | Margin around the display text. Child of `Pdf417GeneratorDisplayText`. |
| `MacroPdf417Settings` | Hosts the Macro PDF417 segments. Valid only for `Type="Pdf417Type.Macro"`. |
| `MacroSegment` | One symbol of a Macro PDF417 set, with the `FileId`, `SegmentIndex`, and `LastSegment` properties. |
