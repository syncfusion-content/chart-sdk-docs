---
layout: post
title: Navigation line in TypeScript Maps | Syncfusion
description: Draw curved navigation lines between two locations on a TypeScript Maps to represent flight routes, sea paths, or other connecting journeys.
platform: chart-sdk
control: Navigation line 
documentation: ug
domainurl: https://help.syncfusion.com/chart-sdk
appliesto: UI Component Suite, Chart SDK
---

# Navigation line in TypeScript Maps

Navigation lines are curved paths used to denote the route between two locations on the Maps. This feature is commonly used to draw flight routes, sea routes, or any path connecting two geographic points. Navigation lines are enabled by setting the [`visible`](https://ej2.syncfusion.com/documentation/api/maps/navigationlinesettingsmodel#visible) property of the [`navigationLineSettings`](https://ej2.syncfusion.com/documentation/api/maps/navigationlinesettingsmodel) to **true**. To render the navigation line in Maps, **NavigationLine** Module must be injected into the Maps using the **Maps.Inject(NavigationLine)** method.

```ts
import { Maps, NavigationLine } from '@syncfusion/ej2-maps';
Maps.Inject(NavigationLine);
let map: Maps = new Maps({ });
```

## Customization

The following properties are available in [`navigationLineSettings`](https://ej2.syncfusion.com/documentation/api/maps/navigationlinesettingsmodel) to customize the navigation line of the Maps component.

* [`color`](https://ej2.syncfusion.com/documentation/api/maps/navigationlinesettingsmodel#color) - To apply the color for navigation lines in Maps.
* [`dashArray`](https://ej2.syncfusion.com/documentation/api/maps/navigationlinesettingsmodel#dasharray) - To define the pattern of dashes and gaps that is applied to the outline of the navigation lines.
* [`width`](https://ej2.syncfusion.com/documentation/api/maps/navigationlinesettingsmodel#width) - To customize the width of the navigation lines.
* [`angle`](https://ej2.syncfusion.com/documentation/api/maps/navigationlinesettingsmodel#angle) - To customize the angle of the navigation lines.
* [`highlightSettings`](https://ej2.syncfusion.com/documentation/api/maps/navigationlinesettingsmodel#highlightsettings) - To customize the highlight settings of the navigation line.
* [`selectionSettings`](https://ej2.syncfusion.com/documentation/api/maps/navigationlinesettingsmodel#selectionsettings) - To customize the selection settings of the navigation line.

To draw a navigation line between two cities on the world map, the [`latitude`](https://ej2.syncfusion.com/documentation/api/maps/navigationlinesettingsmodel#latitude) and [`longitude`](https://ej2.syncfusion.com/documentation/api/maps/navigationlinesettingsmodel#longitude) properties are used to specify the start and end points of the navigation line.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs206/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs206/index.html %}
{% endhighlight %}
{% endtabs %}
          
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/maps/default-map-cs206" %}

## Enabling the arrows

To enable the arrow in the navigation line, set the [`showArrow`](https://ej2.syncfusion.com/documentation/api/maps/arrowmodel#showarrow) property of [`arrowSettings`](https://ej2.syncfusion.com/documentation/api/maps/navigationlinesettingsmodel#arrowsettings) to **true**. The following properties are available in [`arrowSettings`](https://ej2.syncfusion.com/documentation/api/maps/navigationlinesettingsmodel#arrowsettings) to customize the arrow in the navigation line.

* [`color`](https://ej2.syncfusion.com/documentation/api/maps/arrowmodel#color) - To apply the color for the arrow in the navigation line.
* [`offset`](https://ej2.syncfusion.com/documentation/api/maps/arrowmodel#offset) - To customize the offset position of the arrow in the navigation line.
* [`position`](https://ej2.syncfusion.com/documentation/api/maps/arrowmodel#position) - To customize the position of the arrow in the navigation line. The possible values are **Start** and **End**.
* [`size`](https://ej2.syncfusion.com/documentation/api/maps/arrowmodel#size) - To customize the size of the arrow in pixels.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs207/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs207/index.html %}
{% endhighlight %}
{% endtabs %}
          
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/maps/default-map-cs207" %}