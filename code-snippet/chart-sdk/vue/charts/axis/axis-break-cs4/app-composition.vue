<template>
    <div id="app">
         <ejs-chart id="container" :title='title' :primaryXAxis='primaryXAxis' :primaryYAxis='primaryYAxis' :legendSettings='legendSettings' :tooltip='tooltip'>
            <e-series-collection>
                <e-series :dataSource='seriesData' type='Column' xName='month' yName='sales' name='Sales' fill='#4F46E5'> </e-series>
            </e-series-collection>
        </ejs-chart>
    </div>
</template>
<script setup>
import { provide } from "vue";

import { ChartComponent as EjsChart, ColumnSeries, Category, Legend, Tooltip,
  SeriesCollectionDirective as ESeriesCollection, SeriesDirective as ESeries
 } from "@syncfusion/ej2-vue-charts";

const seriesData = [
    { month: 'Jan', sales: 20 },
    { month: 'Feb', sales: 55 },
    { month: 'Mar', sales: 90 },
    { month: 'Apr', sales: 110 },
    { month: 'May', sales: 130 },
    { month: 'Jun', sales: 145 }
];

const primaryXAxis = {
    valueType: 'Category',
    title: 'Month'
};

const primaryYAxis = {
    title: 'Sales',
    minimum: 0,
    maximum: 150,
    interval: 20,
    breaks: [
        {
            enable: true,
            start: 30,
            end: 40,
            gap: 8,
            isRepeat: true,
            repeatEvery: 40,
            repeatUntil: 120
        }
    ]
};

const title = 'Repeating Axis Breaks';
const legendSettings = { visible: false };
const tooltip = { enable: true };

provide('chart', [ColumnSeries, Category, Legend, Tooltip]);

</script>
<style>
 #container {
   height: 350px;
 }
</style>
