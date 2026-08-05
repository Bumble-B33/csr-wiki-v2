# Batteries

Batteries can be used to store Energy.

<ImgInfo>
  <template v-slot:img>
        <Item name="small_battery"/>
  </template>
  <template v-slot:info>
    Empty Battery.
  </template>
</ImgInfo>
<ImgInfo>
  <template v-slot:img>
    <Item name="small_battery_(Full)"/>
  </template>
  <template v-slot:info>
    Fully charged Battery
  </template>
</ImgInfo>

<ImgInfo>
  <template v-slot:img>
    <Item name="large_battery"/>
  </template>
  <template v-slot:info>
    Empty Battery.
  </template>
</ImgInfo>
<ImgInfo>
  <template v-slot:img>
    <Item name="large_battery_(Full)"/>
  </template>
  <template v-slot:info>
    Fully charged battery
  </template>
</ImgInfo>

## Obtaining

::: details Recipes
<recipe-crafting
slot_2="iron_ingot"
slot_4="iron_ingot" slot_5="redstone" slot_6="iron_ingot"
slot_7="iron_ingot" slot_8="iron_ingot" slot_9="iron_ingot"
result="small_battery"/>

<hr class="recipe-divider"/>

<recipe-crafting
slot_2="small_battery" slot_5="small_battery"
result="large_battery"/>
:::