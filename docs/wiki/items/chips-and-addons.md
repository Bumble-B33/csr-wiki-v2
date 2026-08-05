# Chip and Addons

<ImgInfo>
  <template v-slot:img>
    <Item name="fishing_chip"/>
  </template>
  <template v-slot:info>
    Chips can be given to Clay Soldier to force them to complete a specific task.
  </template>
</ImgInfo>

| Name                                        |                                     | Job                                                                                                                                                                                                       |
|---------------------------------------------|-------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Dig Chip                                    | <Item name="dig_chip"/>             | The Soldier will the a hole around the specified postion ([Set with the Clay Brush](./clay-brush#poi-mode)).                                                                                              |
| Pick Up Items Chip                          | <Item name="pick_up_items_chip"/>   | The Soldier will pick up items and deposit the at the specified container ([Set with the Clay Brush](./clay-brush#poi-mode)).                                                                             |
| Plant Seeds Chip                            | <Item name="plant_seeds_chip"/>     | The Soldier will take seeds from the the specified container ([Set with the Clay Brush](./clay-brush#poi-mode)) and plant them .                                                                          |
| Harvest Chip                                | <Item name="harvest_crops_chip"/>   | The Soldier will break nearby crops.                                                                                                                                                                      |
| Fishing Chip                                | <Item name="fishing_chip"/>         | Two Soldiers will start fishing, requieres a `Fishing Rod`.                                                                                                                                               |
| Combat Chip                                 | <Item name="combat_chip"/>          | The Soldier now attacks the same target as its owner.                                                                                                                                                     |
| Combat Chip With Monster Addon              | <Item name="target_monsters_chip"/> | The Soldier now attack neabry monsters.                                                                                                                                                                   |
| Combat Chip With Animal Addon               | <Item name="target_animals_chip"/>  | The Soldier now attack neabry animals.                                                                                                                                                                    |
| Combat Chip With Animal and No Babies Addon | <Item name="target_animals_chip"/>  | The Soldier now only attack neabry adult animals.                                                                                                                                                         |
| Blueprint Chip                              | <Item name="blueprint_chip"/>       | The Soldier will no build any [Blueprint](./blueprints#blueprint-page) in a neraby [Easle](./blueprints#easel). Requires a Storage to take Items from. ([Set with the Clay Brush](./clay-brush#poi-mode)) |
| Bee Keeping Chip                            | <Item name="bee_keeping_chip"/>     | The Soldier will harvest honey from any nearby be hive. Requires a Storage to get Shears or Glass Bottles from. ([Set with the Clay Brush](./clay-brush#poi-mode))                                        |
| Electrician Chip                            | <Item name="electrician_chip"/>     | The Soldier will charge any a selected Block with energy ([Set with the Clay Brush](./clay-brush#poi-mode)). Requires in a [Charging Pad](./charging_pad) nearby.                                         |


## Addons

<ImgInfo>
  <template v-slot:img>
    
  </template>
  <template v-slot:info>
    Addons can be applied to Chips to improve or change their functionality.
  </template>
</ImgInfo>

| Addon                |                                           | Functionality                                               | Applicable to                                                                                                                                                                                                      |
|----------------------|-------------------------------------------|-------------------------------------------------------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Range Addon          | <Item name="range_addon"/>                | Increase the range of job.                                  | <div style="display: flex; align-items: center; justify-content: flex-start"><Item name="pick_up_items_chip"/> <Item name="plant_seeds_chip"/> <Item name="harvest_crops_chip"/> <Item name="fishing_chip"/></div> |
| No Break Addon       | <Item name="no_break_addon"/>             | Prevents Soldiers from taking breaks.                       | <div style="display: flex; align-items: center; justify-content: flex-start"><Item name="pick_up_items_chip"/> <Item name="plant_seeds_chip"/> <Item name="harvest_crops_chip"/> <Item name="fishing_chip"/></div> |
| Treasury Addon       | <Item name="treasury_addon"/>             | Allows for fishing treasure.                                | <Item name="fishing_chip"/>                                                                                                                                                                                        |
| Target Animals       | <Item name="target_animals_addon"/>       | Soldier will now only target animals                        | <Item name="combat_chip"/>                                                                                                                                                                                         |
| Target Monsters      | <Item name="target_monsters_addon"/>      | Soldier will now only target monsters                       | <Item name="combat_chip"/>                                                                                                                                                                                         |
| Target ignore Babies | <Item name="target_ignore_babies_addon"/> | Soldier will now only target adult animals                  | <Item name="target_animals_chip"/>                                                                                                                                                                                 |
| Acceleration I       | <Item name="acceleration_I_addon"/>       | Slightly increase the speed of which a job will be executed | <div style="display: flex; align-items: center; justify-content: flex-start"><Item name="poi_chip"/> <Item name="fishing_chip"/> <Item name="electrician_chip"/></div>                                             |
| Acceleration II      | <Item name="acceleration_II_addon"/>      | Greatly Increase the speed of which a job will be executed  | <div style="display: flex; align-items: center; justify-content: flex-start"><Item name="poi_chip"/> <Item name="fishing_chip"/> <Item name="electrician_chip"/></div>                                             |


## Obtaining

Chips can can be crafted using the Chip Assembler.

::: details Chip Assembler Recipe
<recipe-crafting
slot_2="iron_ingot"
slot_4="iron_ingot" slot_5="redstone" slot_6="iron_ingot"
slot_7="stone" slot_8="iron_ingot" slot_9="large_battery"  
result="chip_assembler"/>
:::

The Chip Assembler requires power to function. For this a [Hamster Wheel](./hamster-wheel.md#generating-power) can be used.

![Chip Assembler Creating a Chip](../../assets/chip_assembler_working.png)


::: details Chip Recipes
<recipe-chip-assembly
slot_1="iron_ingot"
slot_2="iron_ingot" chip="redstone" slot_3="iron_ingot"
slot_4="stone" energy="720" time="4.5"
result="chip_assembler" amount="8"/>
<hr class="recipe-divider"/>
<recipe-chip-assembly 
slot_1="gold_ingot"
slot_2="lapis_lazuli" chip="blank_chip" energy="720" time="4.5"
result="poi_chip"/>
<hr class="recipe-divider"/>
<recipe-chip-assembly 
slot_1="gold_ingot"
slot_2="stone_hoe" chip="blank_chip" energy="720" time="4.5"
result="harvest_crops_chip"/>
<hr class="recipe-divider"/>
<recipe-chip-assembly 
slot_1="iron_ingot"
slot_2="stone_hoe" slot_3="wheat_seeds" chip="blank_chip" energy="720" time="4.5"
result="plant_seeds_chip"/>
<hr class="recipe-divider"/>
<recipe-chip-assembly 
slot_1="iron_ingot"
slot_2="bundle" chip="blank_chip" energy="720" time="4.5"
result="pick_up_items_chip"/>
<hr class="recipe-divider"/>
<recipe-chip-assembly 
slot_1="gold_ingot"
slot_2="iron_pickaxe" chip="blank_chip" energy="1200" time="7.5"
result="dig_chip"/>
<hr class="recipe-divider"/>
<recipe-chip-assembly 
slot_1="iron_ingot"
slot_2="fishing_rod" chip="blank_chip" energy="1200" time="7.5"
result="fishing_chip"/>
<hr class="recipe-divider"/>
<recipe-chip-assembly 
slot_1="gold_ingot"
slot_2="iron_sword" chip="blank_chip" energy="1200" time="7.5"
result="combat_chip"/>

<hr class="recipe-divider"/>
<recipe-chip-assembly 
slot_1="honeycomb"
slot_2="honeycomb" slot_3="iron_ingot" slot_4="iron_ingot" chip="blank_chip" energy="1200" time="7.5"
result="bee_keeping_chip"/>

<hr class="recipe-divider"/>
<recipe-chip-assembly 
slot_1="redstone" slot_2="redstone"
slot_3="iron_ingot" slot_4="iron_ingot" chip="blank_chip" energy="1200" time="7.5"
result="electrician_chip"/>

:::

::: details Addons
<recipe-chip-assembly
slot_1="iron_ingot"
slot_2="red_dye" chip="clay_ball" energy="540" time="4.5"
result="blank_addon" amount="4"/>

<hr class="recipe-divider"/>
<recipe-chip-assembly
slot_1="gold_ingot"
slot_2="bread" chip="blank_addon" energy="1200" time="7.5"
result="no_break_addon"/>

<hr class="recipe-divider"/>
<recipe-chip-assembly
slot_1="gold_ingot"
slot_2="stick" chip="blank_addon" energy="1200" time="7.5"
result="range_addon"/>

<hr class="recipe-divider"/>
<recipe-chip-assembly
slot_1="gold_ingot"
slot_2="nautilus_shell" chip="blank_addon" energy="1200" time="7.5"
result="treasury_addon"/>

<hr class="recipe-divider"/>
<recipe-chip-assembly
slot_1="gold_ingot"
slot_2="porkchop" chip="blank_addon" energy="1200" time="7.5"
result="target_animals_addon"/>

<hr class="recipe-divider"/>
<recipe-chip-assembly
slot_1="gold_ingot"
slot_2="rotten_flesh" chip="blank_addon" energy="1200" time="7.5"
result="target_monsters_addon"/>

<hr class="recipe-divider"/>
<recipe-chip-assembly
slot_1="gold_ingot"
slot_2="egg" chip="blank_addon" energy="1200" time="7.5"
result="target_ignore_babies_addon"/>

<hr class="recipe-divider"/>
<recipe-chip-assembly
slot_1="gold_ingot"
slot_3="sugar" slot_4="sugar" chip="blank_addon" energy="945" time="6.75"
result="acceleration_I_addon"/>

<hr class="recipe-divider"/>
<recipe-chip-assembly
slot_1="gold_ingot"
slot_3="sugar" slot_4="sugar" chip="acceleration_I_addon" energy="1200" time="7.5"
result="acceleration_II_addon"/>

:::