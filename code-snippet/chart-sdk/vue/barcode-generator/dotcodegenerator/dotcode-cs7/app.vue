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
<script>
import { DotCodeGeneratorComponent as EjsDotcodegenerator } from '@syncfusion/ej2-vue-barcode-generator';

export default {
    name: "App",
    components: { "ejs-dotcodegenerator": EjsDotcodegenerator },
    data() { return { width: '300px', height: '150px', value: 'Syncfusion', mode: 'Canvas' }; },
}
</script>
