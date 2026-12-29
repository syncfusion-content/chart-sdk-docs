<template>
  <div class="control-section">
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
</template>

<script setup>
import { provide } from "vue";
import {
  StockChartComponent as EjsStockchart,
  StockChartSeriesCollectionDirective as EStockchartSeriesCollection,
  StockChartSeriesDirective as EStockchartSeries,
  DateTime,
  LineSeries,
  Tooltip,
  Crosshair,
  DataGrouping
} from "@syncfusion/ej2-vue-charts";

/**
 * Creates one-minute points from 10:00 on 2024-01-01.
 * @param {number} pointCount Number of points to create.
 * @returns {Array<{x: Date, close: number}>} The generated points.
 */
function generateData(pointCount) {
  const data = [];
  const startDate = new Date(2024, 0, 1, 10, 0, 0).getTime();

  for (let i = 0; i < pointCount; i++) {
    data.push({
      x: new Date(startDate + i * 60 * 1000),
      close: Number((100 + i * 0.05 + Math.sin(i / 4) * 8).toFixed(2))
    });
  }

  return data;
}

const title = "Group All Data Points (360 Raw Points)";
const seriesData = generateData(360);

const primaryXAxis = {
  valueType: "DateTime",
  majorGridLines: { width: 0 }
};
const primaryYAxis = {
  lineStyle: { width: 0 },
  majorTickLines: { width: 0 }
};
const chartArea = {
  border: { width: 0 }
};
const tooltip = {
  enable: true,
  shared: false,
  format: "${point.x} : <b>${point.y}</b>"
};
const crosshair = {
  enable: true,
  lineType: "Both"
};
const marker = {
  visible: true,
  width: 6,
  height: 6
};
const dataGrouping = {
  enabled: true,
  groupAll: true,
  approximation: "Average",
  units: [{ intervalType: "Minutes", intervals: [30] }]
};

provide("stockChart", [DateTime, LineSeries, Tooltip, Crosshair, DataGrouping]);
</script>

<style>
#stockchartcontainer {
  display: block;
  height: 400px;
}
</style>
