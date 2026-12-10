'use strict';

const MODRINTH_PROJECT_CACHE_KEY = 'geoModrinthProjectsV5';
const MODRINTH_PROJECT_CACHE_MAX_AGE = 7 * 24 * 60 * 60 * 1000;
const MODRINTH_BATCH_SIZE = 50;

const CURSEFORGE_DESCRIPTIONS = Object.freeze({
  "Aether's Delight": "Adds compatibility between The Aether and Farmer's Delight with new crops, foods, dishes, and decorational blocks.",
  "Alex's Mobs Delight": "Adds Alex's Mobs and Farmer's Delight compatibility with many new foods, feasts, crops, effects, knives, and tools.",
  "All The Modium": "Adds powerful endgame ores, gear, and items.",
  "All The Ores": "Unifies common ores to reduce overlap between mods.",
  "Antarchy": "Adds Orespawn-inspired dimensions, mobs, bosses, dungeons, and powerful equipment for modern Minecraft.",
  "Armamentarium": "Adds more than 40 mythical weapons with unique abilities and progression.",
  "Artemis' Overworld Quartz Ore (Forge + Fabric)": "Adds quartz ore to the Overworld with Nether Quartz-style drops, XP, and naming.",
  "Astral Dimension": "Adds two magical dimensions shaped by a multidimensional being.",
  "Atlantis": "Adds an ocean-themed dimension with lost temples, shipwrecks, aquamarine ore, pearls, and seashells.",
  "Basic End Ores": "Spawns vanilla and modded ores throughout the End.",
  "BBL Utility": "Adds utility blocks for automation, fluids, and resource generation.",
  "Better End Potato Edition": "Expands the End with new biomes, structures, and bug fixes.",
  "Bexla's Enhanced Ores": "An ore expansion mod succeeded by Orevolution.",
  "Bigger Reactors": "Continues Big Reactors with large multiblock power systems.",
  "ByteBuddies": "Adds mechanical companions that help with farming, mining, transporting items, and defending the player.",
  "Celestisynth: Wishes and Hells": "Adds celestial weapons with powerful abilities and striking visuals.",
  "ChinjufuMod +JapaneseBlock": "Adds Japanese-inspired blocks, furniture, crops, and food.",
  "Clanging Howl": "Adds extraterrestrial technology and terrifying techno-flesh creatures.",
  "Clustore": "Adds a new ore that drops random items.",
  "Clockwork": "Combines Create contraptions with Valkyrien Skies physics for magical machinery, exploration, and transportation.",
  "Craft Spawn Eggs & Spawners": "Makes spawn eggs, spawners, and trial spawners craftable.",
  "Create Cosmonautics": "Expands Create with rocket engines, orbital mechanics, resource-rich asteroids, space exploration, and the Moon.",
  "Dungeons And Combat": "Expands adventure and RPG gameplay with combat-focused content.",
  "Create Nuclear": "Adds uranium and thorium ores, nuclear reactors, fuel processing, radiation, and meltdowns to Create.",
  "Dwarf's Tyranny": "Adds underground dwarf colonies, mythril machinery, gemstones, runes, geodes, and abandoned settlements to explore.",
  "Druidcraft Regrown": "Unofficially ports Druidcraft with nature-themed magic, crops, mobs, ores, tools, food, and decorative blocks.",
  "Easy Steel & More": "Adds vanilla-friendly metals and gear between stone and diamond.",
  "End Ores": "Adds vanilla ores to the Nether and the End.",
  "Ender IO: Evolution": "An unofficial Ender IO expansion adding high-capacity conduits, advanced processing machines, and endgame alloys.",
  "Epic Knights: Ores and Alloys": "Adds ores, alloys, and materials for making Epic Knights weapons and armour obtainable in survival.",
  "Epic Paladins": "Adds powerful armour, tools, bosses, and custom 3D models.",
  "ExtraResources": "Adds a mixture of technological and fantastical resources.",
  "Felsic Gear": "Adds end-game Felsic armour and tools that upgrade Netherite gear using Felsic Ingots.",
  "Feywild": "Adds a magical realm inhabited by fey creatures.",
  "FTB Materials": "Provides a broad collection of configurable resources and materials.",
  "Galacticraft Boobcat Edition": "An unofficial Galacticraft fork with expanded planets, space weather, vehicles, machines, bosses, and dungeons.",
  "Gems & Jewels": "Adds many gems, ores, equipment, crystals, and villager features.",
  "Gems and Crystals": "Adds gems, crystals, tools, armour, quartz growth, and biome-based world generation.",
  "GeOre": "Reworks resource gathering around geode-style ore generation.",
  "Gobber [NeoForge/Forge]": "Adds powerful ores for high-end gear and special items.",
  "Gobber [Fabric]": "Adds powerful ores for high-end gear and special items.",
  "Good Night's Sleep": "Adds dream dimensions that can be explored while sleeping.",
  "Hazen 'N Stuff": "Adds armour, curios, and equipment for Iron's Spells 'n Spellbooks.",
  "Goety - The Dark Arts": "Adds soul-powered dark magic, necromancy, spells, summonable servants, structures, and rituals.",
  "Horrrs Pvz": "Adds Plants vs. Zombies-inspired plants, enemies, and gameplay.",
  "Iter RPG": "Adds RPG progression, enemies, equipment, and adventure content.",
  "Jaden's Nether Expansion": "Expands the Nether with vanilla-friendly biomes, blocks, items, mobs, game mechanics, and structures.",
  "Kimetsu no Yaiba (Demon Slayer)": "Adds Demon Slayer-inspired blocks, weapons, characters, biomes, armour, foods, progression, and demon/slayer gameplay.",
  "Laudividni's Discs": "Adds original music discs created by Laudividni.",
  "Logistics: Automation": "Adds BuildCraft-inspired pipes, routing, visible item transport, and deep logistics automation.",
  "Levia's Beryls": "Adds aquamarine, heliodor, morganite, goshenite, and red beryl.",
  "Levia's Corundums": "Adds rubies, sapphires, and armour with special powers.",
  "Levia's Garnets": "Adds six varieties of garnet as mineable minerals.",
  "Levia's Metals": "Adds aluminium, platinum, titanium, chromium, and tungsten.",
  "Levia's Quartzes": "Adds six quartz varieties as shards and geodes.",
  "Macabre - Call of False Prophets": "Adds a gruesome dimension with difficult enemies and valuable rewards.",
  "Maiden's Marvelous Materials": "Adds decorative building blocks and colourful new trees.",
  "MC-Extended: Vanilla+": "Adds new gear tiers, foods, entities, and other vanilla-style content.",
  "Metal Works": "Adds vanilla-styled Tin, Bronze, and Rose Gold metals with gear, decoration, and distinct uses.",
  "Minerdz Quartz": "Adds stone and deepslate quartz ore to the Overworld, plus Chloritoid ore, blocks, and statues in the End.",
  "Minestuck": "Brings Homestuck-inspired mechanics and content to Minecraft.",
  "Mofu's better end / Mofu's Broken Constellation": "Adds story-driven dimensions that expand Minecraft lore and progression.",
  "More Gems": "Adds ten gem-based equipment sets, enchantments, weapons, and more.",
  "More Metals II": "Adds additional metals and gives them practical uses.",
  "mOres Reloaded": "Adds vanilla-style ores, tools, weapons, shields, and armour.",
  "Mythical Metals": "Adds six metals with unique effects and uses.",
  "Mythic Tinkers": "Adds Tinkers' Construct support for Alex's Caves and six powerful endgame materials.",
  "Nether Descent": "Adds new Nether biomes, mobs, blocks, items, ores, structures, and adventure content.",
  "Nether Ores Plus+": "Adds ore variants for netherrack, basalt, and blackstone.",
  "Netherific": "Expands the Nether with new mechanics, blocks, items, and mobs.",
  "Ores Above Diamonds": "Adds rare, configurable amethyst and black opal ores.",
  "Ores and Metals": "Adds RuneScape-inspired ores, metals, tools, and armour.",
  "Overworld Quartz (FORGE)": "Makes quartz ore generate in the Overworld, slightly less common than in the Nether by default.",
  "One and Only": "Overhauls deserts and badlands with new wood sets, foods, decorative blocks, mobs, and Illumina ore.",
  "Pale Arsenal": "Adds Pale Ore and Palesteel for new armour, a sword, and a chakram with special combat abilities.",
  "Pastel": "Adds colour-based magic and technology with new ores, machines, tools, a dimension, and deep progression.",
  "Phayriosis Parasite Infection": "Adds a large horror-themed infection and zombie-apocalypse experience.",
  "Potassium & Sulfur's Gunpowder": "Adds vanilla-friendly gunpowder crafting and new uses for gunpowder.",
  "Primal Magick": "Adds arcane research, spellcasting, magical crafting, rituals, and ancient shrines to explore.",
  "Project Red - Exploration": "Adds exploration-focused content for the Project Red series.",
  "Project: Explosive": "Adds realistic in-game explosions, new explosives, environmental effects, and fortifications.",
  "Psychedelic Drug Chemistry": "Adds chemistry-themed psychedelic content and resource processing.",
  "RandomOre": "Adds an ore that drops a random item when mined.",
  "Riordan Craft (Percy Jackson)": "Adds content inspired by the Percy Jackson series.",
  "Roost 2: Flying Higher": "Adds an ancient bird mount for travelling through the world.",
  "Roundabout: The JoJo Mod": "Brings JoJo's Bizarre Adventure to Minecraft with Stands, supernatural abilities, new combat mechanics, and exploration content.",
  "Sculk Horde": "Unleashes an evolving Sculk infection that assimilates mobs and terrain, with escalating threats and a powerful Gravemind.",
  "Silent Gear Compat": "Adds Silent Gear compatibility and unique materials for other mods.",
  "Simple Metals: Aluminum": "Adds straightforward aluminium ore generation.",
  "Simple Metals: Platinum": "Adds straightforward platinum ore generation.",
  "Simple Metals: Tin": "Adds straightforward tin ore generation.",
  "Skarrier Mobs": "Adds unique dangerous mobs with vanilla-style mechanics and challenging encounters.",
  "Solar Craft": "Adds magic progression based around harnessing the power of nature.",
  "Spectrum": "Adds colour-themed magic with ores, geodes, magical machines, crafting structures, and discovery-based progression.",
  "Spelunking Master": "Adds compatibility between Mining Master and Spelunkery.",
  "Stalwart Dungeons": "Adds challenging Nether and End dungeons with bosses, relics, ores, and equipment.",
  "Subterranean Expansion | Cave Update": "Enhances Overworld caves with new natural features, cave environments, stalagmites, stalactites, and frosted caves.",
  "Survival Instinct": "Adds apocalyptic structures, minerals, military equipment, weapons, and survival content.",
  "TARDIS Refined": "Adds a customizable Doctor Who TARDIS with a bigger-on-the-inside dimension and travel across the world and dimensions.",
  "Tech Reborn": "Adds machines, tools, resource processing, and extensive technology progression.",
  "Thaumaturge": "A spiritual successor to Thaumcraft, adding magical research, aura and vis, crystals, alchemy, wands, spells, and golems.",
  "The Indigo": "Adds an alien dimension with new biomes, structures, and exploration.",
  "The Lead Age": "Adds lead ore, leaded glass, tools, armour, building blocks, fumes, and Create/Farmer's Delight compatibility.",
  "The Midnight Lurker": "Adds a horror entity that can spawn at night or in caves, with Lurker variants, scare mechanics, and progression content.",
  "The Silver Age": "Adds oxidizable silver, decorative blocks, tools, armour, silver ore, loot, trading, and mod compatibility.",
  "The Twilight Forest": "Adds a mysterious adventure dimension filled with creatures and bosses.",
  "The Vault Mod (Standalone)": "Adds vault exploration, loot progression, bosses, and collectible artifacts.",
  "Tierify Ores": "Adds Tierify materials to natural ore generation.",
  "Tinkers' Innovation": "Expands Tinkers' Construct with new materials, modifiers, and tools.",
  "Tohiro Ore´s [Reimagined]": "Adds Tin, Cobalt, Wulfrum, and Crystal ores with tools, weapons, armour, and tiered material progression.",
  "Treasure2": "Adds treasure chests, keys, loot, and exploration-focused world generation.",
  "Ultimate Fun": "Adds ores, armour, tools, weapons, foods, blocks, mobs, and bosses.",
  "Unearthed": "Adds configurable underground stone, ore generation, and improved caves.",
  "Uniful": "Unifies duplicate metal-related materials across mods into one consistent set of items and blocks.",
  "Voidscape": "Adds a dangerous dimension deep within the Void.",
  "Warriors of Past Epoch": "Adds themed armour, mobs, structures, and unique equipment properties.",
  "wonderland.jar": "Adds strange anomalies that stalk the player and can drag them into a liminal wonderland.",
  "Zombie Extreme": "Adds apocalypse mechanics, structures, loot, armour, weapons, and many zombie and infected variants.",
  "ZYCraft": "Recreates the style and features of XyCraft for modern Minecraft."
});

