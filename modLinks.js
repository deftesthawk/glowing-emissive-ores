// Object storing mod links by platform
const ModLinks = {
    // Requirements ###################################################################################################
    "Glowing Emissive Ores - Resource Pack": {
        CurseForge: "https://www.curseforge.com/minecraft/texture-packs/glowing-emissive-ores",
        Modrinth: "https://modrinth.com/resourcepack/glowing-emissive-ores"
    },
    "Glowing Emissive Ores - Mod": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/glowing-emissive-ores-definitive-edition/",
        Modrinth: "https://modrinth.com/mod/glowing-emissive-ores-definitive-edition/"
    },
    "Continuity": {
      CurseForge: "https://www.curseforge.com/minecraft/mc-mods/continuity",
      Modrinth: "https://modrinth.com/mod/continuity"
    },
    "Sinytra Connector": {
      CurseForge: "https://www.curseforge.com/minecraft/mc-mods/sinytra-connector",
      Modrinth: "https://modrinth.com/mod/connector"
    },
    "NeoContinuity": {
      CurseForge: "https://www.curseforge.com/minecraft/mc-mods/neocontinuity",
      Modrinth: "https://modrinth.com/mod/neocontinuity"
    },
    "Sodium": {
      CurseForge: "https://www.curseforge.com/minecraft/mc-mods/sodium",
      Modrinth: "https://modrinth.com/mod/sodium"
    },
    "Indium": {
      CurseForge: "https://www.curseforge.com/minecraft/mc-mods/indium",
      Modrinth: "https://modrinth.com/mod/indium"
    },
    "Embeddium": {
      CurseForge: "https://www.curseforge.com/minecraft/mc-mods/embeddium",
      Modrinth: "https://modrinth.com/mod/embeddium"
    },
    "Glowing Emissive Ores - Fusion": {
      CurseForge: "https://www.curseforge.com/minecraft/texture-packs/glowing-emissive-ores-fusion",
      Modrinth: "https://modrinth.com/resourcepack/glowing-emissive-ores-fusion"
    },
    "Fusion": {
      CurseForge: "https://www.curseforge.com/minecraft/mc-mods/fusion-connected-textures",
      Modrinth: "https://modrinth.com/mod/fusion-connected-textures"
    },
    "MoreMCMeta (Forge)": {
      CurseForge: "https://www.curseforge.com/minecraft/mc-mods/moremcmeta",
      Modrinth: "https://modrinth.com/mod/moremcmeta"
    },
    "MoreMCMeta Emissive Textures (Forge)": {
      CurseForge: "https://www.curseforge.com/minecraft/mc-mods/moremcmeta-emissive-forge",
      Modrinth: "https://modrinth.com/mod/moremcmeta-emissive"
    },
    "MoreMCMeta (Fabric)": {
      CurseForge: "https://www.curseforge.com/minecraft/mc-mods/moremcmeta-fabric",
      Modrinth: "https://modrinth.com/mod/moremcmeta"
    },
    "MoreMCMeta Emissive Textures (Fabric)": {
      CurseForge: "https://www.curseforge.com/minecraft/mc-mods/moremcmeta-emissive-fabric",
      Modrinth: "https://modrinth.com/mod/moremcmeta-emissive"
    },
    "Connectedness": {
      CurseForge: "https://www.curseforge.com/minecraft/mc-mods/connectedness",
      Modrinth: "https://modrinth.com/mod/connectedness"
    },
    "Rubidium": {
      CurseForge: "https://www.curseforge.com/minecraft/mc-mods/rubidium",
      Modrinth: "https://modrinth.com/mod/rubidium"
    },
    "OptiFine": {
      CurseForge: "https://optifine.net/downloads",
      Modrinth: null
    },
    "OptiFabric": {
      CurseForge: "https://www.curseforge.com/minecraft/mc-mods/optifabric",
      Modrinth: null
    },
};
const SupportedMods = {
    // Supported ######################################################################################################
    "Actually Additions": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/actually-additions",
        Modrinth: "https://modrinth.com/mod/actually-additions"
    },
    "Ad Astra": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/ad-astra",
        Modrinth: "https://modrinth.com/mod/ad-astra"
    },
    "Advent of Ascension": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/advent-of-ascension-nevermine",
        Modrinth: "https://modrinth.com/mod/adventofascension"
    },
    "Aerial Hell": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/aerial-hell",
        Modrinth: "https://modrinth.com/mod/aerial-hell"
    },
    "Aether Addon: Overworld Ores": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/aether-overworld-ores",
        Modrinth: "https://modrinth.com/mod/aether-overworld-ores"
    },
    "Aether: Basic Ores": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/aether-basic-ores",
        Modrinth: "https://modrinth.com/mod/aether-basic-ores"
    },
    "Aether's Delight": {
        CurseForge: null,
        Modrinth: "https://modrinth.com/mod/the-aethers-delight"
    },
    "Alex's Caves": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/alexs-caves",
        Modrinth: "https://modrinth.com/mod/alexs-caves"
    },
    "Alex's Mobs Delight": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/alexs-mobs-delight",
        Modrinth: null
    },
    "All The Modium": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/allthemodium",
        Modrinth: null,
    },
    "All The Ores": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/ato",
        Modrinth: null,
    },
    "Amy's Soda Mod": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/shinyys-soda-mod",
    Modrinth: "https://modrinth.com/mod/amys-soda-mod"
    },
    "Ancient Aether": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/ancient-aether",
        Modrinth: "https://modrinth.com/mod/ancient-aether"
    },
    "Ancient Elements": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/ancient-elements",
        Modrinth: "https://modrinth.com/mod/ancient-elements-mod"
    },
    "Antarchy": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/antarchy",
        Modrinth: "https://modrinth.com/mod/antarchy"
    },
    "Applied Energistics 2": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/applied-energistics-2",
        Modrinth: "https://modrinth.com/mod/ae2"
    },
    "Armageddon": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/armageddon",
        Modrinth: "https://modrinth.com/mod/armageddon"
    },
    "Armamentarium": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/armamentarium",
        Modrinth: null
    },
    "Artemis' Overworld Quartz Ore (Forge + Fabric)": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/artemis-overworld-quartz-ore",
        Modrinth: "https://modrinth.com/mod/overworld-quartz-ore"
    },
    "Ars Nouveau": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/ars-nouveau",
        Modrinth: "https://modrinth.com/mod/ars-nouveau"
    },
    "Ascension Megamons (Cobblemon)": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/ascension-megamons",
        Modrinth: "https://modrinth.com/mod/ascension-megamons"
    },
    "Astral Dimension": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/astral-dimension",
        Modrinth: null
    },
    "Atlantis": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/atlantis",
        Modrinth: "https://modrinth.com/mod/atlantis"
    },
    "Basic End Ores": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/basic-end-ores",
        Modrinth: null,
    },
    "Basic Nether Ores": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/basic-nether-ores",
        Modrinth: "https://modrinth.com/mod/basic-nether-ores"
    },
    "BBL Utility": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/bbl-opolis-utility",
        Modrinth: null,
    },
    "BetterEnd": {
    CurseForge: "https://curseforge.com/minecraft/mc-mods/betterend",
    Modrinth: "https://modrinth.com/mod/betterend"
    },
    "Better End Potato Edition": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/better-end-potato-edition",
    Modrinth: null,
    },
    "BetterNether": {
    CurseForge: "https://curseforge.com/minecraft/mc-mods/betternether",
    Modrinth: "https://modrinth.com/mod/betternether"
    },
    "Bexla's Enhanced Ores": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/bexlas-enhanced-ores",
    Modrinth: null,
    },
    "Bigger Reactors": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/biggerreactors",
    Modrinth: null,
    },
    "Blast from the Past": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/bftp",
    Modrinth: "https://modrinth.com/mod/blast-from-the-past"
    },
    "Blue Skies": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/blue-skies",
    Modrinth: "https://modrinth.com/mod/blue-skies"
    },
    "Born in Chaos": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/born-in-chaos",
    Modrinth: "https://modrinth.com/mod/borninchaos"
    },
    "Bronze": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/bronze-mod",
    Modrinth: "https://modrinth.com/mod/bronze"
    },
    "Buddycards": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/buddycards",
    Modrinth: "https://modrinth.com/mod/buddycards"
    },
    "Butchery": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/butchery",
    Modrinth: "https://modrinth.com/mod/butchery"
    },
    "ByteBuddies": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/bytebuddies",
        Modrinth: null
    },
    "Call of Yucután": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/call-of-yucutan",
    Modrinth: "https://modrinth.com/mod/call-of-yucutan"
    },
    "Caverns & Chasms": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/caverns-and-chasms",
    Modrinth: "https://modrinth.com/mod/caverns-and-chasms"
    },
    "Celestisynth: Wishes and Hells": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/celestisynth",
    Modrinth: null
    },
    "ChinjufuMod +JapaneseBlock": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/chinjufumod",
    Modrinth: null
    },
    "Cinderscapes": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/cinderscapes",
    Modrinth: "https://modrinth.com/mod/cinderscapes"
    },
    "Clanging Howl": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/clanging-howl",
    Modrinth: null
    },
    "Clockwork": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/create-clockwork",
    Modrinth: "https://modrinth.com/mod/create-clockwork"
    },
    "Clustore": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/clustore",
    Modrinth: null
    },
    "Clutter": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/clutter",
    Modrinth: "https://modrinth.com/mod/clutter"
    },
    "Cobblemon": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/cobblemon",
    Modrinth: "https://modrinth.com/mod/cobblemon"
    },
    "Cobblemon: Legendary Monuments": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/legendary-monuments-cobblemon",
    Modrinth: "https://modrinth.com/mod/legendary-monuments"
    },
    "Cobblemon: Mega Showdown": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/cobblemon-mega-showdown",
    Modrinth: "https://modrinth.com/mod/cobblemon-mega-showdown"
    },
    "Cobblemore Lib": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/cobblemore-lib",
    Modrinth: "https://modrinth.com/mod/cobblemore-library"
    },
    "CobGyms - Unofficial Cobblemon Gyms": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/cobgyms",
    Modrinth: "https://modrinth.com/mod/cobgyms"
    },
    "Confluence: Otherworld": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/confluence",
    Modrinth: "https://modrinth.com/mod/confluence"
    },
    "Cosmere": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/cosmere",
    Modrinth: "https://modrinth.com/mod/cosmere"
    },
    "Craft Spawn Eggs & Spawners": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/spawn-reborn-tricky-trails",
    Modrinth: null
    },
    "Create (Forge)": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/create",
    Modrinth: "https://modrinth.com/mod/create"
    },
    "Create (Fabric)": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/create-fabric",
    Modrinth: "https://modrinth.com/mod/create-fabric"
    },
    "Create Cosmonautics": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/create-cosmonautics",
        Modrinth: "https://modrinth.com/mod/create-cosmonatics"
    },
    "Create Nuclear": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/createnuclear",
    Modrinth: "https://modrinth.com/mod/createnuclear"
    },
    "Create: Crafts & (More) Additions": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/create-more-additions",
    Modrinth: "https://modrinth.com/mod/create-more-additions"
    },
    "Create: Gunsmithing": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/cgs",
    Modrinth: "https://modrinth.com/mod/cgs"
    },
    "Create: Ironworks": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/create-ironworks",
    Modrinth: "https://modrinth.com/mod/create-ironworks"
    },
    "Create: Love & War": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/create-love-war",
    Modrinth: "https://modrinth.com/mod/create-love-war"
    },
    "Create: Metallurgy": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/create-metallurgy",
    Modrinth: "https://modrinth.com/mod/create-metallurgy"
    },
    "Create: More Features": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/create-more-features",
    Modrinth: "https://modrinth.com/mod/create-more-features"
    },
    "Create: New Age": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/create-new-age",
    Modrinth: "https://modrinth.com/mod/create-new-age"
    },
    "Create: Northstar - Redux": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/northstar-redux",
    Modrinth: "https://modrinth.com/mod/northstar-redux"
    },
    "Create: Propulsion Simulated": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/create-propulsion-simulated",
    Modrinth: "https://modrinth.com/mod/create-propulsion-simulated"
    },
    "Create: Rock & Stone": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/create-rns",
    Modrinth: "https://modrinth.com/mod/create-rns"
    },
    "Create: Tank Defenses": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/create-tank-defenses",
    Modrinth: "https://modrinth.com/mod/create-tank-defenses"
    },
    "Create: The Factory Must Grow": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/create-industry",
    Modrinth: "https://modrinth.com/mod/create-tfmg"
    },
    "Create: Unify": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/create-unify",
    Modrinth: "https://modrinth.com/mod/create-unify"
    },
    "Crystals Overhauled": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/crystals-overhauled",
    Modrinth: "https://modrinth.com/mod/crystals-overhauled"
    },
    "DarkBlades": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/darkblades",
    Modrinth: "https://modrinth.com/mod/darkblades"
    },
    "Darwin 4": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/darwin-iv-mod",
    Modrinth: "https://modrinth.com/mod/darwin-iv-mod"
    },
    "Deep Aether": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/deep-aether",
    Modrinth: "https://modrinth.com/mod/deep-aether"
    },
    "Deep Resonance": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/deep-resonance",
    Modrinth: "https://modrinth.com/mod/deep-resonance"
    },
    "Deeper and Darker": {
    CurseForge: "https://curseforge.com/minecraft/mc-mods/deeperdarker",
    Modrinth: "https://modrinth.com/mod/deeperdarker"
    },
    "Dense Mekanism": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/dense-mekanism",
    Modrinth: "https://modrinth.com/mod/dense-mekanism"
    },
    "Dense Ores": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/dense-ores-abundant",
    Modrinth: "https://modrinth.com/mod/dense-ores"
    },
    "Diamethysts!": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/diamethysts",
    Modrinth: "https://modrinth.com/mod/diamethysts!"
    },
    "Dimensional Pockets II": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/dimensional-pockets-ii",
        Modrinth: "https://modrinth.com/mod/dimensional-pockets-ii"
    },
    "DivineRPG": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/official-divinerpg",
    Modrinth: "https://modrinth.com/mod/divinerpg"
    },
    "Draconic Evolution": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/draconic-evolution",
    Modrinth: "https://modrinth.com/mod/draconic-evolution"
    },
    "Dungeons And Combat": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/dungeons-and-combat",
    Modrinth: null
    },
    "Druidcraft Regrown": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/druidcraft-regrown",
    Modrinth: null
    },
    "Dwarf's Tyranny": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/dwarfs-tyranny",
    Modrinth: null
    },
    "Easy Steel & More": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/easy-steel-forge",
    Modrinth: null
    },
    "Electrodynamics": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/electrodynamics",
    Modrinth: "https://modrinth.com/mod/electrodynamics"
    },
    "Elemental Craft": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/elemental-craft",
    Modrinth: "https://modrinth.com/mod/elemental-craft"
    },
    "Elementus": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/elementus",
    Modrinth: "https://modrinth.com/mod/elementus"
    },
    "Embers Rekindled": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/embers-rekindled",
    Modrinth: "https://modrinth.com/mod/embers"
    },
    "End Ores": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/end-ores",
    Modrinth: null
    },
    "Endelurgy": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/endelurgy",
    Modrinth: "https://modrinth.com/mod/endelurgy"
    },
    "End Reborn": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/end-reborn-mc",
    Modrinth: "https://modrinth.com/mod/end-reborn"
    },
    "Ender IO: Evolution": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/enderio-evolution",
        Modrinth: "https://modrinth.com/mod/enderio_evolution"
    },
    "Enderite CJ Edition": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/enderite-cj-edition",
    Modrinth: "https://modrinth.com/mod/enderite-cj-edition"
    },
    "Enderite Mod (Forge)": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/enderite-mod-for-forge",
    Modrinth: "https://modrinth.com/mod/enderite-mod"
    },
    "Enderite Mod (Fabric)": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/enderite-mod-for-fabric",
    Modrinth: "https://modrinth.com/mod/enderite-mod"
    },
    "Enderscape": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/enderscape",
    Modrinth: "https://modrinth.com/mod/enderscape"
    },
    "Energized Power": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/energized-power",
    Modrinth: "https://modrinth.com/mod/energized-power"
    },
    "Enlightend": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/enlightend",
    Modrinth: "https://modrinth.com/mod/enlightend"
    },
    "EnviroMine Lite": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/enviromine-lite",
    Modrinth: "https://modrinth.com/mod/enviromine-lite"
    },
    "Epic Knights: Ores and Alloys": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/epic-knights-ores-and-alloys",
    Modrinth: null
    },
    "Epic Paladins": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/epic-paladins",
    Modrinth: null
    },
    "Etcetera": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/etcetera",
    Modrinth: "https://modrinth.com/mod/etcetera"
    },
    "Eternal Starlight": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/eternal-starlight",
    Modrinth: "https://modrinth.com/mod/eternal-starlight"
    },
    "EvilCraft": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/evilcraft",
    Modrinth: "https://modrinth.com/mod/evilcraft"
    },
    "Exp Ore": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/exp-ore",
    Modrinth: "https://modrinth.com/mod/exp-ore"
    },
    "Exp Ores": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/exp-ores",
    Modrinth: "https://modrinth.com/mod/exp-ores"
    },
    "ExpOre": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/expore",
    Modrinth: "https://modrinth.com/mod/expore"
    },
    "Expanded Delight": {
    CurseForge: "https://curseforge.com/minecraft/mc-mods/expanded-delight",
    Modrinth: "https://modrinth.com/mod/expanded-delight"
    },
    "Experience Extra": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/experience-extra",
    Modrinth: "https://modrinth.com/mod/experience-extra"
    },
    "ExtraResources": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/extraresources",
    Modrinth: null
    },
    "Felsic Gear": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/felsic-gear",
        Modrinth: null
    },
    "Extreme Reactors": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/extreme-reactors",
    Modrinth: "https://modrinth.com/mod/extreme-reactors"
    },
    "Fantasy Metals": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/fantasy-metals",
    Modrinth: "https://modrinth.com/mod/fantasy-metals"
    },
    "Feywild": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/feywild",
    Modrinth: null
    },
    "Forbidden and Arcanus": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/forbidden-arcanus",
    Modrinth: "https://modrinth.com/mod/forbidden-arcanus"
    },
    "Forestry: Community Edition": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/forestry-community-edition",
    Modrinth: "https://modrinth.com/mod/forestry-community-edition"
    },
    "Fossils and Archeology: Revival": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/fossils",
    Modrinth: "https://modrinth.com/mod/fossils-and-archeology-revival"
    },
    "FTB Materials": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/ftb-materials",
    Modrinth: null
    },
    "Galacticraft Boobcat Edition": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/galacticraft-boobcat-edition",
    Modrinth: null
    },
    "Galosphere": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/galosphere",
    Modrinth: "https://modrinth.com/mod/galosphere"
    },
    "Gamma Creatures": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/gamma-creatures",
    Modrinth: "https://modrinth.com/mod/gamma-creatures"
    },
    "Gems & Jewels": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/gems-jewels",
    Modrinth: null
    },
    "Gems and Crystals": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/gems-and-crystals",
    Modrinth: "https://modrinth.com/mod/gems-and-crystals"
    },
    "GeOre": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/geore",
    Modrinth: null
    },
    "GeoSmelt": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/geosmelt",
    Modrinth: "https://modrinth.com/mod/geosmelt"
    },
    "Gobber [NeoForge/Forge]": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/gobber",
    Modrinth: null
    },
    "Gobber [Fabric]": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/gobber-fabric",
    Modrinth: null
    },
    'Goety - The Dark Arts': {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/goety",
    Modrinth: "https://modrinth.com/mod/goety"
    },
    "Good Night's Sleep": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/good-nights-sleep",
    Modrinth: null
    },
    "Grim & Bleak (semi-Horror)": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/grim-bleak",
    Modrinth: "https://modrinth.com/mod/grim-and-bleak"
    },
    "Hazen 'N Stuff": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/hazen-n-stuff",
    Modrinth: null
    },
    "Hivecraft: An Alternia Addon for Minestuck": {
    CurseForge: null,
    Modrinth: "https://modrinth.com/mod/hivecraft"
    },
    "Horrrs Pvz": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/horrrs-pvz",
    Modrinth: null
    },
    "Ice and Fire: Dragons": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/ice-and-fire-dragons",
    Modrinth: "https://modrinth.com/mod/ice-and-fire-dragons"
    },
    "IceandFire Community Edition": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/iceandfire-ce",
    Modrinth: "https://modrinth.com/mod/iceandfire-ce"
    },
    "Immersive Engineering": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/immersive-engineering",
    Modrinth: "https://modrinth.com/mod/immersiveengineering"
    },
    "Immersive Ores": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/immersive-ores",
    Modrinth: "https://modrinth.com/mod/immersive-ores"
    },
    "Industrial Upgrade": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/industrial-upgrade",
    Modrinth: "https://modrinth.com/mod/industrialupgrade"
    },
    "Infernal Expansion": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/infernal-expansion",
    Modrinth: "https://modrinth.com/mod/infernal-expansion"
    },
    "Infernal Expansion Redux": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/infernal-expansion-redux",
    Modrinth: "https://modrinth.com/mod/infernal-expansion-redux"
    },
    "Iron's Spells 'n Spellbooks": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/irons-spells-n-spellbooks",
    Modrinth: "https://modrinth.com/mod/irons-spells-n-spellbooks"
    },
    "Iter RPG": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/iter-rpg",
    Modrinth: null
    },
    "Jaden's Nether Expansion": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/jadens-nether-expansion",
    Modrinth: "https://modrinth.com/mod/jadens-nether-expansion"
    },
    "Kimetsu no Yaiba (Demon Slayer)": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/demonslayer",
    Modrinth: "https://modrinth.com/mod/orca-kimetsu-no-yaiba"
    },
    "Jewelry (RPG Series)": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/jewelry",
    Modrinth: "https://modrinth.com/mod/jewelry"
    },
    "Journey Into the Light": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/journey-into-the-light-mod",
    Modrinth: "https://modrinth.com/mod/jitl"
    },
    "Jurassic Reborn": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/jurassic-reborn",
    Modrinth: "https://modrinth.com/mod/jurassic-reborn"
    },
    "Just Enough Guns": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/just-enough-guns",
    Modrinth: "https://modrinth.com/mod/just-enough-guns"
    },
    "Just-In NETHER": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/just-in-nether",
    Modrinth: "https://modrinth.com/mod/just-in-nether"
    },
    "Laudividni's Discs": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/laudividnis-discs",
    Modrinth: null
    },
    "Legendary Monsters": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/legendary-monsters",
    Modrinth: "https://modrinth.com/mod/legendary-monsters"
    },
    "Levia's Beryls": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/levias-beryls",
    Modrinth: null
    },
    "Levia's Corundums": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/levias-corundums-fantasy",
    Modrinth: null
    },
    "Levia's Garnets": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/levias-garnets",
    Modrinth: null
    },
    "Levia's Metals": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/levias-metals-fantasy",
    Modrinth: null
    },
    "Levia's Quartzes": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/levias-quartzes",
    Modrinth: null
    },
    "Lifesteal": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/lifesteal-mian",
    Modrinth: "https://modrinth.com/mod/lifesteal-mian"
    },
    "Logistics: Automation": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/logistics-automation",
    Modrinth: "https://modrinth.com/mod/logistics"
    },
    "Lucky TNT Mod": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/luckytnt",
    Modrinth: "https://modrinth.com/mod/lucky-tnt-mod"
    },
    "Macabre - Call of False Prophets": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/macabre",
    Modrinth: null
    },
    "Maiden's Marvelous Materials": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/maidens-marvelous-materials",
    Modrinth: null
    },
    "Majrusz's Progressive Difficulty": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/majruszs-progressive-difficulty",
    Modrinth: "https://modrinth.com/mod/majruszs-progressive-difficulty"
    },
    "Malum": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/malum",
    Modrinth: "https://modrinth.com/mod/malum"
    },
    "Mana And Artifice": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/mana-and-artifice",
    Modrinth: "https://modrinth.com/mod/mana-and-artifice"
    },
    "Many More Ores and Crafts": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/many-more-ores-and-crafts",
    Modrinth: "https://modrinth.com/mod/many-more-ores-and-crafts"
    },
    "Mar Mar's Enhanced Ore Variety": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/mar-mars-enhanced-ore-variety",
    Modrinth: "https://modrinth.com/mod/mar-mars-enhanced-ore-variety"
    },
    "Marium's Soulslike Weaponry": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/mariums-soulslike-weaponry",
    Modrinth: "https://modrinth.com/mod/mariums-soulslike-weaponry"
    },
    "MC-Extended: Vanilla+": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/mc-extended-vanilla-plus",
    Modrinth: null
    },
    "Meadow": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/lets-do-meadow",
    Modrinth: "https://modrinth.com/mod/lets-do-meadow"
    },
    "Mekanism": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/mekanism",
    Modrinth: "https://modrinth.com/mod/mekanism"
    },
    "Metal Works": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/metal-works",
    Modrinth: "https://modrinth.com/mod/metal-works"
    },
    "Minerdz Quartz": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/minerdz-quartz",
        Modrinth: "https://modrinth.com/mod/minerdz-quartz"
    },
    "Metallic Tinkering": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/metallic-tinkering",
    Modrinth: "https://modrinth.com/mod/metallic-tinkering"
    },
    "Minestuck": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/minestuck",
    Modrinth: null
    },
    "Mining Master": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/mining-master",
    Modrinth: "https://modrinth.com/mod/mining-master"
    },
    "Modern Industrialization": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/modern-industrialization",
    Modrinth: "https://modrinth.com/mod/modern-industrialization"
    },
    "Mofu's better end / Mofu's Broken Constellation": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/mofus-broken-constellation",
    Modrinth: null
    },
    "More Gems": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/more-gems-fabric",
    Modrinth: null
    },
    "More Metals II": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/more-metals-ii",
    Modrinth: null
    },
    "More Ores More Gems (Java Edition)": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/more-ores-more-gems",
    Modrinth: "https://modrinth.com/mod/more-ores-more-gem"
    },
    "mOres Reloaded": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/mores-reloaded-forge",
    Modrinth: null
    },
    "Mystical Agradditions": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/mystical-agradditions",
    Modrinth: "https://modrinth.com/mod/mystical-agradditions"
    },
    "Mystical Agriculture": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/mystical-agriculture",
    Modrinth: "https://modrinth.com/mod/mystical-agriculture"
    },
    "Mystical Wilds": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/mystical-wilds",
    Modrinth: "https://modrinth.com/mod/mystical-wilds"
    },
    "MythicBotany": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/mythicbotany",
    Modrinth: "https://modrinth.com/mod/mythicbotany"
    },
    "Mythic Metals": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/mythicmetals",
    Modrinth: "https://modrinth.com/mod/mythicmetals"
    },
    "Mythic Tinkers": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/mythic-tinkers",
    Modrinth: "https://modrinth.com/mod/mythic-tinkers"
    },
    "Mythical Metals": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/mythical-metals",
    Modrinth: null
    },
    "Mythic Upgrades": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/mythic-upgrades",
    Modrinth: "https://modrinth.com/mod/mythic-upgrades"
    },
    "Nature's Spirit": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/natures-spirit",
    Modrinth: "https://modrinth.com/mod/natures-spirit"
    },
    "Nether Descent": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/nether-descent",
    Modrinth: "https://modrinth.com/mod/nether-descent"
    },
    "Nether Ores Plus+": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/nether-ores-plus",
    Modrinth: null
    },
    "NetherEx": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/netherex",
    Modrinth: "https://modrinth.com/mod/netherex"
    },
    "Netherific": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/netherific",
    Modrinth: null
    },
    "Nethelurgy": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/nethelurgy",
    Modrinth: "https://modrinth.com/mod/nethelurgy"
    },
    "NuclearCraft: Neoteric": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/nuclearcraft-neoteric",
    Modrinth: "https://modrinth.com/mod/nuclearcraft-neoteric"
    },
    "Occultism": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/occultism",
    Modrinth: "https://modrinth.com/mod/occultism"
    },
    "Oddyseycraft: Fantasy Biomes & Dimensions": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/oddyseycraft",
    Modrinth: "https://modrinth.com/mod/oddyseycraft"
    },
    "Oh The Biomes You'll Go (Forge)": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/oh-the-biomes-youll-go",
    Modrinth: "https://modrinth.com/mod/biomesyougo"
    },
    "Oh The Biomes You'll Go (Fabric)": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/oh-the-biomes-youll-go-fabric",
    Modrinth: "https://modrinth.com/mod/biomesyougo"
    },
    "One and Only": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/oneandonly",
    Modrinth: "https://modrinth.com/mod/oneandonly"
    },
    "Oreganized": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/oreganized",
    Modrinth: "https://modrinth.com/mod/oreganized"
    },
    "Ore and more": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/oam-by-choupiclou2007",
    Modrinth: "https://modrinth.com/mod/ore-and-more-+-(oam)"
    },
    "Ores Above Diamonds": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/ores-above-diamonds",
    Modrinth: null
    },
    "Ores and Metals": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/ores-and-metals",
    Modrinth: null
    },
    "Overworld Quartz (FORGE)": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/overworld-quartz-forge",
        Modrinth: "https://modrinth.com/mod/overworld-quartz"
    },
    "Orevolution": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/orevolution",
    Modrinth: "https://modrinth.com/mod/orevolution"
    },
    "Oritech": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/oritech",
    Modrinth: "https://modrinth.com/mod/oritech"
    },
    "Pale Arsenal": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/pale-arsenal",
    Modrinth: "https://modrinth.com/mod/pale-arsenal"
    },
    "Paradise Lost": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/paradise-lost",
    Modrinth: "https://modrinth.com/mod/paradise-lost"
    },
    "PFW: Aesthetic Gems": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/pfw-aesthetic-gems",
    Modrinth: "https://modrinth.com/mod/pfw-aethetic-gems"
    },
    "Pastel": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/pastel",
    Modrinth: "https://modrinth.com/mod/pastel"
    },
    "Phayriosis Parasite Infection": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/phayriosis-parasite-infection",
    Modrinth: null
    },
    "Phosphophyllite": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/phosphophyllite",
    Modrinth: "https://modrinth.com/mod/phos"
    },
    "Piglet Structures": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/piglet-structures",
    Modrinth: "https://modrinth.com/mod/piglet-structures"
    },
    "Pixelmon": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/pixelmon",
    Modrinth: "https://modrinth.com/mod/pixelmon"
    },
    "Potassium & Sulfur's Gunpowder": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/create-gunpowder-crafting",
    Modrinth: null
    },
    "Powah": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/powah",
    Modrinth: "https://modrinth.com/mod/powah"
    },
    "Prehistoric Fauna": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/prehistoric-fauna",
    Modrinth: "https://modrinth.com/mod/prehistoric-fauna"
    },
    "Primal Magick": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/primal-magick",
        Modrinth: "https://modrinth.com/mod/primal-magick"
    },
    "Progression Reborn": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/progression-reborn",
    Modrinth: "https://modrinth.com/mod/progression-reborn"
    },
    "Project Alpha": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/project-alpha",
    Modrinth: "https://modrinth.com/mod/project-alpha"
    },
    "Project Red - Exploration": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/project-red-exploration",
    Modrinth: null
    },
    "Project: Explosive": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/project-explosive",
        Modrinth: "https://modrinth.com/mod/project-explosive"
    },
    "Psychedelic Drug Chemistry": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/psychadelic-experience",
    Modrinth: null
    },
    "Pure Ores": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/pureores",
    Modrinth: "https://modrinth.com/mod/pureores"
    },
    "Quark": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/quark",
    Modrinth: "https://modrinth.com/mod/quark"
    },
    "Railcraft Reborn": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/railcraft-reborn",
    Modrinth: "https://modrinth.com/mod/railcraft-reborn"
    },
    "Randomium Ore": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/randomium-ore",
    Modrinth: "https://modrinth.com/mod/randomium-ore"
    },
    "RandomOre": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/randomore",
    Modrinth: null
    },
    "Rats": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/rats",
    Modrinth: "https://modrinth.com/mod/rats"
    },
    "RayvaxMod:More Ores": {
    CurseForge: null,
    Modrinth: "https://modrinth.com/mod/rayvaxmodmore_ores"
    },
    "Rediscovered": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/rediscovered",
    Modrinth: "https://modrinth.com/mod/rediscovered"
    },
    "Resource Nether Ores": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/resource-nether-ores",
    Modrinth: "https://modrinth.com/mod/resource-nether-ores"
    },
    "Rethinking Ores": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/rethinking-ores",
    Modrinth: "https://modrinth.com/mod/rethinking-ores"
    },
    "RFTools Base": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/rftools-base",
    Modrinth: "https://modrinth.com/mod/rftools-base"
    },
    "Riordan Craft (Percy Jackson)": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/riordan-craft",
    Modrinth: null
    },
    "Roost 2: Flying Higher": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/roost-2-flying-higher",
    Modrinth: null
    },
    "Roundabout: The JoJo Mod": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/roundabout-the-jojo-mod",
        Modrinth: "https://modrinth.com/mod/roundabout_the_jojo_mod"
    },
    "RPG style More Weapons!": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/rpg-style-more-weapons",
    Modrinth: "https://modrinth.com/mod/rpg_style_more_weapons"
    },
    "Rubinated Nether": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/rubinated-nether",
    Modrinth: "https://modrinth.com/mod/rubinated-nether"
    },
    "Sacred Ore": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/sacred-ore",
    Modrinth: "https://modrinth.com/mod/sacred-ore"
    },
    "Samurai Dynasty": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/samurai-dynasty",
    Modrinth: "https://modrinth.com/mod/epic-samurais"
    },
    "Scaling Health": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/scaling-health",
    Modrinth: "https://modrinth.com/mod/scaling-health"
    },
    "Scorched Guns": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/scorched-guns",
    Modrinth: "https://modrinth.com/mod/scorched-guns-2"
    },
    "Scorched Guns: Brass": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/scorched-guns-brass",
    Modrinth: "https://modrinth.com/mod/scorched-guns-brass"
    },
    "SCP: Overtime": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/scp-overtime",
    Modrinth: "https://modrinth.com/mod/scp-overtime"
    },
    "Silent Gear": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/silent-gear",
    Modrinth: "https://modrinth.com/mod/silent-gear"
    },
    "Sculk Horde": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/sculk-horde",
    Modrinth: "https://modrinth.com/mod/sculk-horde"
    },
    "Silent Gear Compat": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/silentgear-compat",
    Modrinth: null
    },
    "Silent's Gems": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/silents-gems",
    Modrinth: "https://modrinth.com/mod/silents-gems"
    },
    "Simple Metals: Aluminum": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/simplemetals-aluminum",
    Modrinth: null
    },
    "Simple Metals: Platinum": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/simplemetals-platinum",
    Modrinth: null
    },
    "Simple Metals: Tin": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/simplemetals-tin",
    Modrinth: null
    },
    "SimpleOres": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/simpleores",
    Modrinth: "https://modrinth.com/mod/simpleores"
    },
    "Simply Sulphur": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/simply-sulphur",
    Modrinth: "https://modrinth.com/mod/simply-sulphur"
    },
    "Skniro's Nether and End Ores": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/skniros-nether-end-ores",
    Modrinth: "https://modrinth.com/mod/skniros-nether-end-ores"
    },
    "Skarrier Mobs": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/skarrier-mobs",
    Modrinth: null
    },
    "Sky's Netherite Ore Remined": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/skys-netherite-ore-remined",
    Modrinth: "https://modrinth.com/mod/skys-netherite-ore-remined"
    },
    "Sky's Overworld Netherite": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/skys-overworld-netherite",
    Modrinth: "https://modrinth.com/mod/skys-overworld-netherite"
    },
    "Sky's Overworld Quartz": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/skys-overworld-quartz",
    Modrinth: "https://modrinth.com/mod/skys-overworld-quartz"
    },
    "Sky Lands": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/sky-lands",
    Modrinth: "https://modrinth.com/mod/sky-lands"
    },
    "Solar Craft": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/solar-forge",
    Modrinth: null
    },
    "Spelunkery": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/spelunkery",
    Modrinth: "https://modrinth.com/mod/spelunkery"
    },
    "Spectrum": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/spectrum",
    Modrinth: "https://modrinth.com/mod/spectrum"
    },
    "Spelunking Master": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/spelunking-master",
    Modrinth: null
    },
    "STAL Alloys": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/stal-alloys",
    Modrinth: "https://modrinth.com/mod/stal-alloys"
    },
    "Stalwart Dungeons": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/stalwart-dungeons",
    Modrinth: "https://modrinth.com/mod/stalwart-dungeons"
    },
    "Star Wars Planet Stellaris": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/star-wars-planet-stellaris",
    Modrinth: "https://modrinth.com/mod/star-wars-planet-stellaris"
    },
    "Stargate Journey": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/sgjourney",
    Modrinth: "https://modrinth.com/mod/sgjourney"
    },
    "Stellaris": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/stellaris",
    Modrinth: "https://modrinth.com/mod/stellaris"
    },
    "Subterranean Expansion | Cave Update": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/subterranean-expansion",
    Modrinth: "https://modrinth.com/mod/subterranean-expansion"
    },
    "Subterranean Wilderness Revival": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/subterranean-wilderness-revival",
    Modrinth: "https://modrinth.com/mod/subterranean-wilderness-revival"
    },
    "Sulfur and Potassium - More Gunpowder": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/sulfur-and-potassium-make-more-gunpowder",
    Modrinth: "https://modrinth.com/mod/sulfur-and-potassium"
    },
    "Sulfur Caves Plus": {
    CurseForge: null,
    Modrinth: "https://modrinth.com/mod/sulfur-caves-plus"
    },
    "Sullys Mod": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/sullys-mod",
    Modrinth: "https://modrinth.com/mod/sullysmod"
    },
    "Superb Warfare": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/superb-warfare",
    Modrinth: "https://modrinth.com/mod/superb-warfare"
    },
    "Superior Ores": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/superior-ores",
    Modrinth: "https://modrinth.com/mod/superior-ores"
    },
    "Survival Instinct": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/survival-instinct",
    Modrinth: "https://modrinth.com/mod/survival-instinct"
    },
    'TARDIS Refined': {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/tardis-refined",
    Modrinth: "https://modrinth.com/mod/tardis-refined"
    },
    "Tech Reborn": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/techreborn",
    Modrinth: null
    },
    "Tensura: Reincarnated": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/tensura-reincarnated",
    Modrinth: "https://modrinth.com/mod/tensura-reincarnated"
    },
    "Terramity": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/terramity",
    Modrinth: "https://modrinth.com/mod/terramity"
    },
    'Thaumaturge': {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/thaumaturge",
    Modrinth: null
    },
    "TheElementGuy's More Metals and Ores": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/theelementguys-more-metals",
    Modrinth: "https://modrinth.com/mod/theelementguys-more-metals"
    },
    "The Aether": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/aether",
    Modrinth: "https://modrinth.com/mod/aether"
    },
    "The Aether: Redux": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/aether-redux",
    Modrinth: "https://modrinth.com/mod/the-aether-redux"
    },
    "The Age of Ores (Crystalcraft Unlimited Java edition)": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/the-age-of-ores-crystalcraft-unlimited-java",
    Modrinth: "https://modrinth.com/mod/crystalcraft-unlimited"
    },
    "The Box of Horrors": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/box-of-horrors",
    Modrinth: "https://modrinth.com/mod/the-box-of-horrors"
    },
    "The Deep Void": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/the-deep-void",
    Modrinth: "https://modrinth.com/mod/(mortius)-the-deep-void"
    },
    "The Indigo": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/the-indigo",
    Modrinth: null
    },
    "The Lead Age": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/the-lead-age",
    Modrinth: "https://modrinth.com/mod/the-lead-age"
    },
    "The Midnight Lurker": {
        CurseForge: "https://www.curseforge.com/minecraft/mc-mods/the-midnight-lurker",
        Modrinth: "https://modrinth.com/mod/the-midnight-lurker"
    },
    "The Mi Alliance: Invasion!": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/the-mi-alliance-invasion",
    Modrinth: "https://modrinth.com/mod/mi-alliance-invasion"
    },
    "The Midnight": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/the-midnight",
    Modrinth: "https://modrinth.com/mod/the-midnight"
    },
    "The Outer End": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/the-outer-end",
    Modrinth: "https://modrinth.com/mod/the-outer-end"
    },
    "The Silver Age": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/the-silver-age",
    Modrinth: "https://modrinth.com/mod/the-silver-age"
    },
    "The Twilight Forest": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/the-twilight-forest",
    Modrinth: null
    },
    "The Undergarden": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/the-undergarden",
    Modrinth: "https://modrinth.com/mod/the-undergarden"
    },
    "The Vault Mod (Standalone)": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/vault-hunters-official-mod",
    Modrinth: null
    },
    "Thermal Foundation": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/thermal-foundation",
    Modrinth: "https://modrinth.com/mod/thermal-foundation"
    },
    "Theurgy": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/theurgy",
    Modrinth: "https://modrinth.com/mod/theurgy"
    },
    "Things": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/things-fabric",
    Modrinth: "https://modrinth.com/mod/things"
    },
    "Tierify Ores": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/tierify-ores",
    Modrinth: null
    },
    "Tinkers Construct": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/tinkers-construct",
    Modrinth: "https://modrinth.com/mod/tinkers-construct"
    },
    "Tinkers' Innovation": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/tinkers-innovation",
    Modrinth: "https://modrinth.com/mod/tinkersinnovation"
    },
    "Tohiro Ore´s [Reimagined]": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/tohiro-ores",
    Modrinth: null
    },
    "Treasure2": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/treasure2",
    Modrinth: null
    },
    "Undead Unleashed!": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/undead-unleashed",
    Modrinth: "https://modrinth.com/mod/undead-unleashed"
    },
    "Ultimate Fun": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/ultimate-fun",
    Modrinth: "https://modrinth.com/mod/ultimate-fun"
    },
    "Unearthed": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/unearthed",
    Modrinth: null
    },
    "Uniful": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/uniful",
    Modrinth: "https://modrinth.com/mod/uniful"
    },
    "Universal Ores": {
    CurseForge: "https://curseforge.com/minecraft/mc-mods/universal-ores-fabric",
    Modrinth: "https://modrinth.com/mod/universal_ores"
    },
    "Unusual Prehistory": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/unusual-prehistory",
    Modrinth: "https://modrinth.com/mod/unusual-prehistory"
    },
    "Valoria": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/valoria",
    Modrinth: "https://modrinth.com/mod/valoria"
    },
    "Vintage Vibes": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/vintage-vibes",
    Modrinth: "https://modrinth.com/mod/vintage-vibes"
    },
    "Voidscape": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/voidscape",
    Modrinth: null
    },
    "Warium": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/warium",
    Modrinth: "https://modrinth.com/mod/warium"
    },
    "Warriors of Past Epoch": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/warriors-of-past-epoch",
    Modrinth: null
    },
    "Werewolves - Become a Beast!": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/werewolves-become-a-beast",
    Modrinth: "https://modrinth.com/mod/werewolves"
    },
    "Witcher (More RPG Classes)": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/witcher-rpg-class",
    Modrinth: "https://modrinth.com/mod/witcher-rpg-class"
    },
    "Wizard's Reborn": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/wizards-reborn",
    Modrinth: "https://modrinth.com/mod/wizards-reborn"
    },
    "wonderland.jar": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/wonderland-jar",
    Modrinth: "https://modrinth.com/mod/wonderland-jar"
    },
    "Yet Just Another Silver": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/yetjustanothersilver",
    Modrinth: "https://modrinth.com/mod/yetjustanothersilver"
    },
    "Zombie Extreme": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/zombie-extreme",
    Modrinth: null
    },
    "ZYCraft": {
    CurseForge: "https://www.curseforge.com/minecraft/mc-mods/zycraft",
    Modrinth: null
    }
};
