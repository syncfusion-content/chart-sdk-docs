---
layout: post
title: DotCode Generator in React Barcode control | Syncfusion®
description: Learn here all about DotCode Generator in Syncfusion® React Barcode control of Syncfusion Essential® JS 2 and more.
platform: chart-sdk
control: Dotcodegenerator
documentation: ug
domainurl: https://help.syncfusion.com/chart-sdk
---

# DotCode Generator in React Barcode control

## DotCode

DotCode is a two-dimensional barcode that represents data using circular dots arranged in a checkerboard pattern. Its compact, variable-size symbol is designed for applications such as product identification, packaging, logistics, and high-speed industrial printing. DotCode supports error correction and can encode text, including Unicode characters.

The generator calculates the number of rows and columns automatically by default. You can also specify the number of columns to control the symbol layout.

## Getting Started

The following example adds a DotCode generator and sets its [`value`](https://ej2.syncfusion.com/react/documentation/api/dotcode-generator/index-default#value), [`width`](https://ej2.syncfusion.com/react/documentation/api/dotcode-generator/index-default#width), and [`height`](https://ej2.syncfusion.com/react/documentation/api/dotcode-generator/index-default#height) properties.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs1/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs1/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs1" %}

## Customizing the DotCode color

Use the [`foreColor`](https://ej2.syncfusion.com/react/documentation/api/dotcode-generator/index-default#forecolor) property to set the dot color and [`backgroundColor`](https://ej2.syncfusion.com/react/documentation/api/dotcode-generator/index-default#backgroundcolor) to set the background color.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs2/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs2/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs2/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs2" %}

Use a high-contrast color combination to help barcode scanners read the symbol reliably.

## Customizing DotCode dimensions

Set **width** and **height** to control the barcode generator's rendering area. The symbol is scaled to fit the available space while preserving a quiet zone of three dot spacings on each side.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs3/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs3/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs3/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs3" %}

## Specifying the number of columns

By default, the generator automatically determines the symbol dimensions. Set [`columns`](https://ej2.syncfusion.com/react/documentation/api/dotcode-generator/index-default#columns) to an integer from **5** to **200** to specify the number of columns. The generator chooses the number of rows to fit the data. DotCode requires the total number of rows and columns to be an odd number.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs4/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs4/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs4/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs4" %}

Set **columns** to **0** to use automatic sizing. If the selected columns cannot accommodate the value, or the data exceeds the symbol capacity, the [`invalid`](https://ej2.syncfusion.com/react/documentation/api/dotcode-generator/index-default#invalid) event is triggered.

## GS1 DotCode

Enable GS1 mode with [`enableGS1`](https://ej2.syncfusion.com/react/documentation/api/dotcode-generator/index-default#enablegs1). Supply GS1 data in parenthesized Application Identifier (AI) notation. The generator validates the AIs and their values, and inserts the required FNC1 separators for variable-length fields. When [`displayText.text`](https://ej2.syncfusion.com/react/documentation/api/dotcode-generator/index-default#displaytext) is not set, the human-readable text is shown with the AIs in parentheses.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs5/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs5/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs5/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs5" %}

## Customizing the display text and margins

Use **displayText** to show and customize text with the symbol. Set [`margin`](https://ej2.syncfusion.com/react/documentation/api/dotcode-generator/index-default#margin) to add space around the DotCode. The required quiet zone is rendered separately from these margins.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs6/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs6/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs6/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs6" %}

## Rendering modes

The [`mode`](https://ej2.syncfusion.com/react/documentation/api/dotcode-generator/index-default#mode) property controls how the symbol is rendered:

| Mode | Description |
|---|---|
| `SVG` | Renders the barcode as SVG elements. This is the default mode. |
| `Canvas` | Renders the barcode on an HTML canvas. |

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs7/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs7/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs7/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs7" %}

## Handling invalid input

The **invalid** event is triggered when the value is empty, the column count is invalid, the value exceeds the symbol capacity, the rendering area is too small, or GS1 data fails validation. The event arguments provide a localized `message` describing the error.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs8/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs8/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs8/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs8" %}

## Exporting the DotCode

Use [`exportImage`](https://ej2.syncfusion.com/react/documentation/api/dotcode-generator/index-default#exportimage) to download the barcode as an image, or [`exportAsBase64Image`](https://ej2.syncfusion.com/react/documentation/api/dotcode-generator/index-default#exportasbase64image) to get its image data as a Base64 string.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs9/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs9/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs9/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/react/barcode-generator/dotcodegenerator/dotcode-cs9" %}
