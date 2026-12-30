---
layout: post
title: User interactions in TypeScript Maps | Syncfusion
description: Enable zooming, panning, single and double click, highlight, and selection in TypeScript Maps to give users rich ways to interact with elements.
platform: chart-sdk
control: User interactions 
documentation: ug
domainurl: https://help.syncfusion.com/chart-sdk
appliesto: UI Component Suite, Chart SDK
---

# User interactions in TypeScript Maps

Zooming, panning, single and double click, highlight and selection are all options that allow for effective interaction with Map elements.

## Zooming

The zooming feature is used to zoom in and out of Maps to show in-depth information. It is controlled by the [`zoomFactor`](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel#zoomfactor) property of the [`zoomSettings`](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel) of the Maps. The [`zoomFactor`](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel#zoomfactor) increases or decreases dynamically based on zoom in and out interactions.

### Enable zooming

Zooming of Maps is enabled by setting the [`enable`](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel#enable) property of [`zoomSettings`](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel) to **true**. To enable Zooming in Maps, the **Zoom** module must be injected into Maps using **Maps.Inject(Zoom)** method. The following code snippet demonstrates injecting the Zoom module into the Maps component.

```ts
import { Maps, Zoom } from '@syncfusion/ej2-maps';
Maps.Inject(Zoom);
let map: Maps = new Maps({ });
```

### Enable panning

To enable the panning feature, set the [`enablePanning`](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel#enablepanning) property of [`zoomSettings`](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel) to **true**.

```ts
import { world_map } from './world-map.ts';
import { Maps, Zoom } from '@syncfusion/ej2-maps';
Maps.Inject(Zoom);
let map: Maps = new Maps({
    layers: [{
        shapeData: world_map,
    }],
    zoomSettings:{
        enable:true,
        enablePanning:true
    }
});
map.appendTo('#element');

```

### Various type of zooming

Zooming can be performed in following types:

<b>Zooming toolbar</b>

By default, the toolbar is rendered with **zoom-in**, **zoom-out**, and **reset** options when it is set to **true** in the [`enable`](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel#enable) property of [`zoomSettings`](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel).

The following options are available in the toolbar.

1. Zoom - Provides rectangular zoom support.
2. ZoomIn - Zoom in the Maps.
3. ZoomOut - Zoom out the Maps.
4. Pan - Switches to panning if rectangular zoom is activated.
5. Reset - Restores the Maps to the default view.

```ts
import { usmap } from 'usa.ts';
import { Maps, Zoom } from '@syncfusion/ej2-maps';
Maps.Inject(Zoom);
let map: Maps = new Maps({
    zoomSettings: {
        enable: true,
        toolbarSettings: {
           buttonSettings: {
              toolbarItems: ['Zoom', 'ZoomIn', 'ZoomOut', 'Pan', 'Reset'],
           }
        }
    },
    layers: [{
        shapeData: usmap,
    }]
});
map.appendTo('#element');
```

<b>Pinch zooming</b>

To enable or disable the pinch zooming, use the [`pinchZooming`](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel#pinchzooming) property in [`zoomSettings`](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel).

```ts
import { usmap } from 'usa.ts';
import { Maps, Zoom } from '@syncfusion/ej2-maps';
Maps.Inject(Zoom);
let map: Maps = new Maps({
    zoomSettings: {
        enable: true,
        pinchZooming: true
    },
    layers: [{
        shapeData: usmap,
    }]
});
map.appendTo('#element');
```

<b>Single-click zooming</b>

To enable or disable the single-click zooming, use the [`zoomOnClick`](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel#zoomonclick) property in [`zoomSettings`](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel).

```ts
import { usmap } from 'usa.ts';
import { Maps, Zoom } from '@syncfusion/ej2-maps';
Maps.Inject(Zoom);
let map: Maps = new Maps({
    zoomSettings: {
        enable: true,
        zoomOnClick: true
    },
    layers: [{
        shapeData: usmap,
    }]
});
map.appendTo('#element');
```

<b>Double-click zooming</b>

To enable or disable the double-click zooming, use the [`doubleClickZoom`](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel#doubleclickzoom) property in [`zoomSettings`](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel).

```ts
import { usmap } from 'usa.ts';
import { Maps, Zoom } from '@syncfusion/ej2-maps';
Maps.Inject(Zoom);
let map: Maps = new Maps({
    zoomSettings: {
        enable: true,
        doubleClickZoom: true
    },
    layers: [{
        shapeData: usmap,
    }]
});
map.appendTo('#element');
```

<b>Mouse wheel zooming</b>

To enable or disable mouse wheel zooming, use the [`mouseWheelZoom`](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel#mousewheelzoom) property in [`zoomSettings`](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel).

```ts
import { usmap } from 'usa.ts';
import { Maps, Zoom } from '@syncfusion/ej2-maps';
Maps.Inject(Zoom);
let map: Maps = new Maps({
    zoomSettings: {
        enable: true,
        mouseWheelZoom: true
    },
    layers: [{
        shapeData: usmap,
    }]
});
map.appendTo('#element');
```

<b>Selection zooming</b>

To enable or disable selection zooming, use the [`enableSelectionZooming`](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel#enableselectionzooming) property in [`zoomSettings`](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel). The [`enablePanning`](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel#enablepanning) property must be set to **false** to enable the selection zooming in Maps.

```ts
import { usmap } from 'usa.ts';
import { Maps, Zoom } from '@syncfusion/ej2-maps';
Maps.Inject(Zoom);
let map: Maps = new Maps({
    zoomSettings: {
        enable: true,
        enableSelectionZooming: true,
        enablePanning: false
    },
    layers: [{
        shapeData: usmap,
    }]
});
map.appendTo('#element');
```

### Minimum and maximum zooming

The zooming range can be adjusted using the [`minZoom`](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel#minzoom) and [`maxZoom`](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel#maxzoom) properties in [`zoomSettings`](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel). The minZoom value is set to **1** by default, and the maxZoom value is set to **10**.

```ts
import { usmap } from 'usa.ts';
import { Maps, Zoom } from '@syncfusion/ej2-maps';
Maps.Inject(Zoom);
let map: Maps = new Maps({
    zoomSettings: {
        enable: true,
        minZoom: 2,
        maxZoom: 12
    },
    layers: [{
        shapeData: usmap,
    }]
});
map.appendTo('#element');
```

### Zooming with animation

To zoom in or zoom out the Maps with animation, use the [`animationDuration`](https://ej2.syncfusion.com/documentation/api/maps/layersettingsmodel#animationduration) property in [`layers`](https://ej2.syncfusion.com/documentation/api/maps/layersettingsmodel).

```ts
import { usmap } from 'usa.ts';
import { Maps, Zoom } from '@syncfusion/ej2-maps';
Maps.Inject(Zoom);
let map: Maps = new Maps({
    zoomSettings: {
        enable: true,
    },
    layers: [{
        shapeData: usmap,
        animationDuration: 500
    }]
});
map.appendTo('#element');
```

### Customizing the zoom toolbar

The zoom toolbar can be customized by using the [toolbarSettings](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel#toolbarsettings) option in the [zoomSettings](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel). The following properties can be used to customize the zoom toolbar.

* [backgroundColor](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbarsettingsmodel#backgroundcolor) - It is used to customize the background color of the zoom toolbar.
* [borderOpacity](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbarsettingsmodel#borderopacity) - It is used to customize the opacity of the border of the zoom toolbar.
* [borderWidth](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbarsettingsmodel#borderwidth) - It is used to customize the thickness of the border of the zoom toolbar.
* [borderColor](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbarsettingsmodel#bordercolor) - It is used to customize the color of the border of the zoom toolbar.
* [horizontalAlignment](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbarsettingsmodel#horizontalalignment) - It is used to position the zoom toolbar in near, far, and center positions to customize its horizontal placement.
* [verticalAlignment](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbarsettingsmodel#verticalalignment) - It is used to position the zoom toolbar in near, far, and center positions to customize its vertical placement.
* [orientation](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbarsettingsmodel#orientation) - It is used to change the orientation (horizontal/vertical) of the zoom toolbar.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs212/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs212/index.html %}
{% endhighlight %}
{% endtabs %}
          
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/maps/default-map-cs212" %}

<!-- markdownlint-disable MD036 -->
**Customizing the buttons in the zoom toolbar**

The appearance of the buttons in the zoom toolbar can be customized by using the [buttonSettings](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbarsettingsmodel#buttonsettings) option in the [toolbarSettings](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel#toolbarsettings) of the [zoomSettings](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel) property. The following properties can be used to customize the zoom toolbar buttons.

* [fill](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbarbuttonsettingsmodel#fill) - It is used to set the background color of the buttons.
* [color](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbarbuttonsettingsmodel#color) - It is used to customize the color of the icons inside the button.
* [borderOpacity](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbarbuttonsettingsmodel#borderopacity) - It is used to set the opacity of the border of the zoom toolbar buttons.
* [borderWidth](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbarbuttonsettingsmodel#borderwidth) - It is used to set the thickness of the border of the zoom toolbar buttons.
* [borderColor](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbarbuttonsettingsmodel#bordercolor) - It is used to set the color of the border of the zoom toolbar buttons.
* [radius](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbarbuttonsettingsmodel#radius) - It is used to set the size of the button.
* [selectionColor](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbarbuttonsettingsmodel#selectioncolor) - It is used to set the color of the icons inside the button when selection is performed.
* [highlightColor](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbarbuttonsettingsmodel#highlightcolor) - It is used to change the color of the button when the mouse is hovered over it.
* [padding](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbarbuttonsettingsmodel#padding) - It is used to change the padding space between each button.
* [opacity](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbarbuttonsettingsmodel#opacity) - It is used to change the opacity of the button.
* [toolbarItems](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbarbuttonsettingsmodel#toolbaritems) - It is used to change the items that should be displayed in the zoom toolbar. By default, zoom-in, zoom-out, and reset buttons will be available. Other options include selection zoom and panning.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs213/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs213/index.html %}
{% endhighlight %}
{% endtabs %}
          
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/maps/default-map-cs213" %}

<!-- markdownlint-disable MD036 -->
**Customizing the tooltip of the zoom toolbar**

The appearance of the tooltip of the zoom toolbar can be customized by using the [tooltipSettings](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbarsettingsmodel#tooltipsettings) option in the [toolbarSettings](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel#toolbarsettings) of the [zoomSettings](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel) property. The following properties are available to customize the zoom toolbar tooltip.

* [visible](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbartooltipsettingsmodel#visible) - Enables or disables the tooltip of the zoom toolbar.
* [fill](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbartooltipsettingsmodel#fill) - It is used to change the background color of the tooltip of the zoom toolbar.
* [borderOpacity](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbartooltipsettingsmodel#borderopacity) - It is used to change the opacity of the border of the zoom toolbar's tooltip.
* [borderWidth](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbartooltipsettingsmodel#borderwidth) - It is used to change the thickness of the border of the zoom toolbar's tooltip.
* [borderColor](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbartooltipsettingsmodel#bordercolor) - It is used to change the color of the border of the zoom toolbar's tooltip.
* [fontColor](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbartooltipsettingsmodel#fontcolor) - It is used to change the color of the text in the tooltip of the zoom toolbar.
* [fontFamily](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbartooltipsettingsmodel#fontfamily) - It is used to change the font family of the text in the tooltip of the zoom toolbar.
* [fontStyle](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbartooltipsettingsmodel#fontstyle) - It is used to change the font style of the text in the tooltip of the zoom toolbar.
* [fontWeight](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbartooltipsettingsmodel#fontweight) - It is used to change the font weight of the text in the tooltip of the zoom toolbar.
* [fontSize](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbartooltipsettingsmodel#fontsize) - It is used to change the size of the text in the tooltip of the zoom toolbar.
* [fontOpacity](https://ej2.syncfusion.com/documentation/api/maps/zoomtoolbartooltipsettingsmodel#fontopacity) - It is used to change the opacity of the text in the tooltip of the zoom toolbar.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs214/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs214/index.html %}
{% endhighlight %}
{% endtabs %}
          
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/maps/default-map-cs214" %}

### Zooming using center position

The center position zooming can be achieved by using the [`centerPosition`](https://ej2.syncfusion.com/documentation/api/maps/centerposition) and [`zoomFactor`](https://ej2.syncfusion.com/documentation/api/maps/zoomsettingsmodel#zoomfactor) properties as mentioned in the following example. The center position is used to configure the zoom level of Maps, and the zoom factor is used to specify the center position where the Maps should be displayed.

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs30/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs30/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/maps/default-map-cs30" %}

## Selection

Each shape in the Maps can be selected and deselected during interaction with the shapes. Selection is enabled by setting the [`enable`](https://ej2.syncfusion.com/documentation/api/maps/selectionsettingsmodel#enable) property of [`selectionSettings`](https://ej2.syncfusion.com/documentation/api/maps/selectionsettingsmodel) to **true**. To enable selection in Maps, the **Selection** module must be injected into the Maps using **Maps.Inject(Selection)** method.

```ts
import { Maps, Selection } from '@syncfusion/ej2-maps';
Maps.Inject(Selection);
let map: Maps = new Maps({ });
```

The following properties are available to customize the selection of Maps elements such as shapes, bubbles, markers, and legends.

* [`border`](https://ej2.syncfusion.com/documentation/api/maps/selectionsettingsmodel#border) - To customize the color, width, and opacity of the border of the element that is selected in Maps.
* [`fill`](https://ej2.syncfusion.com/documentation/api/maps/selectionsettingsmodel#fill) - Applies the color for the element that is selected.
* [`opacity`](https://ej2.syncfusion.com/documentation/api/maps/selectionsettingsmodel#opacity) - To customize the transparency for the element that is selected.
* [`enableMultiSelect`](https://ej2.syncfusion.com/documentation/api/maps/selectionsettingsmodel#enablemultiselect) - To enable or disable the selection for multiple shapes, markers, or bubbles in the Maps.

By tapping on a specific legend, the shapes that are bound to the selected legend are also selected and vice versa.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs215/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs215/index.html %}
{% endhighlight %}
{% endtabs %}
          
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/maps/default-map-cs215" %}

### Enable selection for bubbles

To enable the selection for bubbles in Maps, set the [`selectionSettings`](https://ej2.syncfusion.com/documentation/api/maps/selectionsettingsmodel) in [`bubbleSettings`](https://ej2.syncfusion.com/documentation/api/maps/bubblesettingsmodel) and set the [`enable`](https://ej2.syncfusion.com/documentation/api/maps/selectionsettingsmodel#enable) property of [`selectionSettings`](https://ej2.syncfusion.com/documentation/api/maps/selectionsettingsmodel) as **true**.

**Note:** To use the bubble feature, the Bubble module must be injected.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs216/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs216/index.html %}
{% endhighlight %}
{% endtabs %}
          
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/maps/default-map-cs216" %}

### Enable selection for markers

To enable the selection for markers in Maps, set the [`selectionSettings`](https://ej2.syncfusion.com/documentation/api/maps/selectionsettingsmodel) in the [`markerSettings`](https://ej2.syncfusion.com/documentation/api/maps/markersettingsmodel) and set the [`enable`](https://ej2.syncfusion.com/documentation/api/maps/selectionsettingsmodel#enable) property of the [`selectionSettings`](https://ej2.syncfusion.com/documentation/api/maps/selectionsettingsmodel) as **true**.

>To use the marker feature, the Marker module must be injected.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs217/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs217/index.html %}
{% endhighlight %}
{% endtabs %}
          
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/maps/default-map-cs217" %}

### Enable selection for polygons

When the [enable](https://ej2.syncfusion.com/documentation/api/maps/selectionsettingsmodel#enable) property of [selectionSettings](https://ej2.syncfusion.com/documentation/api/maps/polygonsettingsmodel#selectionsettings) is set to **true**, the polygon shapes can be selected via user interaction. The following properties are available in `selectionSettings` to customize the polygon shape when it is selected.

* [enableMultiSelect](https://ej2.syncfusion.com/documentation/api/maps/selectionsettingsmodel#enablemultiselect) - It is used to enable multiple selection of polygon shapes.
* [fill](https://ej2.syncfusion.com/documentation/api/maps/selectionsettingsmodel#fill) - It is used to change the color of the selected polygon shape.
* [opacity](https://ej2.syncfusion.com/documentation/api/maps/selectionsettingsmodel#opacity) - It is used to change the opacity of the selected polygon shape.
* [border](https://ej2.syncfusion.com/documentation/api/maps/selectionsettingsmodel#border) - This property is used to change the color, width, and opacity of the border of the selected polygon shape.

>To use the polygon feature, the **Polygon** module must be injected, as described in [this link](polygon).

The following example shows how to select the polygon shape in the geometry map.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/maps/polygon-cs2/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/maps/polygon-cs2/index.html %}
{% endhighlight %}
{% endtabs %}
          
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/maps/polygon-cs2" %}

### Public method for the shape selection

The [`shapeSelection`](https://ej2.syncfusion.com/documentation/api/maps#shapeselection) method can be used to select each shape in the Maps. The input parameters for this method are layer index, property name, property value (such as country name), and a boolean value (true/false) indicating the selection state.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/maps/selection-method-cs2/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/maps/selection-method-cs2/index.html %}
{% endhighlight %}
{% endtabs %}
          
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/maps/selection-method-cs2" %}

### Get the selected shape coordinates

The viewport coordinates of a shape selection can be accessed using the [`x`](https://ej2.syncfusion.com/documentation/api/maps/ishapeselectedeventargs#x) and [`y`](https://ej2.syncfusion.com/documentation/api/maps/ishapeselectedeventargs#y) properties of the [`shapeSelected`](https://ej2.syncfusion.com/documentation/api/maps/index-default#shapeselected) event. These properties represent the `clientX` and `clientY` coordinates of the mouse or touch interaction that selected the shape.

The coordinates can be used to position custom elements, such as context menus, popups, or annotations, at the location where the shape was selected.

The following example displays a custom popup at the location where a shape is selected.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/maps/shape-selected-coordinate-cs1/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/maps/shape-selected-coordinate-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/maps/shape-selected-coordinate-cs1" %}

### Initial shape selection

Shapes can be initially selected when the Maps loads using the [`initialShapeSelection`](https://ej2.syncfusion.com/documentation/api/maps/initialshapeselectionsettingsmodel) property. The values are mapped to the [`shapePath`](https://ej2.syncfusion.com/documentation/api/maps/initialshapeselectionsettingsmodel#shapepath) and [`shapeValue`](https://ej2.syncfusion.com/documentation/api/maps/initialshapeselectionsettingsmodel#shapevalue) properties.

>initialShapeSelection is an Array property.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs218/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs218/index.html %}
{% endhighlight %}
{% endtabs %}
          
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/maps/default-map-cs218" %}

### Initial marker selection

Using the [`initialMarkerSelection`](https://ej2.syncfusion.com/documentation/api/maps/initialmarkerselectionsettingsmodel) property, the marker shape can be selected initially. Markers render based on the [`latitude`](https://ej2.syncfusion.com/documentation/api/maps/initialmarkerselectionsettingsmodel#latitude) and [`longitude`](https://ej2.syncfusion.com/documentation/api/maps/initialmarkerselectionsettingsmodel#longitude) values.

>initialMarkerSelection is an Array property.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs219/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs219/index.html %}
{% endhighlight %}
{% endtabs %}
          
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/maps/default-map-cs219" %}

## Highlight

Each shape in the Maps can be highlighted during mouse hover or touch interactions. This feature applies to Maps elements such as shapes, bubbles, markers, and legends. Highlight is enabled by setting the [`enable`](https://ej2.syncfusion.com/documentation/api/maps/highlightsettingsmodel#enable) property of [`highlightSettings`](https://ej2.syncfusion.com/documentation/api/maps/highlightsettingsmodel) to **true**. To enable highlight in Maps, the **Highlight** module must be injected into Maps using **Maps.Inject(Highlight)** method.

```ts
import { Maps, Highlight } from '@syncfusion/ej2-maps';
Maps.Inject(Highlight);
let map: Maps = new Maps({ });
```

The following properties are available to customize the highlight of Maps elements such as shapes, bubbles, markers, and legends.

* [`border`](https://ej2.syncfusion.com/documentation/api/maps/highlightsettingsmodel#border) - To customize the color, width, and opacity of the border of the element that is highlighted in Maps.
* [`fill`](https://ej2.syncfusion.com/documentation/api/maps/highlightsettingsmodel#fill) - Applies the color for the element that is highlighted.
* [`opacity`](https://ej2.syncfusion.com/documentation/api/maps/highlightsettingsmodel#opacity) - To customize the transparency for the element that is highlighted.

When hovering on a specific legend, the shapes that are bound to the selected legend are also highlighted and vice versa.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs220/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs220/index.html %}
{% endhighlight %}
{% endtabs %}
          
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/maps/default-map-cs220" %}

### Enable highlight for bubbles

To enable the highlight for bubbles in Maps, set the [`highlightSettings`](https://ej2.syncfusion.com/documentation/api/maps/highlightsettingsmodel) in [`bubbleSettings`](https://ej2.syncfusion.com/documentation/api/maps/bubblesettingsmodel) and set the [`enable`](https://ej2.syncfusion.com/documentation/api/maps/highlightsettingsmodel#enable) property of [`highlightSettings`](https://ej2.syncfusion.com/documentation/api/maps/highlightsettingsmodel) as **true**.

>To use the bubble feature, the Bubble module must be injected.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs221/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs221/index.html %}
{% endhighlight %}
{% endtabs %}
          
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/maps/default-map-cs221" %}

### Enable highlight for markers

To enable the highlight for markers in Maps, set the [`highlightSettings`](https://ej2.syncfusion.com/documentation/api/maps/highlightsettingsmodel) in [`markerSettings`](https://ej2.syncfusion.com/documentation/api/maps/markersettingsmodel) and set the [`enable`](https://ej2.syncfusion.com/documentation/api/maps/highlightsettingsmodel#enable) property of [`highlightSettings`](https://ej2.syncfusion.com/documentation/api/maps/highlightsettingsmodel) as **true**.

>To use the marker feature, the Marker module must be injected.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs222/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs222/index.html %}
{% endhighlight %}
{% endtabs %}
          
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/maps/default-map-cs222" %}

### Enable highlight for polygons

The polygon shapes can be highlighted via user interaction if the [enable](https://ej2.syncfusion.com/documentation/api/maps/highlightsettingsmodel#enable) property of [highlightSettings](https://ej2.syncfusion.com/documentation/api/maps/polygonsettingsmodel#highlightsettings) is set to **true**. The following properties are available in `highlightSettings` to customize the polygon shape when it is highlighted.

* [fill](https://ej2.syncfusion.com/documentation/api/maps/highlightsettingsmodel#fill) - It is used to change the color of the highlighted polygon shape.
* [opacity](https://ej2.syncfusion.com/documentation/api/maps/highlightsettingsmodel#opacity) - It is used to change the opacity of the highlighted polygon shape.
* [border](https://ej2.syncfusion.com/documentation/api/maps/highlightsettingsmodel#border) - This property is used to change the color, width, and opacity of the border of the highlighted polygon shape.

>To use the polygon feature, the **Polygon** module must be injected, as described in [this link](polygon).

The following example shows how to highlight a polygon shape on a geometry map.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/maps/polygon-cs3/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/maps/polygon-cs3/index.html %}
{% endhighlight %}
{% endtabs %}
          
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/maps/polygon-cs3" %}

## Tooltip

On mouse over or touch end events, the tooltip is used to display additional information about the layer, bubble, or marker. To enable tooltips in Maps, the **Tooltip** module must be injected into Maps using the **Maps.Inject(Tooltip)** method. Tooltips can be enabled separately for layers, bubbles, or markers by setting the [`visible`](https://ej2.syncfusion.com/documentation/api/maps/tooltipsettingsmodel#visible) property of [`tooltipSettings`](https://ej2.syncfusion.com/documentation/api/maps/tooltipsettingsmodel) to **true**. The [`valuePath`](https://ej2.syncfusion.com/documentation/api/maps/tooltipsettingsmodel#valuepath) property specifies the field name from the data source whose value is displayed as the tooltip text. The [`tooltipDisplayMode`](https://ej2.syncfusion.com/documentation/api/maps/mapsmodel#tooltipdisplaymode) property is used to change the display mode of the tooltip in Maps. The following display modes are available in the Maps component. By default, [`tooltipDisplayMode`](https://ej2.syncfusion.com/documentation/api/maps/mapsmodel#tooltipdisplaymode) is set to **MouseMove**.

* MouseMove
* Click
* DoubleClick

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs223/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs223/index.html %}
{% endhighlight %}
{% endtabs %}
          
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/maps/default-map-cs223" %}

### Customization

The following properties are available in the [`tooltipSettings`](https://ej2.syncfusion.com/documentation/api/maps/tooltipsettingsmodel) to customize the tooltip of the Maps component.

* [`border`](https://ej2.syncfusion.com/documentation/api/maps/tooltipsettingsmodel#border) - To customize the color, width and opacity of the border of the tooltip in layers, markers, and bubbles of Maps.
* [`fill`](https://ej2.syncfusion.com/documentation/api/maps/tooltipsettingsmodel#fill) - Applies the color of the tooltip in layers, markers, and bubbles of Maps.
* [`format`](https://ej2.syncfusion.com/documentation/api/maps/tooltipsettingsmodel#format) - To customize the format of the tooltip in layers, markers, and bubbles of Maps
* [`textStyle`](https://ej2.syncfusion.com/documentation/api/maps/tooltipsettingsmodel#textstyle) - To customize the style of the text in the tooltip for layers, markers, and bubbles of Maps.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs224/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs224/index.html %}
{% endhighlight %}
{% endtabs %}
          
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/maps/default-map-cs224" %}

### Tooltip template

The HTML element can be rendered in the tooltip of the Maps using the [`template`](https://ej2.syncfusion.com/documentation/api/maps/tooltipsettingsmodel#template) property of the [`tooltipSettings`](https://ej2.syncfusion.com/documentation/api/maps/tooltipsettingsmodel). In the following example, ${value1} and ${value2} are the place holders in the HTML element to display the value1 and value2 values of the corresponding shape.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/maps/tooltip-template-cs2/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/maps/tooltip-template-cs2/index.html %}
{% endhighlight %}
{% endtabs %}
          
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/maps/tooltip-template-cs2" %}

### Changing duration in mobile devices

To change the duration of the tooltips and tooltip templates in mobile devices, you can use the `duration` property in [tooltipSettings](https://ej2.syncfusion.com/documentation/api/maps/tooltipsettingsmodel). By default, this property is set to **2000** milliseconds. Setting the value to **0** will keep the tooltip visible indefinitely. If it is greater than **0**, the tooltip will be removed after the specified time.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs235/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/chart-sdk/typescript/maps/default-map-cs235/index.html %}
{% endhighlight %}
{% endtabs %}
          
{% previewsample "https://help.syncfusion.com/code-snippet/chart-sdk/typescript/maps/default-map-cs235" %}


## See Also

* [Navigating to particular country](./navigation-line)
