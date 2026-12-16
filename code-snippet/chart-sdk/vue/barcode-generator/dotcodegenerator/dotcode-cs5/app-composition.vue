<template>
    <div id="app" class="barcodeStyle">
        <ejs-dotcodegenerator

              :width="width"
              :height="height"
              :value="value"
              :enableGS1="enableGS1"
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
const value = '(01)09506000134376(17)271231(10)LOT001(21)SN000001';
const enableGS1 = true;
</script>