const supportedSearch = document.getElementById('supportedSearch');
const supportedCount = document.getElementById('supportedCount');
const supportedList = document.querySelector('.supported-list');
const supportedEmpty = document.getElementById('supportedEmpty');

let modrinthProjects = readProjectCache();
let iconRefreshStarted = false;

function getInitials(name) {
  const words = name
    .replace(/[^a-zA-Z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) {
    return '?';
  }

  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }

  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

function getModrinthSlug(linkRecord) {
  if (!linkRecord?.Modrinth) {
    return null;
  }

  try {
    const url = new URL(linkRecord.Modrinth);
    const parts = url.pathname.split('/').filter(Boolean);
    return parts.at(-1)?.toLowerCase() || null;
  } catch {
    return null;
  }
}

function readProjectCache() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(MODRINTH_PROJECT_CACHE_KEY));
    if (!parsed || typeof parsed.projects !== 'object') {
      return {};
    }
    return parsed.projects;
  } catch {
    return {};
  }
}

function writeProjectCache() {
  try {
    window.localStorage.setItem(MODRINTH_PROJECT_CACHE_KEY, JSON.stringify({
      updatedAt: Date.now(),
      projects: modrinthProjects
    }));
  } catch {
    // Project details still work for the current page when storage is blocked.
  }
}

