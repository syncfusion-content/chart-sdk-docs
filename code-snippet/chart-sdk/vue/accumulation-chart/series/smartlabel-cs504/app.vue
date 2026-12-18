<template>
  <ejs-accumulationchart id="container" title="IT Department Budget Allocation" :enableSmartLabels="true" :legendSettings="legendSettings">
    <e-accumulation-series-collection><e-accumulation-series :dataSource="seriesData" xName="x" yName="y" radius="65%" :dataLabel="datalabel" /></e-accumulation-series-collection>
  </ejs-accumulationchart>
</template>
<script>
import { AccumulationChartComponent, AccumulationSeriesCollectionDirective, AccumulationSeriesDirective, PieSeries, AccumulationDataLabel } from "@syncfusion/ej2-vue-charts";
export default {
  name: "App",
  components: { "ejs-accumulationchart": AccumulationChartComponent, "e-accumulation-series-collection": AccumulationSeriesCollectionDirective, "e-accumulation-series": AccumulationSeriesDirective },
  data() { return { seriesData: [
    { x: 'Telecommunications', y: 26 },
    { x: 'Infrastructure Modernization', y: 22 },
    { x: 'Cybersecurity Operations', y: 18 },
    { x: 'Administration', y: 14 },
    { x: 'Internationalization Projects', y: 12 },
    { x: 'Research', y: 8 }
], datalabel: { visible: true, name: 'x', position: 'Outside', maxWidth: 70, textWrap: 'AnyWhere' }, legendSettings: { visible: false } }; },
  provide: { accumulationchart: [PieSeries, AccumulationDataLabel] }
};
</script>
<style>#container { height: 350px; }</style>
