import Vue from 'vue';
import { DotCodeGeneratorPlugin } from '@syncfusion/ej2-vue-barcode-generator';

Vue.use(DotCodeGeneratorPlugin);

new Vue({
  el: '#app',
  template: `<div id="app" class="barcodeStyle"><ejs-dotcodegenerator  :width="width" :height="height" :value="value" :displayText="displayText" :margin="margin"></ejs-dotcodegenerator></div>`,
  data() { return { width: '350px', height: '180px', value: 'LOT001', displayText: { text: "Product Lot", visibility: true, position: "Bottom", alignment: "Center" }, margin: { left: 10, right: 10, top: 10, bottom: 10 } }; },
});
