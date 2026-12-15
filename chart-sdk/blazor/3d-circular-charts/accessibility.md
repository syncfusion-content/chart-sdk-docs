---
layout: post
title: Blazor 3D Circular Chart Accessibility | Syncfusion®
description: Learn about Blazor 3D Circular Chart accessibility compliance. Review WCAG 2.2, Section 508, screen reader, and keyboard navigation support.
platform: chart-sdk
control: 3D Circular Chart
documentation: ug
keywords: Blazor 3D Circular Chart accessibility, 3D Circular Chart WCAG, 3D Circular Chart keyboard navigation, 3D Circular Chart ARIA, 3D Circular Chart screen reader
appliesto: UI Component Suite, Chart SDK
---

# Blazor 3D Circular Chart Accessibility

The Blazor 3D Circular Chart component follows the accessibility guidelines and standards, including [ADA](https://www.ada.gov/), [Section 508](https://www.section508.gov/), [WCAG 2.2](https://www.w3.org/TR/WCAG22/) standards, and [WCAG roles](https://www.w3.org/TR/wai-aria/#roles) that are commonly used to evaluate accessibility.

The accessibility compliance for the Blazor 3D Circular Chart component is outlined below.

| Accessibility Criteria | Compatibility |
| -- | -- |
| [WCAG 2.2 Support](../common/accessibility#accessibility-standards) | AA |
| [Section 508 Support](../common/accessibility#accessibility-standards) | <img src="https://cdn.syncfusion.com/content/images/landing-page/yes.png" alt="Yes"> |
| [Screen Reader Support](../common/accessibility#screen-reader-support) | <img src="https://cdn.syncfusion.com/content/images/landing-page/yes.png" alt="Yes">  |
| [Right-to-Left Support](../common/accessibility#right-to-left-support) | <img src="https://cdn.syncfusion.com/content/images/landing-page/yes.png" alt="Yes"> |
| [Color Contrast](../common/accessibility#color-contrast) | <img src="https://cdn.syncfusion.com/content/images/landing-page/yes.png" alt="Yes"> |
| [Mobile Device Support](../common/accessibility#mobile-device-support) | <img src="https://cdn.syncfusion.com/content/images/landing-page/yes.png" alt="Yes"> |
| [Keyboard Navigation Support](../common/accessibility#keyboard-navigation-support) |<img src="https://cdn.syncfusion.com/content/images/landing-page/yes.png" alt="Yes"> |
| [Axe-core Accessibility Validation](../common/accessibility#ensuring-accessibility) | <img src="https://cdn.syncfusion.com/content/images/landing-page/yes.png" alt="Yes"> |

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

In addition to standard ARIA attributes, the Blazor 3D Circular Chart component exposes the following accessibility-aware properties, which let you customize how the chart and legend are announced by assistive technologies:

* `AccessibilityDescription` on `<SfCircularChart3D>` - Provides an accessible description for the chart container, injected into the container's `aria-label` attribute (falling back to `Title` or `"3D circular chart"` when empty).
* `TabIndex` on `<SfCircularChart3D>` - Specifies the keyboard navigation tab index for the chart container element (default is `0`).
* `AccessibilityDescription` on `<CircularChart3DLegendSettings>` - Provides an accessible description for the legend container announced by screen readers.
* `TabIndex` on `<CircularChart3DLegendSettings>` - Specifies the keyboard navigation tab index for the legend container (default is `0`).
* `SelectionPattern` and `HighlightPattern` - Applies tactile SVG fill patterns (`Dots`, `DiagonalForward`, `Crosshatch`, etc.) to selected and hovered slices to ensure non-color distinction.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-35" RotationAngle="20" AccessibilityDescription="3D pie chart showing the number of employees in each department.">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@StaffData" XName="Department" YName="Employees" Name="Employees">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DLegendSettings Visible="true" AccessibilityDescription="Interactive legend: select items to toggle the corresponding departments." />
</SfCircularChart3D>
@code {
    public class DepartmentStaff
    {
        public string Department { get; set; }
        public double Employees { get; set; }
    }
    public List<DepartmentStaff> StaffData = new List<DepartmentStaff>
    {
        new DepartmentStaff { Department = "Engineering", Employees = 120 },
        new DepartmentStaff { Department = "Sales", Employees = 80 },
        new DepartmentStaff { Department = "Support", Employees = 60 },
        new DepartmentStaff { Department = "Marketing", Employees = 40 },
        new DepartmentStaff { Department = "HR", Employees = 20 },
    };
}
```

![Blazor 3D Circular Chart - WAI-ARIA attributes](images/accessibility/blazor-3d-circular-chart-wai-aria-attributes.webp)

## Keyboard navigation

The Blazor 3D Circular Chart component follows keyboard interaction guidelines, making it easy for people who use assistive technologies (AT) and those who completely rely on keyboard navigation.

Every slice exposes an `aria-label` that describes its category, value, and percentage. The following keyboard shortcuts let users move between slices, operate the legend, and select slices without using a pointer.

| Windows | Mac | Description |
|-----|-----|-----|
| <kbd>Alt</kbd> + <kbd>J</kbd> | <kbd>⌥</kbd> + <kbd>J</kbd> | Moves the focus to the chart. |
| <kbd>Tab</kbd> | <kbd>Tab</kbd> | Moves the focus to the next element in the chart, such as a slice or legend item. |
| <kbd>Shift</kbd> + <kbd>Tab</kbd> | <kbd>⇧</kbd> + <kbd>Tab</kbd> | Moves the focus to the previous element in the chart. |
| <kbd>↑</kbd> / <kbd>→</kbd> | <kbd>↑</kbd> / <kbd>→</kbd> | Moves the focus to the next slice. When a legend item is focused, moves to the next legend item. |
| <kbd>↓</kbd> / <kbd>←</kbd> | <kbd>↓</kbd> / <kbd>←</kbd> | Moves the focus to the previous slice. When a legend item is focused, moves to the previous legend item. |
| <kbd>Enter</kbd> / <kbd>Space</kbd> (slice) | <kbd>Enter</kbd> / <kbd>Space</kbd> (slice) | Selects the focused slice when `EnableSelection` is `true`. |
| <kbd>Enter</kbd> / <kbd>Space</kbd> (legend) | <kbd>Enter</kbd> / <kbd>Space</kbd> (legend) | Shows or hides the slice for the focused legend item when `ToggleVisibility` is `true`. |
| <kbd>Enter</kbd> / <kbd>Space</kbd> (legend page button) | <kbd>Enter</kbd> / <kbd>Space</kbd> (legend page button) | Moves to the previous or next legend page when the legend is paged. |
| <kbd>Esc</kbd> | <kbd>Esc</kbd> | Hides the tooltip and the hover state. |

N> In right-to-left mode, the <kbd>→</kbd> and <kbd>←</kbd> keys are reversed for legend items.

```cshtml
@using Syncfusion.Blazor
@using Syncfusion.Blazor.Chart3D
<SfCircularChart3D Depth="60" Tilt="-40" RotationAngle="40" EnableSelection="true">
    <CircularChart3DSeriesCollection>
        <CircularChart3DSeries DataSource="@StaffData" XName="Department" YName="Employees" Name="Employees">
        </CircularChart3DSeries>
    </CircularChart3DSeriesCollection>
    <CircularChart3DLegendSettings Visible="true" TabIndex="0" ToggleVisibility="true" />
</SfCircularChart3D>
@code {
    public class DepartmentStaff
    {
        public string Department { get; set; }
        public double Employees { get; set; }
    }
    public List<DepartmentStaff> StaffData = new List<DepartmentStaff>
    {
        new DepartmentStaff { Department = "Engineering", Employees = 120 },
        new DepartmentStaff { Department = "Sales", Employees = 80 },
        new DepartmentStaff { Department = "Support", Employees = 60 },
        new DepartmentStaff { Department = "Marketing", Employees = 40 },
        new DepartmentStaff { Department = "HR", Employees = 20 },
    };
}
```

![Blazor 3D Circular Chart - Keyboard navigation](images/accessibility/blazor-3d-circular-chart-keyboard-navigation.webp)

## Accessibility-aware behavior

Beyond ARIA attributes and keyboard navigation, the Blazor 3D Circular Chart component provides the following accessibility-aware behaviors so the visualization is usable in real-world scenarios:

* **WCAG 2.2 AA target** - The component targets the WCAG 2.2 AA criteria used to evaluate charts, including color contrast, non-color state indicators, and focus visibility.
* **Semantic roles** - The chart container element (`<div>`) carries `role="region"` and an accessible name (`aria-label`) matching `AccessibilityDescription` or `Title` so screen readers identify the chart landmark properly.
* **Keyboard-focusable slices** - Each 3D slice polygon is keyboard focusable, allowing keyboard users to systematically explore each slice in sequence.
* **Accessible slice names** - Every slice polygon exposes a descriptive `aria-label` containing its category name, numeric value, and percentage share.
* **Keyboard-accessible legend** - Legend items are focusable and can be toggled using <kbd>Enter</kbd> or <kbd>Space</kbd> with full angular re-flow of remaining active slices.
* **Reduced motion support** - Animations automatically honor the user's CSS `prefers-reduced-motion` media query by bypassing sweep transitions for users sensitive to motion.
* **Non-color state indicators** - Complies with WCAG non-color distinction guidelines via `SelectionPattern` and `HighlightPattern` (`Dots`, `DiagonalForward`, `Crosshatch`, etc.) so selected and hovered slices are distinguishable without relying on color perception alone.

## Ensuring accessibility

The Blazor 3D Circular Chart component's accessibility levels are ensured through automated [axe-core](../common/accessibility#ensuring-accessibility) checks combined with manual keyboard and screen reader testing. The automated accessibility gate verifies zero critical or serious WCAG accessibility violations, WCAG 2.2 AA target compliance, keyboard focus support, accessible ARIA labels, non-color tactile pattern distinction, reduced motion honoring, and high-contrast theme compatibility.


## See also

* [Selection and highlighting](./selection-and-highlighting)
* [Legend](./legend)
* [Tooltip](./tooltip)
* [Data label](./data-label)
* [Accessibility in Blazor components](https://blazor.syncfusion.com/documentation/common/accessibility)
