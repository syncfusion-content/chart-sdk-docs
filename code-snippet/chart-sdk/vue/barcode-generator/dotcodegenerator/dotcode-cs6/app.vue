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
<script>
import { DotCodeGeneratorComponent as EjsDotcodegenerator } from '@syncfusion/ej2-vue-barcode-generator';

export default {
    name: "App",
    components: { "ejs-dotcodegenerator": EjsDotcodegenerator },
    data() { return { width: '350px', height: '180px', value: 'LOT001', displayText: { text: "Product Lot", visibility: true, position: "Bottom", alignment: "Center" }, margin: { left: 10, right: 10, top: 10, bottom: 10 } }; },
}
</script>
