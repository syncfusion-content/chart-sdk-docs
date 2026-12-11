<template>
    <div id="app" class="barcodeStyle">
        <ejs-dotcodegenerator

              :width="width"
              :height="height"
              :value="value"
              @invalid="onInvalid"
            ></ejs-dotcodegenerator>

        <p role="alert">{{ errorMessage }}</p>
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
    data() { return { width: '300px', height: '150px', value: '', errorMessage: "" }; },
    methods: { onInvalid(args) { this.errorMessage = args.message; } }
}
</script>
