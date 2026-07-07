# FogDustry Remastered

> *"When the fog consumed the world — the factories kept running."*

A remaster of the **FogDustry** content mod for [Mindustry](https://mindustrygame.github.io/) — cleaned up,
restructured to the canonical Mindustry mod layout, with fixed `mod.hjson`, consistent content names,
working unit definitions and proper localization bundles (English / Russian / Ukrainian).

---

## About

FogDustry is an hjson content mod about fog, darkness and atmospheric technologies.
Energy is extracted from unstable fog matter, factories churn out fog-powered units, and
a doom launcher waits for the moment the mist gets too thick.

**Supported:** Mindustry **V8 / build 153+** · Android · Windows · Linux.

---

## Content

- **Item:** FogOre
- **Liquid:** FogLiquid
- **Ore:** FogOre overlay
- **Power:** Fog Reactor (reactor-style explosion on overload)
- **Turrets:** Lite Turret, Lite Liquid Turret, Repair Fog, Fog Doom Launcher
- **Factories / Reconstructors:** FogUnits T1, T2 Fog Factory, T3 Fog Factory, T4/T5 ShieldFog Factory
- **Status effects:** Depressia, Lethality, Sick, Inspiration
- **Weather:** FogStorm
- **Units (15):**
  - Main line — Fog, FogLite, FogWalk, FogBomb, FogKadze, AirShipFog, CodeFog
  - Doctors — FogDoctor, FogTDoctor
  - Shields — ShieldFog, ShieldFogHD, ShieldFogHDR, ShieldFogRTX, ShieldFogRTXHD
  - Super unit — FogTitan
- **Scripts:** death-explosion logic for AirShipFog and FogBomb.

### Unit progression

```
FogUnits T1 ──► fog · foglite · fogwalk · fogbomb · fogdoctor · shieldfog
T2 Fog Factory ──► fog→fogkadze · fogdoctor→fogtdoctor · shieldfog→shieldfoghd
T3 Fog Factory ──► fogtdoctor→airshipfog · fogbomb→codefog · foglite→fogtitan · shieldfoghd→shieldfoghdr
T4 ShieldFog Factory ──► shieldfoghdr→shieldfogrtx
T5 ShieldFog Factory ──► shieldfogrtx→shieldfogrtxhd
```

---

## Project structure

```
FogDustry-Remastered/
├── mod.hjson                # mod metadata (internal name: fogdustry)
├── icon.png
├── bundles/                 # localization
│   ├── bundle.properties        # English (default)
│   ├── bundle_ru.properties     # Russian
│   └── bundle_uk.properties     # Ukrainian
├── content/
│   ├── items/               # fogore
│   ├── liquids/             # fogliquid
│   ├── status/              # depressia, inspiration, lethality, sick
│   ├── weathers/            # fogstorm
│   ├── blocks/
│   │   ├── ores/            # fog-ore
│   │   ├── power/           # fog-reactor
│   │   ├── turrets/         # lite-turret, lite-liquid-turret, repair-fog, fog-doom-launcher
│   │   └── factories/       # fog-units-t1, t2/t3-fog-factory, t4/t5-shieldfog-factory
│   └── units/               # 15 unit definitions
├── sprites/                 # PNG assets (region name = content name)
└── scripts/                 # main.js, airshipfog.js
```

### Naming convention

The mod's internal name in `mod.hjson` is **`fogdustry`** (lowercase). Mindustry prefixes every
piece of content with it, so a block named `lite-turret` becomes `fogdustry-lite-turret`. Bundle keys
must match exactly, e.g.:

```
block.fogdustry-lite-turret.name=Lite Turret
unit.fogdustry-fogtitan.description=A gigantic mech of destruction.
```

Sprite files are named after the content (`fog.png`, `fog-reactor.png`, …) plus a `-cell.png` team
sprite for flying units.

---

## Installation

**Android:** download the mod `.zip`, open Mindustry → *Mods* → *Import mod* → enable it.

**Desktop (Windows / Linux):** drop the folder (or `.zip`) into your Mindustry `mods/` directory:

```
<Mindustry data folder>/mods/
```

Then enable the mod in-game and restart.

---

## Modding this mod

FogDustry is a pure hjson/JS content mod — no compilation needed. Edit the `.hjson` files under
`content/`, add matching sprites to `sprites/`, and add translations to `bundles/`. Useful references
consulted while building this remaster:

- Mindustry Wiki — Modding: <https://mindustrygame.github.io/wiki/modding/1-modding/>
- Mindustry Wiki — Mod files & `mod.hjson`: <https://mindustrygame.github.io/wiki/modding/3-modfiles/>
- Mindustry Wiki — Content types: <https://mindustrygame.github.io/wiki/modding/4-contenttypes/>
- Mindustry Wiki — Bundles / localization: <https://mindustrygame.github.io/wiki/modding/6-bundles/>
- Official bundles reference: <https://github.com/Anuken/Mindustry/tree/master/core/assets/bundles>
- hjson mod template: <https://github.com/Fat-Bird-Owner/Mindustry-mod-template-hjson>
- hjson content examples (MEEPofFaith): <https://github.com/MEEPofFaith/mindustry-hjson-examples-mod>
- Full example mods: Viridium, Rospule, Allure (GitHub)

---

## Credits

- **Author:** ЕЕее1406 — YouTube: *LogicDustryJS* · Telegram: [t.me/LogicDustryJS](https://t.me/LogicDustryJS)
- Original repository: **FogDustry-Full-Edition**

---

## Development status

> ⚠️ The mod is in active development. Balance and mechanics may change.

`visibility: 4%` · `fog density: critical` · `reactor status: unstable`

🌫️ **Welcome to FogDustry.**

---

<details>
<summary>🇷🇺 Русская версия</summary>

# FogDustry Remastered

Ремастер контент-мода **FogDustry** для [Mindustry](https://mindustrygame.github.io/): наведён порядок,
структура приведена к каноничному виду, исправлен `mod.hjson`, согласованы имена контента, добавлены
рабочие определения юнитов и корректные локализации (английский / русский / украинский).

**Поддержка:** Mindustry **V8 / build 153+** · Android · Windows · Linux.

### Контент

- **Предмет:** FogOre · **Жидкость:** FogLiquid · **Руда:** покрытие FogOre
- **Энергия:** Fog Reactor (взрывается как реактор при перегреве)
- **Турели:** Lite Turret, Lite Liquid Turret, Repair Fog, Fog Doom Launcher
- **Фабрики/реконструкторы:** FogUnits T1, T2/T3 Fog Factory, T4/T5 ShieldFog Factory
- **Статусы:** Депрессия, Летальность, Больной, Вдохновение · **Погода:** FogStorm
- **Юниты (15):** Fog, FogLite, FogWalk, FogBomb, FogKadze, AirShipFog, CodeFog, FogDoctor, FogTDoctor,
  ShieldFog, ShieldFogHD, ShieldFogHDR, ShieldFogRTX, ShieldFogRTXHD, FogTitan

### Установка

- **Android:** скачать `.zip`, открыть Mindustry → *Моды* → *Импорт* → включить.
- **ПК:** переместить папку/`.zip` в каталог `mods/` игры и включить мод.

### Автор

👑 **ЕЕее1406** — YouTube: *LogicDustryJS* · Telegram: [t.me/LogicDustryJS](https://t.me/LogicDustryJS)

</details>
