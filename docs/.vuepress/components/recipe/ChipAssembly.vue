<template>
  <div class=crafting-preview>
    <div class="crafting-grid">
        <div class="input1"><Item v-if="slot_1" :name="slot_1"/></div>
        <div class="input2"><Item v-if="slot_2" :name="slot_2"/></div>
        <div class="input-chip"><Item v-if="chip" :name="chip"/></div>
        <div class="input3"><Item v-if="slot_3" :name="slot_3"/></div>
        <div class="input4"><Item v-if="slot_4" :name="slot_4"/></div>
    </div>
    <div class="crafting-progress-wrapper">
      <tooltip-item v-if="time" :item_name="time + 's'">
        <div class=crafting-arrow>&#8594;</div>
      </tooltip-item>
      <div v-else class=crafting-arrow>&#8594;</div>


      <tooltip-item v-if="energy" :item_name="energy + ' E'">
        <IconEnergy/>
      </tooltip-item>
      <IconEnergy v-else/>
    </div>


    <tooltip-count v-if="amount" :count="amount">
      <Item class="crafting-result" width="64px" height="64px" :name="result" :offset="-100"/>
    </tooltip-count>
    <Item v-else class="crafting-result" width="64px" height="64px" :name="result" :offset="-100"/>
  </div>
</template>
  
<script>
import Item from "../Item.vue";
import IconEnergy from "../icon/IconEnergy.vue";

export default {
  components: {IconEnergy, Item},
  props: {
    slot_1: {
      type: String,
    },
    slot_2: {
      type: String,
    },
    slot_3: {
      type: String,
    },
    slot_4: {
      type: String,
    },
    chip: {
      type: String,
    },
    result: {
      type: String,
    },
    amount: {
      type: [String, Number]
    },
    time: {
      type: [String, Number]
    },
    energy: {
      type: [String, Number]
    }
  }
}

</script>

<style scoped>
.crafting-preview {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 519px;
  margin-inline: auto;
  
}
.crafting-arrow {
  color: var(--vp-c-accent);
  font-size: 40px;
  font-weight: 100;
}
.crafting-result {
  border: 1px solid var(--vp-c-accent);
  border-radius: 5px;
  padding: 4px;
  width: 64px;
  height: 64px;
}

.crafting-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  grid-template-rows: repeat(4, 1fr);
  gap: 14px;
  border-radius: 10px;
  overflow: visible;
}
.crafting-grid > div {
  border: 1px solid var(--vp-c-accent);
  background-color: var(--vp-c-control);
  width: 52px;
  height: 52px;
  border-radius: 10px;
  display: flex;
  align-content: center;
  justify-items: center;
  padding: 5px;
}
.input1 {
  grid-column: span 2 / span 2;
  grid-row: span 2 / span 2;
}

.input-chip {
  grid-column: span 2 / span 2;
  grid-row: span 2 / span 2;
  grid-column-start: 3;
  grid-row-start: 2;
}

.input2 {
  grid-column: span 2 / span 2;
  grid-row: span 2 / span 2;
  grid-column-start: 1;
  grid-row-start: 3;
}

.input3 {
  grid-column: span 2 / span 2;
  grid-row: span 2 / span 2;
  grid-column-start: 5;
  grid-row-start: 1;
}

.input4 {
  grid-column: span 2 / span 2;
  grid-row: span 2 / span 2;
  grid-column-start: 5;
  grid-row-start: 3;
}

.crafting-progress-wrapper  svg {
  fill: var(--vp-c-accent);
}
.crafting-progress-wrapper {
  display: flex;
  flex-direction: column;
}

</style>