---
layout: post
title: DotCode Generator in TypeScript Barcode control | Syncfusion®
description: Learn here all about DotCode Generator in Syncfusion® TypeScript Barcode control of Syncfusion Essential® JS 2 and more.
platform: chart-sdk
control: Dotcodegenerator
documentation: ug
domainurl: https://help.syncfusion.com/chart-sdk
---

# DotCode Generator in TypeScript Barcode control

## DotCode

DotCode is a two-dimensional barcode that represents data using circular dots arranged in a checkerboard pattern. Its compact, variable-size symbol is designed for applications such as product identification, packaging, logistics, and high-speed industrial printing. DotCode supports error correction and can encode text, including Unicode characters.

The generator calculates the number of rows and columns automatically by default. You can also specify the number of columns to control the symbol layout.

## Getting Started

The following example adds a DotCode generator configured with a value and dimensions to the page:

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator-cs1/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator/dotcode-cs1" %}

## Customizing the DotCode color

Use the `foreColor` property to set the dot color and `backgroundColor` to set the background color.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator-cs2/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator-cs2/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator/dotcode-cs2" %}

Use a high-contrast color combination to help barcode scanners read the symbol reliably.

## Customizing DotCode dimensions

Set the `width` and `height` properties to control the barcode generator's rendering area. The symbol is scaled to fit the available space while preserving a quiet zone of three dot spacings on each side.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator-cs3/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator-cs3/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator/dotcode-cs3" %}

## Specifying the number of columns

By default, the generator automatically determines the symbol dimensions. Set `columns` to an integer from **5** to **200** to specify the number of columns. The generator chooses the number of rows to fit the data. DotCode requires the total number of rows and columns to be an odd number.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator-cs4/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator-cs4/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator/dotcode-cs4" %}

Set **columns** to **0** to use automatic sizing. If the selected columns cannot accommodate the value, or the data exceeds the symbol capacity, the `invalid` event is triggered.

## GS1 DotCode

Enable GS1 mode with `enableGS1`. Supply GS1 data in parenthesized Application Identifier (AI) notation. The generator validates the AIs and their values, and inserts the required FNC1 separators for variable-length fields. When `displayText.text` is not set, the human-readable text is shown with the AIs in parentheses.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator-cs5/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator-cs5/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator/dotcode-cs5" %}

## Customizing the display text and margins

Use `displayText` to show and customize text with the symbol. Set `margin` to add space around the DotCode. The required quiet zone is rendered separately from these margins.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator-cs6/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator-cs6/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator/dotcode-cs6" %}

## Rendering modes

The `mode` property controls how the symbol is rendered:

| Mode | Description |
|---|---|
| `SVG` | Renders the barcode as SVG elements. This is the default mode. |
| `Canvas` | Renders the barcode on an HTML canvas. |

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator-cs7/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator-cs7/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator/dotcode-cs7" %}

## Handling invalid input

The `invalid` event is triggered when the value is empty, the column count is invalid, the value exceeds the symbol capacity, the rendering area is too small, or GS1 data fails validation. The event arguments provide a localized `message` describing the error.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator-cs8/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator-cs8/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator/dotcode-cs8" %}

## Exporting the DotCode

Use `exportImage` to download the barcode as an image, or `exportAsBase64Image` to get its image data as a Base64 string.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator-cs9/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator-cs9/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/barcode-generator/dotcodegenerator/dotcode-cs9" %}
