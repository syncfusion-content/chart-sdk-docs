<template>
  <ejs-accumulationchart id="container" title="Website Traffic by Marketing Channel" :enableSmartLabels="true" :legendSettings="legendSettings">
    <e-accumulation-series-collection><e-accumulation-series :dataSource="seriesData" xName="x" yName="y" radius="70%" :dataLabel="datalabel" /></e-accumulation-series-collection>
  </ejs-accumulationchart>
</template>
<script>
import { AccumulationChartComponent, AccumulationSeriesCollectionDirective, AccumulationSeriesDirective, PieSeries, AccumulationDataLabel } from "@syncfusion/ej2-vue-charts";
export default {
  name: "App",
  components: { "ejs-accumulationchart": AccumulationChartComponent, "e-accumulation-series-collection": AccumulationSeriesCollectionDirective, "e-accumulation-series": AccumulationSeriesDirective },
  data() { return { seriesData: [
    { x: 'Search Engine Ads', y: 30 },
    { x: 'Social Media', y: 24 },
    { x: 'Email Campaigns', y: 16 },
    { x: 'Affiliate Partners', y: 12 },
    { x: 'Events', y: 8 },
    { x: 'Print Media', y: 6 },
    { x: 'Podcasts', y: 4 }
], datalabel: { visible: true, name: 'x', position: 'Outside', connectorStyle: { type: 'Line', color: '#5c5c5c', width: 1.5, length: '30px', dashArray: '4,2' } }, legendSettings: { visible: false } }; },
  provide: { accumulationchart: [PieSeries, AccumulationDataLabel] }
};
</script>
<style>#container { height: 350px; }</style>
