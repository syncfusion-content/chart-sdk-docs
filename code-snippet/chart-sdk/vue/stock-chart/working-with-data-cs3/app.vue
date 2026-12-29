<template>
  <div class="control-section">
    <div id="controls">
      <label>
        Data Count:
        <select v-model="dataCount">
          <option :value="12">12 Points</option>
          <option :value="720">720 Points</option>
        </select>
      </label>
      <label><input type="checkbox" v-model="enabled" /> Enabled</label>
      <label><input type="checkbox" v-model="forced" /> Forced</label>
      <label><input type="checkbox" v-model="groupAll" /> Group All</label>
      <label>
        Group Pixel Width:
        <select v-model="groupPixelWidth">
          <option :value="5">5 px</option>
          <option :value="20">20 px</option>
          <option :value="50">50 px</option>
          <option :value="80">80 px</option>
          <option :value="120">120 px</option>
        </select>
      </label>
      <label>
        Approximation:
        <select v-model="approximation">
          <option value="Average">Average</option>
          <option value="Open">Open</option>
          <option value="High">High</option>
          <option value="Low">Low</option>
          <option value="Close">Close</option>
          <option value="Sum">Sum</option>
        </select>
      </label>
      <label>
        Units:
        <select v-model="unitValue">
          <option value="fiveMinutes">5 Minutes</option>
          <option value="fifteenMinutes">15 Minutes</option>
          <option value="thirtyMinutes">30 Minutes</option>
          <option value="oneHour">1 Hour</option>
        </select>
      </label>
      <label>
        Anchor:
        <select v-model="anchor">
          <option value="Start">Start</option>
          <option value="Middle">Middle</option>
          <option value="End">End</option>
        </select>
      </label>
      <label>
        First Anchor:
        <select v-model="firstAnchor">
          <option value="">Inherit</option>
          <option value="Start">Start</option>
          <option value="Middle">Middle</option>
          <option value="End">End</option>
          <option value="FirstPoint">First Point</option>
        </select>
      </label>
      <label>
        Last Anchor:
        <select v-model="lastAnchor">
          <option value="">Inherit</option>
          <option value="Start">Start</option>
          <option value="Middle">Middle</option>
          <option value="End">End</option>
          <option value="LastPoint">Last Point</option>
        </select>
      </label>
    </div>

    <ejs-stockchart
      id="stockchartcontainer"
      :key="chartKey"
      :title="title"
      :primaryXAxis="primaryXAxis"
      :primaryYAxis="primaryYAxis"
      :chartArea="chartArea"
      :tooltip="tooltip"
      :crosshair="crosshair"
      :enableSelector="false"
      :enablePeriodSelector="false">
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

<script>
import {
  StockChartComponent,
  StockChartSeriesCollectionDirective,
  StockChartSeriesDirective,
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
    const trend = i * 0.02;
    const wave = Math.sin(i / 3) * 8;
    const shortWave = Math.cos(i / 2) * 4;
    let spike = 0;

    if (i % 11 === 0) {
      spike = 12;
    } else if (i % 7 === 0) {
      spike = -8;
    }

    data.push({
      x: new Date(startDate + i * 60 * 1000),
      close: Number((100 + trend + wave + shortWave + spike).toFixed(2))
    });
  }

  return data;
}

const unitMap = {
  fiveMinutes: [{ intervalType: "Minutes", intervals: [5] }],
  fifteenMinutes: [{ intervalType: "Minutes", intervals: [15] }],
  thirtyMinutes: [{ intervalType: "Minutes", intervals: [30] }],
  oneHour: [{ intervalType: "Hours", intervals: [1] }]
};

export default {
  name: "App",
  components: {
    "ejs-stockchart": StockChartComponent,
    "e-stockchart-series-collection": StockChartSeriesCollectionDirective,
    "e-stockchart-series": StockChartSeriesDirective
  },
  data() {
    return {
      dataCount: 720,
      enabled: true,
      forced: true,
      groupAll: false,
      groupPixelWidth: 80,
      approximation: "Average",
      unitValue: "thirtyMinutes",
      anchor: "Start",
      firstAnchor: "",
      lastAnchor: "",
      primaryXAxis: {
        valueType: "DateTime",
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
        format: "${point.x} : <b>${point.y}</b>"
      },
      crosshair: {
        enable: true,
        lineType: "Both"
      },
      marker: {
        visible: true,
        width: 8,
        height: 8
      }
    };
  },
  computed: {
    seriesData() {
      return generateData(this.dataCount);
    },
    title() {
      return "Data Grouping - " + this.dataCount + " Raw Points";
    },
    dataGrouping() {
      return {
        enabled: this.enabled,
        forced: this.forced,
        groupAll: this.groupAll,
        groupPixelWidth: this.groupPixelWidth,
        approximation: this.approximation,
        units: unitMap[this.unitValue],
        anchor: this.anchor,
        firstAnchor: this.firstAnchor || null,
        lastAnchor: this.lastAnchor || null
      };
    },
    chartKey() {
      return [
        this.dataCount,
        this.enabled,
        this.forced,
        this.groupAll,
        this.groupPixelWidth,
        this.approximation,
        this.unitValue,
        this.anchor,
        this.firstAnchor,
        this.lastAnchor
      ].join("|");
    }
  },
  provide: {
    stockChart: [DateTime, LineSeries, Tooltip, Crosshair, DataGrouping]
  }
};
</script>

<style>
#controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-bottom: 1px solid #d5d5d5;
}

#controls label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
}

#stockchartcontainer {
  display: block;
  height: 400px;
}
</style>
