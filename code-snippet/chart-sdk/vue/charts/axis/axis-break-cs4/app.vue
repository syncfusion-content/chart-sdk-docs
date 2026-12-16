<template>
    <div id="app">
         <ejs-chart id="container" :title='title' :primaryXAxis='primaryXAxis' :primaryYAxis='primaryYAxis' :legendSettings='legendSettings' :tooltip='tooltip'>
            <e-series-collection>
                <e-series :dataSource='seriesData' type='Column' xName='month' yName='sales' name='Sales' fill='#4F46E5'> </e-series>
            </e-series-collection>
        </ejs-chart>
    </div>
</template>
<script>

import { ChartComponent, ColumnSeries, Category, Legend, Tooltip, SeriesCollectionDirective, SeriesDirective } from "@syncfusion/ej2-vue-charts";

export default {
name: "App",
components: {
"ejs-chart":ChartComponent,
"e-series-collection":SeriesCollectionDirective,
"e-series":SeriesDirective,

},

  data() {
    return {
      seriesData: [
        { month: 'Jan', sales: 20 },
        { month: 'Feb', sales: 55 },
        { month: 'Mar', sales: 90 },
        { month: 'Apr', sales: 110 },
        { month: 'May', sales: 130 },
        { month: 'Jun', sales: 145 }
      ],
      primaryXAxis: {
        valueType: 'Category',
        title: 'Month'
      },
      primaryYAxis: {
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
      },
      title: 'Repeating Axis Breaks',
      legendSettings: { visible: false },
      tooltip: { enable: true }
    };
  },
  provide: {
    chart: [ColumnSeries, Category, Legend, Tooltip]
  }
};
</script>
<style>
 #container {
   height: 350px;
 }
</style>
