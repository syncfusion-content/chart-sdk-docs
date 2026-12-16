<template>
  <div id="app">
    <ejs-chart id="container"
      :boostSettings='boostSettings'
      :primaryXAxis='primaryXAxis'
      :primaryYAxis='primaryYAxis'
      :loaded='loaded'>
      <e-series-collection>
        <e-series v-for="(s, index) in seriesData" :key="index" :dataSource='s' type='Line' xName='x' yName='y'></e-series>
      </e-series-collection>
    </ejs-chart>
    <div id="render-time"></div>
  </div>
</template>
<script setup>
import { provide } from "vue";
import { ChartComponent as EjsChart, SeriesCollectionDirective as ESeriesCollection, SeriesDirective as ESeries, LineSeries, Boost } from "@syncfusion/ej2-vue-charts";

const seriesData = [];
for (let s = 0; s < 4; s++) {
  const data = [];
  for (let i = 0; i < 100; i++) {
    data.push({ x: i, y: Math.random() * 100 });
  }
  seriesData.push(data);
}

const startTime = performance.now();

const boostSettings = {
  enable: true,
  seriesThreshold: 3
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
    timeElement.textContent = 'Rendering time of 400 points using WebGL is: ' + renderTime + ' ms';
  }
};

provide('chart', [LineSeries, Boost]);
</script>
<style>
#container {
  height: 350px;
}
</style>
