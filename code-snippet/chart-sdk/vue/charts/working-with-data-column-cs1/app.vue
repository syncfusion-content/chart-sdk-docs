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
<script>
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, LineSeries, Boost } from "@syncfusion/ej2-vue-charts";

const count = 100000;
const x = new Float64Array(count);
const y = new Float64Array(count);

for (let i = 0; i < count; i++) {
  x[i] = i;
  y[i] = Math.random() * 100;
}

const seriesData = { x: x, y: y };
const startTime = performance.now();

export default {
  name: "App",
  components: {
    "ejs-chart": ChartComponent,
    "e-series-collection": SeriesCollectionDirective,
    "e-series": SeriesDirective
  },
  data() {
    return {
      seriesData: seriesData,
      boostSettings: {
        enable: true
      },
      primaryXAxis: {
        valueType: 'Double'
      },
      primaryYAxis: {
        valueType: 'Double'
      }
    };
  },
  provide: {
    chart: [LineSeries, Boost]
  },
  methods: {
    loaded: function () {
      const renderTime = (performance.now() - startTime).toFixed(2);
      const timeElement = document.getElementById('render-time');
      if (timeElement) {
        timeElement.textContent = 'Rendering time of 100000 points using WebGL is: ' + renderTime + ' ms';
      }
    }
  }
};
</script>
<style>
#container {
  height: 350px;
}
</style>
