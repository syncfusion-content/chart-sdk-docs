<template>
  <ejs-accumulationchart id="container" title="Monthly Household Expenses" :enableSmartLabels="true" :legendSettings="legendSettings">
    <e-accumulation-series-collection><e-accumulation-series :dataSource="seriesData" xName="x" yName="y" radius="65%" :dataLabel="datalabel" /></e-accumulation-series-collection>
  </ejs-accumulationchart>
</template>
<script>
import { AccumulationChartComponent, AccumulationSeriesCollectionDirective, AccumulationSeriesDirective, PieSeries, AccumulationDataLabel } from "@syncfusion/ej2-vue-charts";
export default {
  name: "App",
  components: { "ejs-accumulationchart": AccumulationChartComponent, "e-accumulation-series-collection": AccumulationSeriesCollectionDirective, "e-accumulation-series": AccumulationSeriesDirective },
  data() { return { seriesData: [
    { x: 'Housing, Rent and Home Maintenance', y: 32 },
    { x: 'Food, Groceries and Dining Out', y: 18 },
    { x: 'Transportation and Fuel', y: 14 },
    { x: 'Healthcare and Insurance Premiums', y: 11 },
    { x: 'Education', y: 9 },
    { x: 'Entertainment and Streaming Services', y: 8 },
    { x: 'Savings', y: 8 }
], datalabel: { visible: true, name: 'x', position: 'Outside', maxWidth: 90, textWrap: 'Normal', textOverflow: 'Clip' }, legendSettings: { visible: false } }; },
  provide: { accumulationchart: [PieSeries, AccumulationDataLabel] }
};
</script>
<style>#container { height: 350px; }</style>
