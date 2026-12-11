<template>
    <div id="app" class="barcodeStyle">
        <ejs-dotcodegenerator

              :width="width"
              :height="height"
              :value="value"
              :displayText="displayText"
              :margin="margin"
            ></ejs-dotcodegenerator>


    </div>
</template>
<style>
.barcodeStyle { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 20px; }
</style>
<script setup>
import { ref } from "vue";
import { DotCodeGeneratorComponent as EjsDotcodegenerator } from '@syncfusion/ej2-vue-barcode-generator';

const width = '350px';
const height = '180px';
const value = 'LOT001';
const displayText = { text: "Product Lot", visibility: true, position: "Bottom", alignment: "Center" };
const margin = { left: 10, right: 10, top: 10, bottom: 10 };
</script>
