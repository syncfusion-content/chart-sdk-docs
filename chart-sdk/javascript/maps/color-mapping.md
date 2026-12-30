---
layout: post
title: Color mapping in JavaScript Maps | Syncfusion
description: Apply range, equal, or desaturation color mapping in JavaScript Maps to differentiate shape regions based on their underlying data values.
platform: chart-sdk
control: Color mapping 
documentation: ug
domainurl: https://help.syncfusion.com/chart-sdk
appliesto: UI Component Suite, Chart SDK
---

# Color mapping in JavaScript Maps

Color mapping customizes shape colors based on data values. It supports three primary types: range, equal, and desaturation. To apply color mapping, bind data to the [`dataSource`](https://ej2.syncfusion.com/javascript/documentation/api/maps/layersettingsmodel#datasource) property of [`layerSettings`](https://ej2.syncfusion.com/javascript/documentation/api/maps/layersettingsmodel) and set the [`colorValuePath`](https://ej2.syncfusion.com/javascript/documentation/api/maps/shapesettingsmodel#colorvaluepath) property in [`shapeSettings`](https://ej2.syncfusion.com/javascript/documentation/api/maps/shapesettingsmodel) to specify which field controls the color value.

## Range color mapping

Range color mapping assigns colors to shapes based on numeric value ranges. Use the [`from`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel#from) and [`to`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel#to) properties in [`colorMapping`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel) to define the ranges and their corresponding colors.

```ts
export var Population_Density = [
    ...
    {
        'code': 'AE',
        'value': 90,
        'name': 'United Arab Emirates',
        'population': 8264070,
        'density': 99
    },
    {
        'code': 'GB',
        'value': 257,
        'name': 'United Kingdom',
        'population': 62041708,
        'density': 255
    },
    {
        'code': 'US',
        'value': 34,
        'name': 'United States',
        'population': 325020000,
        'density': 33
    }
    ...
    ];
```

Set the **Population_Density** data as the [`dataSource`](https://ej2.syncfusion.com/javascript/documentation/api/maps/layersettingsmodel#datasource) property of [`layerSettings`](https://ej2.syncfusion.com/javascript/documentation/api/maps/layersettingsmodel) and set the [`colorValuePath`](https://ej2.syncfusion.com/javascript/documentation/api/maps/shapesettingsmodel#colorvaluepath) property of [`shapeSettings`](https://ej2.syncfusion.com/javascript/documentation/api/maps/shapesettingsmodel) to **density**. Create color mappings by specifying [`from`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel#from) and [`to`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel#to) value ranges in [`colorMapping`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel).

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/maps/default-map-cs42/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/maps/default-map-cs42/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/maps/default-map-cs42" %}

## Equal color mapping

Equal color mapping assigns colors to shapes when a data value matches a specified [`value`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel#value) property in [`colorMapping`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel). This approach is useful for categorical or discrete data. The following example demonstrates equal color mapping with the **unCountries** dataset, which categorizes UN Security Council members as permanent or non-permanent.

```ts
export var unCountries: object[] = [
{ Country: 'China', Membership: 'Permanent' },
{ Country: 'France', Membership: 'Permanent' },
{ Country: 'Russia', Membership: 'Permanent' },
{ Country: 'United Kingdom', Membership: 'Permanent' },
{ Country: 'United States', Membership: 'Permanent' },
{ Country: 'Bolivia', Membership: 'Non-Permanent' },
{ Country: 'Eq. Guinea', Membership: 'Non-Permanent' },
{ Country: 'Ethiopia', Membership: 'Non-Permanent' },
{ Country: "Côte d'Ivoire", Membership: 'Permanent' },
{ Country: 'Kazakhstan', Membership: 'Non-Permanent' },
{ Country: 'Kuwait', Membership: 'Non-Permanent' },
{ Country: 'Netherlands', Membership: 'Non-Permanent' },
{ Country: 'Peru', Membership: 'Non-Permanent' },
{ Country: 'Poland', Membership: 'Non-Permanent' },
{ Country: 'Sweden', Membership: 'Non-Permanent' },
];
```

Set **unCountries** as the [`dataSource`](https://ej2.syncfusion.com/javascript/documentation/api/maps/layersettingsmodel#datasource) and  set the [`colorValuePath`](https://ej2.syncfusion.com/javascript/documentation/api/maps/shapesettingsmodel#colorvaluepath) property of [`shapeSettings`](https://ej2.syncfusion.com/javascript/documentation/api/maps/shapesettingsmodel) to **Membership**. In [`colorMapping`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel), specify [`value`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel#value) entries for **Permanent** and **Non-Permanent**, each with an assigned color. When a shape's field value matches a [`value`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel#value) entry, the corresponding color is applied.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/maps/default-map-cs43/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/maps/default-map-cs43/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/maps/default-map-cs43" %}

## Desaturation color mapping

Desaturation color mapping varies opacity across a numeric range, similar to range color mapping. The [`minOpacity`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel#minopacity) and [`maxOpacity`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel#maxopacity) properties in [`colorMapping`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel) control the opacity gradient.

The following example shows how to apply desaturation color mapping to the shapes with the data source  **Population_Density** that is available in the [Range color mapping](#range-color-mapping) section. Bind the **Population_Density** data to the [`dataSource`](https://ej2.syncfusion.com/javascript/documentation/api/maps/layersettingsmodel#datasource) property of [`layerSettings`](https://ej2.syncfusion.com/javascript/documentation/api/maps/layersettingsmodel) and set the [`colorValuePath`](https://ej2.syncfusion.com/javascript/documentation/api/maps/shapesettingsmodel#colorvaluepath) property of [`shapeSettings`](https://ej2.syncfusion.com/javascript/documentation/api/maps/shapesettingsmodel) as **density**. The range values can be set using the [`from`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel#from) and [`to`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel#to) properties of [`colorMapping`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel).

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/maps/default-map-cs44/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/maps/default-map-cs44/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/maps/default-map-cs44" %}

## Multiple colors for a single shape

Multiple colors create a gradient effect across a range. Use the [`color`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel#color) property in [`colorMapping`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel) to specify multiple color stops for a smooth gradient transition.

The following example demonstrates how to use multiple colors in color mapping with the data source  **Population_Density** that is available in the [Range color mapping](#range-color-mapping) section. Bind the **Population_Density** data to the [`dataSource`](https://ej2.syncfusion.com/javascript/documentation/api/maps/layersettingsmodel#datasource) property of [`layerSettings`](https://ej2.syncfusion.com/javascript/documentation/api/maps/layersettingsmodel) and set the [`colorValuePath`](https://ej2.syncfusion.com/javascript/documentation/api/maps/shapesettingsmodel#colorvaluepath) property of [`shapeSettings`](https://ej2.syncfusion.com/javascript/documentation/api/maps/shapesettingsmodel) as **density**. The range values can be set using the [`from`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel#from) and [`to`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel#to) properties of [`colorMapping`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel).

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/maps/default-map-cs45/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/maps/default-map-cs45/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/maps/default-map-cs45" %}

## Color for items excluded from color mapping

Color mapping can be applied to the shapes in the Maps which does not match color mapping criteria such as range or equal values using the [`color`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel#color) property of [`colorMapping`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel).

The following example shows how to set the color for items excluded from the color mapping with the data source **Population_Density** that is available in the [Range color mapping](#range-color-mapping) section. In the following example, color mapping is added for the ranges from 0 to 200. If there are any records in the data source that are outside of this range, the color mapping will not be applied. To apply the color for these excluded items, set the [`color`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel#color) property alone in the [`colorMapping`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel).

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/maps/default-map-cs46/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/maps/default-map-cs46/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/maps/default-map-cs46" %}

## Color mapping for bubbles

Range, equal, and desaturation color mapping apply to bubble layers as well. Configure bubble color mapping by setting the [`dataSource`](https://ej2.syncfusion.com/javascript/documentation/api/maps/bubblesettingsmodel#datasource) property of [`bubbleSettings`](https://ej2.syncfusion.com/javascript/documentation/api/maps/bubblesettingsmodel) and specifying the [`colorValuePath`](https://ej2.syncfusion.com/javascript/documentation/api/maps/bubblesettingsmodel#colorvaluepath) field. Apply [`colorMapping`](https://ej2.syncfusion.com/javascript/documentation/api/maps/colormappingsettingsmodel) within [`bubbleSettings`](https://ej2.syncfusion.com/javascript/documentation/api/maps/bubblesettingsmodel) to control bubble colors. Gradient and fallback colors work identically for bubbles as for shapes.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/chart-sdk/javascript/maps/default-map-cs47/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/javascript/maps/default-map-cs47/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/javascript/maps/default-map-cs47" %}