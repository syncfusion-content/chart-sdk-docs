<template>
    <div id="app" class="barcodeStyle">
        <ejs-dotcodegenerator
              ref="barcodeControl"
              :width="width"
              :height="height"
              :value="value"
            ></ejs-dotcodegenerator>
        <button type="button" @click="exportBarcode">Download DotCode</button>

    </div>
</template>
<style>
.barcodeStyle { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 20px; }
</style>
<script setup>
import { ref } from "vue";
import { DotCodeGeneratorComponent as EjsDotcodegenerator } from '@syncfusion/ej2-vue-barcode-generator';

const barcodeControl = ref(null);
function exportBarcode() { barcodeControl.value.ej2Instances.exportImage("dotcode", "PNG"); }
const width = '300px';
const height = '150px';
const value = 'Syncfusion';
</script>
