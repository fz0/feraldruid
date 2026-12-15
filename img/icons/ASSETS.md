# 游戏技能图标

五种形态共用以下两张原版技能图标。形态切换时保留潜行状态。

## 潜行 / Prowl

- 文件：`ability_druid_prowl.jpg`（56 × 56，原图下载，未修改）
- 技能 ID：5215
- 图标名：`ability_druid_prowl`
- 技能资料：https://www.wowhead.com/spell=5215/prowl
- 图标资料：https://www.wowhead.com/icon=514640/ability-druid-prowl
- 下载地址：https://wow.zamimg.com/images/wow/icons/large/ability_druid_prowl.jpg
- 来源：魔兽世界游戏素材，版权归 Blizzard Entertainment；文件由 Wowhead CDN 提供。
- 用途：未潜行状态下显示。

## 潜行激活状态

- 文件：`spell_nature_invisibilty.jpg`（56 × 56，原图下载，未修改）
- 图标名：`Spell_Nature_Invisibilty`（名称原拼写如此）
- 下载地址：https://wow.zamimg.com/images/wow/icons/large/spell_nature_invisibilty.jpg
- 状态映射参考：https://octowow.st/git/brues/SuperCleveRoidMacros/src/commit/c279fb6007d2c4896363525ff468b5823c0605a6/Init.lua
- 参考代码中的 `auraTextures` 将 Prowl 映射至此图；该证据来自经典客户端插件实现，不代表逐版本核验了正式服 UI。
- 用途：进入潜行后显示；按钮取消或摸猫解除潜行均恢复 `ability_druid_prowl`。
- 来源：魔兽世界游戏素材，版权归 Blizzard Entertainment；文件由 Wowhead CDN 提供。