function cacheNeedsRefresh() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(MODRINTH_PROJECT_CACHE_KEY));
    return !parsed?.updatedAt || Date.now() - parsed.updatedAt > MODRINTH_PROJECT_CACHE_MAX_AGE;
  } catch {
    return true;
  }
}

function createIcon(name, slug) {
  const frame = document.createElement('span');
  frame.className = 'mod-icon-frame';
  frame.setAttribute('aria-hidden', 'true');

  const fallback = document.createElement('span');
  fallback.className = 'mod-icon-fallback';
  fallback.textContent = getInitials(name);
  frame.appendChild(fallback);

  const iconUrl = (slug && modrinthProjects[slug]?.iconUrl)
    || window.CurseForgeIcons?.[name]
    || null;
  if (iconUrl) {
    const image = document.createElement('img');
    image.className = 'mod-icon-image';
    image.src = iconUrl;
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.referrerPolicy = 'no-referrer';
    image.addEventListener('error', () => image.remove(), { once: true });
    frame.appendChild(image);
  }

  return frame;
}

function createSupportedCard(entry) {
  const item = document.createElement('li');
  item.className = 'mod-card';

  const details = window.GeoSite.getPreferredLinkDetails(entry.links);
  const container = document.createElement(details ? 'a' : 'div');
  container.className = details ? 'mod-card-link' : 'mod-card-static';

  if (details) {
    container.href = details.url;
    container.target = '_blank';
    container.rel = 'noopener noreferrer';
    container.setAttribute('aria-label', `${entry.name}, open on ${details.label}`);
  }

  const slug = getModrinthSlug(entry.links);
  container.appendChild(createIcon(entry.name, slug));

  const copy = document.createElement('span');
  copy.className = 'mod-card-copy';

  const title = document.createElement('span');
  title.className = 'mod-name';
  title.textContent = entry.name;
  copy.appendChild(title);

  const descriptionText = entry.name === 'Vanilla'
    ? 'Built-in Minecraft ores'
    : (slug && modrinthProjects[slug]?.description)
      || CURSEFORGE_DESCRIPTIONS[entry.name]
      || '';

  if (descriptionText) {
    const description = document.createElement('span');
    description.className = 'mod-description';
    description.textContent = descriptionText;
    copy.appendChild(description);
  }
  container.appendChild(copy);

  if (details) {
    const source = document.createElement('span');
    source.className = 'mod-source';
    source.textContent = details.label;
    container.appendChild(source);
  }

  item.appendChild(container);
  return item;
}

