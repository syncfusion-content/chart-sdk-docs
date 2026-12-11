import Vue from 'vue';
import { DotCodeGeneratorPlugin } from '@syncfusion/ej2-vue-barcode-generator';

Vue.use(DotCodeGeneratorPlugin);

new Vue({
  el: '#app',
  template: `<div id="app" class="barcodeStyle"><ejs-dotcodegenerator ref="barcodeControl" :width="width" :height="height" :value="value"></ejs-dotcodegenerator><button type="button" @click="exportBarcode">Download DotCode</button></div>`,
  data() { return { width: '300px', height: '150px', value: 'Syncfusion' }; },
  methods: { exportBarcode() { this.$refs.barcodeControl.ej2Instances.exportImage("dotcode", "PNG"); } }
});
