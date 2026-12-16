<template>
    <div id="app" class="barcodeStyle">
        <ejs-dotcodegenerator

              :width="width"
              :height="height"
              :value="value"
              :mode="mode"
            ></ejs-dotcodegenerator>


    </div>
</template>
<style>
.barcodeStyle { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 20px; }
</style>
<script setup>
import { ref } from "vue";
import { DotCodeGeneratorComponent as EjsDotcodegenerator } from '@syncfusion/ej2-vue-barcode-generator';

const width = '300px';
const height = '150px';
const value = 'Syncfusion';
const mode = 'Canvas';
</script>
