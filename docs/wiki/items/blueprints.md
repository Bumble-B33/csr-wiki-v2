# Blueprints

## Easel

<ImgInfo>
  <template v-slot:img>
    <Item name="easel"/>
  </template>
  <template v-slot:info>
    Can display a Blueprint. Right click with a Block required in the Blueprint to place it at the correct position. 
  </template>
</ImgInfo>

::: details Easel Recipe
<recipe-crafting
slot_2="stick"
slot_4="stick" slot_5="stick" slot_6="stick"
slot_7="stick" slot_9="stick"
result="easel"/>
:::

## Escritoire

<ImgInfo>
  <template v-slot:img>
    <Item name="escritoire"/>
  </template>
  <template v-slot:info>
    Used for obtaining Blueprints. 
  </template>
</ImgInfo>

::: details Escritoire Recipe
<recipe-crafting
slot_1="blueprint_page" slot_2="blueprint_page"
slot_4="oak_planks" slot_5="oak_planks"
slot_7="oak_planks" slot_8="oak_planks"
result="escritoire"/>
:::

## Blueprint Page

<ImgInfo>
  <template v-slot:img>
    <Item name="blueprint_page"/>
  </template>
  <template v-slot:info>
    Empty Blueprint.
  </template>
</ImgInfo>

<ImgInfo>
  <template v-slot:img>
    <Item name="farm_blueprint"/>
  </template>
  <template v-slot:info>
    Blueprint of a farm.
  </template>
</ImgInfo>


::: details Blueprint Page Recipe
<recipe-crafting
slot_2="lapis_lazuli"
slot_5="paper"
slot_8="clay_ball"
result="blueprint_page"/>
:::