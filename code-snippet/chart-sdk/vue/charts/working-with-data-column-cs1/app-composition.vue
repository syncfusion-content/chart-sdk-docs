<template>
  <div id="app">
    <ejs-chart id="container"
      :boostSettings='boostSettings'
      :primaryXAxis='primaryXAxis'
      :primaryYAxis='primaryYAxis'
      :loaded='loaded'>
      <e-series-collection>
        <e-series :dataSource='seriesData' type='Line' xName='x' yName='y'></e-series>
      </e-series-collection>
    </ejs-chart>
    <div id="render-time"></div>
  </div>
</template>
<script setup>
import { provide } from "vue";
import { ChartComponent as EjsChart, SeriesCollectionDirective as ESeriesCollection, SeriesDirective as ESeries, LineSeries, Boost } from "@syncfusion/ej2-vue-charts";

const count = 100000;
const x = new Float64Array(count);
const y = new Float64Array(count);

for (let i = 0; i < count; i++) {
  x[i] = i;
  y[i] = Math.random() * 100;
}

const seriesData = { x: x, y: y };
const startTime = performance.now();

const boostSettings = {
  enable: true
};
const primaryXAxis = {
  valueType: 'Double'
};
const primaryYAxis = {
  valueType: 'Double'
};

const loaded = () => {
  const renderTime = (performance.now() - startTime).toFixed(2);
  const timeElement = document.getElementById('render-time');
  if (timeElement) {
    timeElement.textContent = 'Rendering time of 100000 points using WebGL is: ' + renderTime + ' ms';
  }
};

provide('chart', [LineSeries, Boost]);
</script>
<style>
#container {
  height: 350px;
}
</style>
