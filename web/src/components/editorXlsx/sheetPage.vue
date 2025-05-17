<script setup lang="ts">
import '@grapecity-software/spread-sheets/styles/gc.spread.sheets.excel2016colorful.css';

import * as GC from '@grapecity-software/spread-sheets';
import { GcSpreadSheets, GcWorksheet } from '@grapecity-software/spread-sheets-vue';
function initWorkbook(spread: GC.Spread.Sheets.Workbook) {
  const sheet = spread.getActiveSheet();
  sheet.getCell(0, 0).vAlign(GC.Spread.Sheets.VerticalAlign.center).value('Hello SpreadJS');
}
</script>

<template>
  <div id="spread-host">
    <GcSpreadSheets host-class="spreadHost" @workbook-initialized="initWorkbook">
      <GcWorksheet></GcWorksheet>
    </GcSpreadSheets>
  </div>
</template>

<style>
.spreadHost {
  width: 800px;
  height: 800px;
}
</style>
