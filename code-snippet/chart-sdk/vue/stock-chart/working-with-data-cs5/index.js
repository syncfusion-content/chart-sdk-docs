import Vue from 'vue';
import {
  StockChartPlugin,
  DateTime,
  LineSeries,
  Tooltip,
  Crosshair,
  DataGrouping
} from '@syncfusion/ej2-vue-charts';

Vue.use(StockChartPlugin);

function generateData(pointCount) {
  var data = [];
  var startDate = new Date(2024, 0, 1, 10, 0, 0).getTime();

  for (var i = 0; i < pointCount; i++) {
    data.push({
      x: new Date(startDate + i * 60 * 1000),
      close: Number((100 + i * 0.05 + Math.sin(i / 4) * 8).toFixed(2))
    });
  }

  return data;
}

new Vue({
  el: '#app',
  template: `
  <div id="app">
    <ejs-stockchart
      id="stockchartcontainer"
      :title="title"
      :primaryXAxis="primaryXAxis"
      :primaryYAxis="primaryYAxis"
      :chartArea="chartArea"
      :tooltip="tooltip"
      :crosshair="crosshair"
      :enableSelector="true"
      :enablePeriodSelector="true">
      <e-stockchart-series-collection>
        <e-stockchart-series
          :dataSource="seriesData"
          xName="x"
          yName="close"
          type="Line"
          name="Price"
          :width="2"
          :marker="marker"
          :dataGrouping="dataGrouping">
        </e-stockchart-series>
      </e-stockchart-series-collection>
    </ejs-stockchart>
  </div>
`,
  data() {
    return {
      title: 'Group All Data Points (360 Raw Points)',
      seriesData: generateData(360),
      primaryXAxis: {
        valueType: 'DateTime',
        majorGridLines: { width: 0 }
      },
      primaryYAxis: {
        lineStyle: { width: 0 },
        majorTickLines: { width: 0 }
      },
      chartArea: {
        border: { width: 0 }
      },
      tooltip: {
        enable: true,
        shared: false,
        format: '${point.x} : <b>${point.y}</b>'
      },
      crosshair: {
        enable: true,
        lineType: 'Both'
      },
      marker: {
        visible: true,
        width: 6,
        height: 6
      },
      dataGrouping: {
        enabled: true,
        groupAll: true,
        approximation: 'Average',
        units: [{ intervalType: 'Minutes', intervals: [30] }]
      }
    };
  },
  provide: {
    stockChart: [DateTime, LineSeries, Tooltip, Crosshair, DataGrouping]
  }
});