function renderSupportedMods() {
  const searchTerm = supportedSearch.value.trim().toLocaleLowerCase();
  const entries = [
    { name: 'Vanilla', links: null },
    ...Object.entries(SupportedMods).map(([name, links]) => ({ name, links }))
  ].filter((entry) => entry.name.toLocaleLowerCase().includes(searchTerm));

  const fragment = document.createDocumentFragment();
  entries.forEach((entry) => fragment.appendChild(createSupportedCard(entry)));
  supportedList.replaceChildren(fragment);

  const total = Object.keys(SupportedMods).length + 1;
  supportedCount.textContent = searchTerm
    ? `${entries.length} of ${total} entries`
    : `${total} supported entries`;
  supportedEmpty.hidden = entries.length !== 0;

  if (!iconRefreshStarted) {
    iconRefreshStarted = true;
    refreshModrinthIcons();
  }
}

async function fetchIconBatch(slugs) {
  const params = new URLSearchParams({ ids: JSON.stringify(slugs) });
  const response = await fetch(`https://api.modrinth.com/v2/projects?${params}`, {
    headers: { Accept: 'application/json' }
  });

  if (!response.ok) {
    throw new Error(`Modrinth thumbnail request failed with ${response.status}`);
  }

  return response.json();
}

async function refreshModrinthIcons() {
  const slugs = [...new Set(
    Object.values(SupportedMods)
      .map(getModrinthSlug)
      .filter(Boolean)
  )];

  const missingSlugs = cacheNeedsRefresh()
    ? slugs
    : slugs.filter((slug) => !modrinthProjects[slug]);

  if (missingSlugs.length === 0) {
    return;
  }

  const batches = [];
  for (let index = 0; index < missingSlugs.length; index += MODRINTH_BATCH_SIZE) {
    batches.push(missingSlugs.slice(index, index + MODRINTH_BATCH_SIZE));
  }

  const results = await Promise.allSettled(batches.map(fetchIconBatch));
  let changed = false;

  results.forEach((result) => {
    if (result.status !== 'fulfilled') {
      return;
    }

    result.value.forEach((project) => {
      if (project.slug) {
        modrinthProjects[project.slug.toLowerCase()] = {
          iconUrl: project.icon_url || null,
          description: project.description || ''
        };
        changed = true;
      }
    });
  });

  if (changed) {
    writeProjectCache();
    renderSupportedMods();
  }
}

supportedSearch.addEventListener('input', renderSupportedMods);
window.addEventListener('geo:platformchange', renderSupportedMods);
renderSupportedMods();
