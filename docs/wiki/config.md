# Configuration

Config settings are modified via external files located in your world or config folders.
File location differs by mod loader:

| Key                       |     Values     | Default | Description                                                                      |
|---------------------------|:--------------:|--------:|----------------------------------------------------------------------------------|
| `claySoldierMenuModify`   | `true`/`false` | `false` | Allows editing a Clay Soldier's inventory via the menu. May result in item loss. |
| `hamsterWheelCapacity`    |     `> 0`      |  `3000` | Total energy storage capacity of the Hamster Wheel Block                         |
| `hamsterWheelSpeed`       |     `> 0`      |     `1` | Energy generated per tick by the Hamster Wheel Block                             |
| `shearBladeRecipeEnabled` | `true`/`false` |  `true` | Enables or Disables the Crafting of Shear Blades from Shears                     |
| `soldierDropInventory`    | `true`/`false` |  `true` | Whether Clay Soldiers should drop their Inventory on death                       |
| `soldierDropSelf`         |    `[0,1]`     |   `0.5` | Chance for Clay Soldiers to drop them self on death                              |
| `soldierPlayerDropSelf`   |    `[0,1]`     |     `1` | Chance for Clay Soldiers to drop them self when killed by a player               |


:::code-tabs#config-location

@tab NeoForge

```bash:no-line-numbers
└─ config
   └─ csr-server.toml
```


@tab Fabric

```bash:no-line-numbers
└─ config
   └─ csr.properties
```

:::