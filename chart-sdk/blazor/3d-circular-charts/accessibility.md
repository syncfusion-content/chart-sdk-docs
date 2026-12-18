---
layout: post
title: Blazor 3D Circular Chart Accessibility | Syncfusion®
description: Learn about Blazor 3D Circular Chart accessibility, including WCAG 2.2 and Section 508 support, ARIA attributes, screen readers, and keyboard shortcuts.
platform: chart-sdk
control: 3D Circular Chart
documentation: ug
keywords: Blazor 3D Circular Chart accessibility, 3D Circular Chart WCAG, 3D Circular Chart keyboard navigation, 3D Circular Chart ARIA, 3D Circular Chart screen reader
appliesto: UI Component Suite, Chart SDK
---

# Blazor 3D Circular Chart Accessibility

The Blazor 3D Circular Chart follows accessibility guidelines and standards, including [ADA](https://www.ada.gov/), [Section 508](https://www.section508.gov/), [WCAG 2.2](https://www.w3.org/TR/WCAG22/) standards, and [WCAG roles](https://www.w3.org/TR/wai-aria/#roles) that are commonly used to evaluate accessibility.

The accessibility compliance of the Blazor 3D Circular Chart is outlined below.

| Accessibility Criteria | Compatibility |
| -- | -- |
| [WCAG 2.2 Support](https://blazor.syncfusion.com/documentation/common/accessibility#accessibility-standards) | AA |
| [Section 508 Support](https://blazor.syncfusion.com/documentation/common/accessibility#accessibility-standards) | <img src="https://cdn.syncfusion.com/content/images/landing-page/yes.png" alt="Yes"> |
| [Screen Reader Support](https://blazor.syncfusion.com/documentation/common/accessibility#screen-reader-support) | <img src="https://cdn.syncfusion.com/content/images/landing-page/yes.png" alt="Yes">  |
| [Right-to-Left Support](https://blazor.syncfusion.com/documentation/common/accessibility#right-to-left-support) | <img src="https://cdn.syncfusion.com/content/images/landing-page/yes.png" alt="Yes"> |
| [Color Contrast](https://blazor.syncfusion.com/documentation/common/accessibility#color-contrast) | <img src="https://cdn.syncfusion.com/content/images/landing-page/yes.png" alt="Yes"> |
| [Mobile Device Support](https://blazor.syncfusion.com/documentation/common/accessibility#mobile-device-support) | <img src="https://cdn.syncfusion.com/content/images/landing-page/yes.png" alt="Yes"> |
| [Keyboard Navigation Support](https://blazor.syncfusion.com/documentation/common/accessibility#keyboard-navigation-support) |<img src="https://cdn.syncfusion.com/content/images/landing-page/yes.png" alt="Yes"> |
| [Axe-core Accessibility Validation](https://blazor.syncfusion.com/documentation/common/accessibility#ensuring-accessibility) | <img src="https://cdn.syncfusion.com/content/images/landing-page/yes.png" alt="Yes"> |

<style>
    .post .post-content img {
        display: inline-block;
        margin: 0.5em 0;
    }
</style>

<div><img src="https://cdn.syncfusion.com/content/images/documentation/full.png" alt="Yes"> - All features of the component meet the requirement.</div>

<div><img src="https://cdn.syncfusion.com/content/images/documentation/partial.png" alt="Intermediate"> - Some features of the component do not meet the requirement.</div>

<div><img src="https://cdn.syncfusion.com/content/images/documentation/not-supported.png" alt="No"> - The component does not meet the requirement.</div>

## WAI-ARIA attributes

WAI-ARIA (Accessibility Initiative - Accessible Rich Internet Applications) defines a way to increase the accessibility of web pages, dynamic content, and user interface components developed with AJAX, HTML, JavaScript, and related technologies. ARIA provides additional semantics to describe the role, state, and functionality of web components.

| Element | Default description |
|---|---|
| Slice | Reads the category, value, and percentage of the focused slice. |
| Legend | Reads the category name and is activated to show or hide the corresponding slice. |
| Title | Reads the 3D Circular Chart title. |
| Subtitle | Reads the 3D Circular Chart subtitle. |
| Data Label | Reads the point value and custom text. |
| Tooltip | Reads the category, value, and percentage of the hovered or focused slice. |

The Blazor 3D Circular Chart component follows the WAI-ARIA pattern for interactive SVG graphics to meet accessibility requirements. The following ARIA attributes and roles are used in the Blazor 3D Circular Chart component:

* img (role)
* button (role)
* region (role)
* aria-label (attribute)
* aria-hidden (attribute)
* aria-pressed (attribute)

## Keyboard navigation

The Blazor 3D Circular Chart component follows keyboard interaction guidelines, making it easy for people who use assistive technologies (AT) and those who completely rely on keyboard navigation. The following keyboard shortcuts are supported by the Blazor 3D Circular Chart component.

| Windows | Mac | Description |
|-----|-----|-----|
| <kbd>Tab</kbd> | <kbd>Tab</kbd> | Moves focus to the next focusable element in the 3D Circular Chart, such as slices and legend items. |
| <kbd>Shift</kbd> + <kbd>Tab</kbd> | <kbd>⇧</kbd> + <kbd>Tab</kbd> | Moves focus to the previous focusable element in the 3D Circular Chart. |
| <kbd>Enter</kbd> / <kbd>Space</kbd> (slice) | <kbd>Enter</kbd> / <kbd>Space</kbd> (slice) | Selects or toggles selection for the focused slice when [EnableSelection](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.SfCircularChart3D.html#Syncfusion_Blazor_Chart3D_SfCircularChart3D_EnableSelection) is `true`. |
| <kbd>Enter</kbd> / <kbd>Space</kbd> (legend) | <kbd>Enter</kbd> / <kbd>Space</kbd> (legend) | Toggles the visibility of the slice represented by the focused legend item when [ToggleVisibility](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html#Syncfusion_Blazor_Chart3D_CircularChart3DLegendSettings_ToggleVisibility) of [CircularChart3DLegendSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Chart3D.CircularChart3DLegendSettings.html) is `true`, which is the default. |

## See also

* [Accessibility in Blazor components](https://blazor.syncfusion.com/documentation/common/accessibility)
* [Blazor 3D Chart accessibility](../3d-charts/accessibility)
