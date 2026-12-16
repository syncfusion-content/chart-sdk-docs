import Vue from 'vue';
import { DotCodeGeneratorPlugin } from '@syncfusion/ej2-vue-barcode-generator';

Vue.use(DotCodeGeneratorPlugin);

new Vue({
  el: '#app',
  template: `<div id="app" class="barcodeStyle"><ejs-dotcodegenerator  :width="width" :height="height" :value="value" :foreColor="foreColor" :backgroundColor="backgroundColor"></ejs-dotcodegenerator></div>`,
  data() { return { width: '300px', height: '150px', value: 'Syncfusion', foreColor: '#1f2937', backgroundColor: '#f3f4f6' }; },
});
