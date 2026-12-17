<template>
  <ejs-accumulationchart id="container" title="Online Store Sales by Category" :enableSmartLabels="true" :legendSettings="legendSettings">
    <e-accumulation-series-collection><e-accumulation-series :dataSource="seriesData" xName="x" yName="y" innerRadius="40%" :dataLabel="datalabel" /></e-accumulation-series-collection>
  </ejs-accumulationchart>
</template>
<script setup>
import { provide } from "vue";
import { AccumulationChartComponent as EjsAccumulationchart, AccumulationSeriesCollectionDirective as EAccumulationSeriesCollection, AccumulationSeriesDirective as EAccumulationSeries, PieSeries, AccumulationDataLabel } from "@syncfusion/ej2-vue-charts";
const seriesData = [
    { x: 'Consumer Electronics and Accessories', y: 30 },
    { x: 'Fashion, Apparel and Footwear', y: 25 },
    { x: 'Home, Kitchen and Furniture', y: 20 },
    { x: 'Health and Personal Care', y: 15 },
    { x: 'Books and Stationery', y: 10 }
];
const datalabel = { visible: true, name: 'x', position: 'Inside', textWrap: 'Normal', textOverflow: 'Ellipsis' };
const legendSettings = { visible: false };
provide('accumulationchart', [PieSeries, AccumulationDataLabel]);
</script>
<style>#container { height: 350px; }</style>
