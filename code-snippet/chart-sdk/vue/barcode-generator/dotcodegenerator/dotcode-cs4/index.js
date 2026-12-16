import Vue from 'vue';
import { DotCodeGeneratorPlugin } from '@syncfusion/ej2-vue-barcode-generator';

Vue.use(DotCodeGeneratorPlugin);

new Vue({
  el: '#app',
  template: `<div id="app" class="barcodeStyle"><ejs-dotcodegenerator  :width="width" :height="height" :value="value" :columns="columns"></ejs-dotcodegenerator></div>`,
  data() { return { width: '300px', height: '180px', value: 'Inventory-12345', columns: 20 }; },
});
