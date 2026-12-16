import Vue from 'vue';
import { DotCodeGeneratorPlugin } from '@syncfusion/ej2-vue-barcode-generator';

Vue.use(DotCodeGeneratorPlugin);

new Vue({
  el: '#app',
  template: `<div id="app" class="barcodeStyle"><ejs-dotcodegenerator  :width="width" :height="height" :value="value" @invalid="onInvalid"></ejs-dotcodegenerator><p role="alert">{{ errorMessage }}</p></div>`,
  data() { return { width: '300px', height: '150px', value: '', errorMessage: "" }; },
  methods: { onInvalid(args) { this.errorMessage = args.message; } }
});
