import Vue from 'vue';
import { DotCodeGeneratorPlugin } from '@syncfusion/ej2-vue-barcode-generator';

Vue.use(DotCodeGeneratorPlugin);

new Vue({
  el: '#app',
  template: `<div id="app" class="barcodeStyle"><ejs-dotcodegenerator  :width="width" :height="height" :value="value" :enableGS1="enableGS1"></ejs-dotcodegenerator></div>`,
  data() { return { width: '350px', height: '180px', value: '(01)09506000134376(17)271231(10)LOT001(21)SN000001', enableGS1: true }; },
});
