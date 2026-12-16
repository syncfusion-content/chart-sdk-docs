<template>
    <div id="app" class="barcodeStyle">
        <ejs-dotcodegenerator

              :width="width"
              :height="height"
              :value="value"
              :columns="columns"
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
const height = '180px';
const value = 'Inventory-12345';
const columns = 20;
</script>
