export type EnergyType = 'Beam' | 'Kinetic' | 'Ion';
export type TierRank = 'SSS' | 'S' | 'A' | 'B';

export interface RoadmapStep {
  id: string;
  title: string;
  priority: 'Critical' | 'High' | 'Recommended';
  summary: string;
  details: string[];
}

export interface EnergySystem {
  type: EnergyType;
  beats: EnergyType;
  weakTo: EnergyType;
  colorClass: string;
  badgeClass: string;
  borderClass: string;
  glowClass: string;
  tagline: string;
  mechanics: string;
  recommendedCore: string;
}

export interface Champion {
  id: string;
  name: string;
  image: string;
  tier: TierRank;
  rarity: 'Legendary' | 'Epic';
  energyTypes: EnergyType[];
  role: string;
  scaling: string;
  spaceCombat: string;
  groundCombat: string;
  verdict: string;
}

export interface FlagshipProfile {
  id: string;
  name: string;
  energyType: EnergyType;
  image: string;
  classTitle: string;
  strengths: string;
  synergyBonus: string;
  recommendedCrew: string[];
  tactics: string;
}

export interface DayEventGuide {
  day: string;
  title: string;
  theme: string;
  whatToBuild: string[];
  eventsToDo: string[];
  spendToday: string[];
  hoardForLater: string[];
  mustDoChecklist: string[];
}

export interface CabinModule {
  order: number;
  name: string;
  image: string;
  category: 'Core' | 'Survival' | 'Utility' | 'Recruitment';
  priority: 'Priority #1' | 'Essential' | 'Mid-Game';
  description: string;
  tip: string;
}

export interface ShipComponentGuide {
  slot: string;
  image: string;
  energyMatch: string;
  priority: string;
  targetThreshold: string;
  notes: string;
}

export interface GiftCode {
  code: string;
  rewards: string;
  status: 'Active' | 'Event / Limited';
}

export interface ShipTierRow {
  tier: string;
  power: string;
  unlockReq: string;
  role: string;
  beam: string;
  kinetic: string;
  ion: string;
}

export interface CombatCraftCard {
  tier: string;
  faction: EnergyType;
  name: string;
  power: string;
  unlockReq: string;
  image: string;
}

export interface ResearchTreeGuide {
  priority: number;
  name: string;
  whyFirst: string;
  keyNodes: string[];
}

export interface CoreMilestone {
  range: string;
  phase: string;
  unlocks: string[];
}

export interface ResourceEntry {
  name: string;
  category: 'Survival' | 'Upgrade' | 'Gacha & Currency';
  usage: string;
  source: string;
}

export interface CoreLevelRow {
  level: string;
  power: string;
  ralliedTroops: number | string;
  championCap: number | string;
  flagshipCap: number | string;
  notes: string;
}

export interface ChampionPromotionRow {
  phase: string;
  requirement: string;
  impact: string;
  tip: string;
}

export const ENERGY_CORE_LEVELS: CoreLevelRow[] = [
  { level: '1', power: '0', ralliedTroops: 5, championCap: 5, flagshipCap: 1, notes: 'Starting Core' },
  { level: '2', power: '3,870', ralliedTroops: 5, championCap: 5, flagshipCap: 10, notes: 'Level 2 requirements' },
  { level: '3', power: '9,170', ralliedTroops: 5, championCap: 5, flagshipCap: 15, notes: 'Level 3 requirements' },
  { level: '4', power: '14,140', ralliedTroops: 5, championCap: 5, flagshipCap: 20, notes: 'Chapter 4 Recruitment Hall' },
  { level: '5', power: '20,490', ralliedTroops: 5, championCap: 5, flagshipCap: 25, notes: 'Level 5 requirements' },
  { level: '6', power: '28,550', ralliedTroops: 5, championCap: 5, flagshipCap: 30, notes: 'Level 6 requirements' },
  { level: '7', power: '38,730', ralliedTroops: 5, championCap: 5, flagshipCap: 35, notes: 'Level 7 requirements' },
  { level: '8', power: '51,510', ralliedTroops: 5, championCap: 5, flagshipCap: 40, notes: 'Level 8 requirements' },
  { level: '9', power: '67,450', ralliedTroops: 5, championCap: 5, flagshipCap: 45, notes: 'Level 9 requirements' },
  { level: '10', power: '87,210', ralliedTroops: 6, championCap: 6, flagshipCap: 50, notes: 'Rallied Troop & Champ Cap +1' },
  { level: '11', power: '111,570', ralliedTroops: 6, championCap: 6, flagshipCap: 55, notes: 'Level 11 requirements' },
  { level: '12', power: '141,410', ralliedTroops: 6, championCap: 6, flagshipCap: 60, notes: 'Level 12 requirements' },
  { level: '13', power: '177,740', ralliedTroops: 6, championCap: 6, flagshipCap: 65, notes: 'Level 13 requirements' },
  { level: '14', power: '221,700', ralliedTroops: 6, championCap: 6, flagshipCap: 70, notes: 'Level 14 requirements' },
  { level: '15', power: '274,560', ralliedTroops: 7, championCap: 7, flagshipCap: 75, notes: 'Rallied Troop & Champ Cap +1' },
  { level: '16', power: '337,730', ralliedTroops: 7, championCap: 7, flagshipCap: 80, notes: 'Level 16 requirements' },
  { level: '17', power: '412,750', ralliedTroops: 7, championCap: 7, flagshipCap: 85, notes: 'Level 17 requirements' },
  { level: '18', power: '501,270', ralliedTroops: 7, championCap: 7, flagshipCap: 90, notes: 'Level 18 requirements' },
  { level: '19', power: '605,050', ralliedTroops: 7, championCap: 7, flagshipCap: 95, notes: 'Level 19 requirements' },
  { level: '20', power: '725,960', ralliedTroops: 8, championCap: 8, flagshipCap: 100, notes: 'Flagship Cap 100 milestone' },
  { level: '21', power: '865,920', ralliedTroops: 8, championCap: 8, flagshipCap: 105, notes: 'Level 21 requirements' },
  { level: '22', power: '1,026,870', ralliedTroops: 8, championCap: 8, flagshipCap: 110, notes: '1M+ Core Power milestone' },
  { level: '23', power: '1,210,750', ralliedTroops: 9, championCap: 9, flagshipCap: 115, notes: 'Rallied Troop & Champ Cap +1' },
  { level: '24', power: '1,419,460', ralliedTroops: 9, championCap: 9, flagshipCap: 120, notes: 'Prereq: Lv 23 Main Cannon' },
  { level: '25', power: '1,654,780', ralliedTroops: 10, championCap: 10, flagshipCap: 125, notes: 'Prereq: Lv 24 Main Cannon + Lv 24 Beam Shipyard' },
  { level: '26', power: '1,918,330', ralliedTroops: 10, championCap: 10, flagshipCap: 130, notes: 'Level 26 requirements' },
  { level: '27', power: '2,211,540', ralliedTroops: 11, championCap: 11, flagshipCap: 135, notes: 'Rallied Troop & Champ Cap +1' },
  { level: '28', power: '2,535,530', ralliedTroops: 11, championCap: 11, flagshipCap: 140, notes: 'Level 28 requirements' },
  { level: '29', power: '2,891,110', ralliedTroops: 11, championCap: 11, flagshipCap: 145, notes: 'Level 29 requirements' },
  { level: '30', power: '3,278,690', ralliedTroops: 12, championCap: 12, flagshipCap: 150, notes: 'Main Cannon gate · Flagship Cap 150' },
  { level: '31–35 (Max)', power: 'Endgame Scaling', ralliedTroops: '12+', championCap: '12+', flagshipCap: '150+', notes: 'Epoch of Fusion Seed: Refineries, Reactors, 4th Battle Queue & Combat Craft Mod tech' },
];

export const CHAMPION_PROMOTION_TABLE: ChampionPromotionRow[] = [
  {
    phase: 'Initial Recruitment',
    requirement: '10 Champion Shards (Fragments)',
    impact: 'Unlocks Epic or Legendary Champion for Space & Ground Combat',
    tip: 'Farm initial shards via Chapter Quests & 10-Pull Pity in Recruitment Hall.',
  },
  {
    phase: 'Star Promotion',
    requirement: 'Duplicate Shards + Food',
    impact: 'Increases Star Rating, base ATK/DEF/INT & Fleet Power',
    tip: 'Promoted S/A-tier heroes often outperform unpromoted 0-star SSS heroes.',
  },
  {
    phase: 'Ability Level Caps',
    requirement: '20+ Shards + Training Manuals',
    impact: 'Breaks skill level caps (e.g., pushing abilities from Lv 10 to Lv 11+)',
    tip: 'Upgrade Ground Combat skills separately from Space Combat skills.',
  },
  {
    phase: 'Awakening',
    requirement: 'Advanced Fragments & Event Items',
    impact: 'Unlocks high-tier passive bonuses & max endgame scaling',
    tip: 'Save shards & fragments for Top 100 Day 2 (Champions) to double-dip rewards.',
  },
];

export const SHOP_GUIDE = {
  f2p: [
    {
      shop: 'Black Market Trader (4x/day on ship)',
      buy: 'Up to 50% discounted Speed-ups, rare progression items & AP-Potions using Credits.',
      avoid: 'Never spend Credits in the regular shop—it is a value trap.',
    },
    {
      shop: 'Guild Shop',
      buy: 'Rare Upgrade Manuals, Component Blueprints, and core progression materials.',
      avoid: 'Random basic resource packs (Food, Water, Metal).',
    },
    {
      shop: 'Glory / Valor / PvP Shop',
      buy: 'Champion Shards and specialized components matching your 1 primary Flagship energy type.',
      avoid: 'Splitting purchases across Beam, Kinetic, and Ion simultaneously.',
    },
    {
      shop: 'Appearance Shop',
      buy: 'Hold tokens indefinitely or buy skins that grant account-wide collection stat bonuses.',
      avoid: 'Impulse cosmetic buys without stat/event value.',
    },
  ],
  p2wPriority: [
    {
      rank: '#1',
      item: 'Champion Pass (Seasonal Track)',
      reason: 'Highest cost-to-reward ratio for Potential Crystals and Champion upgrades.',
    },
    {
      rank: '#2',
      item: 'Black Card Membership',
      reason: 'Permanent progression QoL: +1 Research Slot, +1 daily Ruin Excavation, +1 daily Shrine reward.',
    },
    {
      rank: '#3',
      item: 'Value Monthly Card',
      reason: 'Instant rewards, daily RNG box, and priceless AP-Potions for stamina-heavy ranking events.',
    },
    {
      rank: '#4',
      item: 'Extra Build / Battle Queues & Targeted Event Packs',
      reason: 'Unlocking up to the 4th Battle Queue and buying Prismatic Core / Flagship packs only during Top 100 / Arms Race.',
    },
  ],
};

export const RESEARCH_TREES: ResearchTreeGuide[] = [
  {
    priority: 1,
    name: 'Economic Development (Priority #1)',
    whyFirst:
      'Compounds across every future timer and funds 30M–40M+ late-game upgrades. Neglecting Economy causes massive resource walls.',
    keyNodes: [
      'Research Speed & Building Speed (+18–20% compounding timer reduction)',
      'Cutting Edge Instruments (Tier 4 mid-ranks — grab before pivoting)',
      'Trading Income (scales daily trade returns)',
    ],
  },
  {
    priority: 2,
    name: 'Commerce Guild Duel',
    whyFirst:
      'Unlocks alliance chest milestones and boosts Guild Mobilization / Duel point efficiency.',
    keyNodes: ['Unlock all 9 Reward Chests', 'Mobilization Expert point multipliers'],
  },
  {
    priority: 3,
    name: 'Flagship & Combat Craft',
    whyFirst:
      'Maxed research with lower-tier ships beats rushed high-tier ships with weak research. Prioritize survivability first.',
    keyNodes: ['HP Pools & Armor', 'Command Slots / Fleet Capacity', 'Energy-Type Damage'],
  },
  {
    priority: 4,
    name: 'Combat Craft Modifications (Endgame)',
    whyFirst:
      'Required for Tier 7 upgrades and late-game GvG computational days once your economic engine is maxed.',
    keyNodes: ['Tier 7 Ship Modifications', 'Magnetic Resistance (Season 2 ~6,000 target)'],
  },
];

export const SHIP_TIERS: ShipTierRow[] = [
  { tier: 'T1', power: '2,000', unlockReq: 'Shipyard Lv 1', role: 'Base Introductory Fighters', beam: 'Spindle K93', kinetic: 'Maia', ion: 'Double-edged Sword' },
  { tier: 'T2', power: '5,000', unlockReq: 'Early Shipyard', role: 'Early-Game Progression Craft', beam: 'Gazer G21', kinetic: 'Beggar', ion: 'Garrison' },
  { tier: 'T3', power: '10,000', unlockReq: 'Mid Shipyard', role: 'Mid-Tier Specialized Craft', beam: 'Solar Flare T32', kinetic: 'Flagellant 56', ion: 'Raven' },
  { tier: 'T4', power: '20,000', unlockReq: 'Shipyard Lv 20', role: 'Advanced Mid-Game Starfighters', beam: 'Sunspot ZU', kinetic: 'Army Ant GI', ion: 'Nyx 96' },
  { tier: 'T5', power: '50,000', unlockReq: 'Shipyard Lv 25', role: 'Heavy Endgame Combat Craft', beam: 'Scarab', kinetic: 'Misfortune', ion: 'Erebus 67' },
  { tier: 'T6', power: '80,000', unlockReq: 'Shipyard Lv 30', role: 'Apex Endgame Combat Craft', beam: 'Star Fountain', kinetic: 'Fortune', ion: 'Judgment' },
];

export const COMBAT_CRAFT_ROSTER: CombatCraftCard[] = [
  { tier: 'T1', faction: 'Beam', name: 'Spindle K93', power: '2,000', unlockReq: 'Beam Shipyard Lv 1', image: '/images/ships/beam-t1.jpg' },
  { tier: 'T2', faction: 'Beam', name: 'Gazer G21', power: '5,000', unlockReq: 'Beam Shipyard', image: '/images/ships/beam-t2.jpg' },
  { tier: 'T3', faction: 'Beam', name: 'Solar Flare T32', power: '10,000', unlockReq: 'Beam Shipyard', image: '/images/ships/beam-t3.jpg' },
  { tier: 'T4', faction: 'Beam', name: 'Sunspot ZU', power: '20,000', unlockReq: 'Beam Shipyard Lv 20', image: '/images/ships/beam-t4.jpg' },
  { tier: 'T5', faction: 'Beam', name: 'Scarab', power: '50,000', unlockReq: 'Beam Shipyard Lv 25', image: '/images/ships/beam-t5.jpg' },
  { tier: 'T6', faction: 'Beam', name: 'Star Fountain', power: '80,000', unlockReq: 'Beam Shipyard Lv 30', image: '/images/ships/beam-t6.jpg' },
  { tier: 'T1', faction: 'Kinetic', name: 'Maia', power: '2,000', unlockReq: 'Kinetic Shipyard Lv 1', image: '/images/ships/kinetic-t1.jpg' },
  { tier: 'T2', faction: 'Kinetic', name: 'Beggar', power: '5,000', unlockReq: 'Kinetic Shipyard', image: '/images/ships/kinetic-t2.jpg' },
  { tier: 'T3', faction: 'Kinetic', name: 'Flagellant 56', power: '10,000', unlockReq: 'Kinetic Shipyard', image: '/images/ships/kinetic-t3.jpg' },
  { tier: 'T4', faction: 'Kinetic', name: 'Army Ant GI', power: '20,000', unlockReq: 'Kinetic Shipyard Lv 20', image: '/images/ships/kinetic-t4.jpg' },
  { tier: 'T5', faction: 'Kinetic', name: 'Misfortune', power: '50,000', unlockReq: 'Kinetic Shipyard Lv 25', image: '/images/ships/kinetic-t5.jpg' },
  { tier: 'T6', faction: 'Kinetic', name: 'Fortune', power: '80,000', unlockReq: 'Kinetic Shipyard Lv 30', image: '/images/ships/kinetic-t6.jpg' },
  { tier: 'T1', faction: 'Ion', name: 'Double-edged Sword', power: '2,000', unlockReq: 'Ion Shipyard Lv 1', image: '/images/ships/ion-t1.jpg' },
  { tier: 'T2', faction: 'Ion', name: 'Garrison', power: '5,000', unlockReq: 'Ion Shipyard', image: '/images/ships/ion-t2.jpg' },
  { tier: 'T3', faction: 'Ion', name: 'Raven', power: '10,000', unlockReq: 'Ion Shipyard', image: '/images/ships/ion-t3.jpg' },
  { tier: 'T4', faction: 'Ion', name: 'Nyx 96', power: '20,000', unlockReq: 'Ion Shipyard Lv 20', image: '/images/ships/ion-t4.jpg' },
  { tier: 'T5', faction: 'Ion', name: 'Erebus 67', power: '50,000', unlockReq: 'Ion Shipyard Lv 25', image: '/images/ships/ion-t5.jpg' },
  { tier: 'T6', faction: 'Ion', name: 'Judgment', power: '80,000', unlockReq: 'Ion Shipyard Lv 30', image: '/images/ships/ion-t6.jpg' },
];

export const CORE_PROGRESSION: CoreMilestone[] = [
  {
    range: 'Lv 1 – 10',
    phase: 'Survival & Recruitment Foundation',
    unlocks: [
      'Oxygen Farm, Water Recycler, Food Processing, Crew Cabins & Repair Cabin',
      'Recruitment Hall (Chapter 4 — unlocks Venturous Recruitment)',
      'T1–T2 Combat Craft & early Planetary Port claims',
    ],
  },
  {
    range: 'Lv 11 – 20',
    phase: 'Mid-Game Expansion & Trade Network',
    unlocks: [
      'Higher Champion & Flagship level caps + Mothership Nexus',
      'T3–T4 Combat Craft hangars & expanded Rally troop capacity',
      'Level 2–3 Planetary Ports & full Research Lab (Echo Hub) trees',
    ],
  },
  {
    range: 'Lv 21 – 30',
    phase: 'Pre-Endgame & Heavy Fleets',
    unlocks: [
      'T5 Combat Craft manufacturing (Scarab / Misfortune)',
      'High-tier Star Port & Level 4+ PvP Border Region readiness',
      'Heavy Flagship component thresholds (up to Tier 7)',
    ],
  },
  {
    range: 'Lv 31 – 35 (Max)',
    phase: 'Epoch of Fusion Seed Endgame',
    unlocks: [
      'Level 35 Buildings & Fusion Seed Refineries / Reactors',
      '4th Battle Queue for multi-front fleet operations',
      'Sustained T5/T6+ shipyard output & Season 2 (~6,000 Magnetic Resistance) readiness',
    ],
  },
];

export const RESOURCES_AND_MARKET: ResourceEntry[] = [
  { name: 'Food', category: 'Survival', usage: 'Crew survival & leveling up Champions', source: 'Food Processing Cabin, Missions, Map' },
  { name: 'Water & Oxygen', category: 'Survival', usage: 'Mothership life support; prevents crew emergencies', source: 'Water Recycler & Oxygen Farm' },
  { name: 'Ice Shards', category: 'Survival', usage: 'Put out onboard fires & rescue crew', source: 'Large Ice Ore nodes on Star Map' },
  { name: 'Metal Shards', category: 'Upgrade', usage: 'Fleet repairs, hull & cabin upgrades', source: 'Large Metal Ore nodes, Trade' },
  { name: 'Galactic Coins', category: 'Gacha & Currency', usage: 'Trading, shop purchases & commissions (boosted by Holly Nico)', source: 'Trade Routes, Home Port, Commissions' },
  { name: 'Credits (Premium)', category: 'Gacha & Currency', usage: 'Spend ONLY at Black Market Trader (up to 50% off)', source: 'Events, Achievements, Monthly Cards' },
  { name: 'Prismatic Cores', category: 'Upgrade', usage: 'Empower Flagship components (save for Day 4 / Top 100)', source: 'Events, Shop, Milestones' },
  { name: 'Echo Modules & Echoes of Deep Space', category: 'Upgrade', usage: 'Mothership Nexus upgrades & breakthroughs (Day 3)', source: 'Exploration, Events, Commissions' },
  { name: 'Computational Components', category: 'Upgrade', usage: 'Flagship & late-game tech upgrades (Day 4)', source: 'Events, Guild Shop, Milestones' },
  { name: 'Venturous Memory & Deep Space Beacons', category: 'Gacha & Currency', usage: 'Champion & Crew recruitment banners', source: 'Events, 8-Day Login, Shop' },
  { name: 'Cocoon Crystals & AP-Potions', category: 'Gacha & Currency', usage: 'Champion progression & event stamina refills', source: 'Calamity (5/day), Value Monthly Card' },
];

export const GACHA_AND_TRADE = {
  gacha: [
    'Unlock: Recruitment Hall (Chapter 4) unlocks Venturous Recruitment.',
    'Currencies: Venturous Memory (permanent banner) & Deep Space Beacons / Starry Tickets (crew & limited banners).',
    '10-Pull Pity: Every 10 summons guarantees at least 1 Epic or Legendary reward (full Champion or Shards).',
    'Duplicate Shards: Duplicate pulls convert into Champion Fragments/Shards used for Promotion—promoted S/A units often beat unpromoted 0-star SSS units.',
  ],
  tradeAndMarket: [
    'Black Market Trader: Appears aboard your ship ~4 times/day offering up to 50% discounts on speed-ups and rare items—best place for F2P Credits.',
    'Home Port & Trade Routes: Settling a Home Port unlocks passive income and convoy staging; defend convoys in Trade Route Defense for Blueprint – Opportunity.',
    'Trader Commissions: Stack completed commissions (boosted by Murphy Riley) and claim them on Day 2 or Day 4 ranking windows.',
  ],
};

export const GALAXY_AND_ENEMIES = {
  regions: [
    {
      name: 'Border Regions (e.g., Border Region I / III)',
      tier: 'Starter & Mid-Game Sectors',
      description:
        'Outer galactic sectors where new players and developing Commerce Guilds (such as [GOTG] in Border Region I) start. Features lower-level star systems, Neutral Ports, and Level 1 entry Planet Ports.',
    },
    {
      name: 'Core Regions',
      tier: 'High-Stakes Endgame Sectors',
      description:
        'Inner galactic sectors with higher-level star systems, intense Guild-vs-Guild (GvG) territorial warfare, richer resource nodes, and higher-tier Port commissions.',
    },
  ],
  portsAndPlanets: [
    {
      title: 'Planet Ports (Lv 1–4+)',
      details:
        'Located on planets inside star systems. Can be claimed as your Home Port (grants settle-in buffs, fleet recall point, daily commissions, and guild earnings). Level 1–5 systems often contain Neutral Ports for starting guilds.',
    },
    {
      title: 'Star Ports (Orbital Gateways)',
      details:
        'Strategic orbital hubs that CANNOT be set as Home Ports. Garrisoned by guilds to project military power and grant major trade buffs across connected systems.',
    },
    {
      title: 'Conquest & Hopping Rules',
      details:
        'To attack a Planet Port, your guild must control a Star Port in the same or an adjacent solar system (Exception: Level 1 Planet Ports can be attacked freely without a Star Port). To attack a Star Port, you must hold at least 1 Planet Port in that system.',
    },
    {
      title: 'Planet Levels & GOTG PvP Policy',
      details:
        'Higher-level Planets (Lv 2, 3, 4+) require higher Energy Core levels to set as Home Port and yield superior commissions. Under [GOTG] Guild Rules: PvP is ONLY allowed on Planets Level 4+ (Planets Lv 1–3 are strictly No-PvP).',
    },
  ],
  enemiesAndPve: [
    {
      type: 'Space Pirates & Rogue Marauders',
      combat: 'Space Fleet',
      notes:
        'Hostile roaming fleets in solar systems and Trade Route Defense waves. Always counter their Flagship Energy Type (Beam > Kinetic > Ion > Beam) for +5% bonus damage.',
    },
    {
      type: 'Alien Threats, Syndicates & Kaboom Robots',
      combat: 'Ground Landing (3-Hero)',
      notes:
        'Encountered in planetary Landing Missions and Prime Radiant gauntlets. Watch for red circular AoE telegraphs and kite mobs together before bursting.',
    },
    {
      type: 'Bosses, Calamities & Port Commanders',
      combat: 'Guild / Coordinated',
      notes:
        'Includes 3-hour Calamity spawns (aim for 5/day for Cocoon Crystals), Trade Route Defense Phase 3 Boss, and Port Commanders (use ALL Port Raid attacks on Port Commander per [GOTG] orders).',
    },
    {
      type: 'Ascendancy Shrines (e.g., Xarnas Shrines)',
      combat: 'Daily PvE Rotation',
      notes:
        'Mapped across star systems; clear daily rotations for Guild Vouchers and tribute resources (+1 daily Shrine reward with Black Card Membership).',
    },
    {
      type: 'Floating Ruins & Ruin Excavation (Ruin Raiders)',
      combat: 'Exploration Mini-Dungeon',
      notes:
        'Discovered via space exploration; send squads to loot lost tech and rare components (+1 daily Ruin Excavation with Black Card Membership).',
    },
  ],
};

export interface GameEventGuide {
  id: string;
  name: string;
  scope: 'Solo' | 'Guild';
  category: 'Guild War' | 'PvE Co-op' | 'Solo / Leaderboard' | 'Seasonal';
  cadence: string;
  summary: string;
  tactics: string[];
}

export interface PatchHighlight {
  version: string;
  title: string;
  details: string[];
}

export const GOTG_GUILD = {
  tag: 'GOTG',
  name: 'GuardiansOfTheGalaxy',
  level: 4,
  xpProgress: '7,569 / 21,000',
  members: '129 / 129',
  power: '289,376,333',
  region: 'Border Region I',
  language: 'All Languages',
  leader: 'IceFiend',
  officers: ['Vulxry (Executive Manager / R4)'],
  r4Recruitment: 'Recruiting very active R4 Officers to help run the clan — send a DM to [Chairman] IceFiend.',
  activeEvent: 'PORT RAID',
  features: ['Technology', 'Port', 'Rally', 'Gift', 'Help', 'Shop'],
  ranks: [
    { rank: 'R1', requirement: 'Under 750K Power', note: 'Push fast if under 500K Power!' },
    { rank: 'R2', requirement: '750K – 1.5M Power', note: 'Core active members' },
    { rank: 'R3', requirement: '1.5M+ Power', note: 'Senior frontline traders' },
    { rank: 'R4 / R5', requirement: 'Officers & Chairman', note: 'IceFiend (R5), Vulxry (R4)' },
  ],
  rules: [
    {
      title: 'PvP Policy (Planets Lvl 1–3 Protected)',
      badge: 'Mandatory',
      description:
        'PvP is ONLY allowed in Planets Level 4+. Planets Level 1–3 are strictly No-PvP zones. Follow this rule carefully to prevent diplomatic headaches.',
    },
    {
      title: 'Alliance Technology (Green Thumb Only)',
      badge: 'Mandatory',
      description:
        'Only donate to Alliance Technologies marked with a Green Thumb (recommended by R4s/R5s). Do not scatter donations elsewhere.',
    },
    {
      title: 'Port Raid Target: Port Commander',
      badge: 'Combat Order',
      description:
        'Use ALL attacks on the Port Commander during Port Raids (per Executive Manager Vulxry) and sync fleet arrivals with leadership.',
    },
    {
      title: 'Minimum Power & Activity Standard',
      badge: 'Progression',
      description:
        'Rank thresholds scale as the guild grows. Anyone currently under 500K Power should push fast. Tap Guild Help daily and notify R4/R5 before extended absences.',
    },
    {
      title: 'Event Discipline & Diplomacy',
      badge: 'Recommended',
      description:
        'Coordinate Trade Route Defense, Guild Mobilization, and Shadowfront markers in Guild Chat. Escalate any border or NAP disputes directly to IceFiend or Vulxry.',
    },
  ],
};

export const GAME_OVERVIEW = {
  title: 'Foundation: Galactic Frontier',
  subtitle: 'Encyclopedia Galactica — Tactical Notebook',
  developer: 'FunPlus',
  license: "Isaac Asimov's Foundation & Apple TV+ / Skydance Series",
  platforms: ['iOS', 'Android', 'PC (Steam)'],
  releaseTimeline: 'Mobile: Oct 2025 · Steam PC: Nov 2026',
  price: 'Free-to-Play (Cross-Platform Multiplayer)',
};

export const BEGINNER_ROADMAP: RoadmapStep[] = [
  {
    id: 'bind-account',
    title: '1. Bind Your Account Immediately',
    priority: 'Critical',
    summary: 'Protect your progression before investing time or redeeming codes.',
    details: [
      'Open Settings → Account and link via Google, Apple, or FunPlus ID.',
      'Enables seamless cross-platform play between Mobile and PC (Steam).',
    ],
  },
  {
    id: 'energy-core-first',
    title: '2. Rush Energy Core Upgrades',
    priority: 'Critical',
    summary: 'The Energy Core is the primary progression gatekeeper for your entire mothership.',
    details: [
      'Unlocks essential internal rooms (Food Processing, Crew Cabins, Repair Cabin, Recruitment Hall).',
      'Raises level caps for both your Champions and Flagship.',
      'Increases rally troop capacity and determines which Planetary Ports you can claim as Home Base.',
    ],
  },
  {
    id: 'survival-before-firepower',
    title: '3. Survival Before Firepower',
    priority: 'High',
    summary: 'Stabilize life support before dumping resources into heavy offensive cannons.',
    details: [
      'Build Oxygen Farms, Water Recyclers, Food Processing Rooms, and Crew Cabins first.',
      'Prevent crew emergencies and construction bottlenecks early on.',
      'Stockpile Ice Shards (put out fires / rescue crew) and Metal Shards (fleet repairs & upgrades).',
    ],
  },
  {
    id: 'focus-core-squad',
    title: '4. Funnel Resources Into One Core Squad',
    priority: 'High',
    summary: 'Do not spread upgrade materials thin across your entire roster.',
    details: [
      'Build a balanced 3-Champion Ground Strike Team that includes a reliable healer (e.g., Klara early, Aliya later).',
      'Align your Champions with a single Flagship Energy Type (Beam, Kinetic, or Ion) to trigger resonance stat multipliers.',
    ],
  },
  {
    id: 'home-port-guild',
    title: '5. Settle a Home Port & Join a Commerce Guild',
    priority: 'High',
    summary: 'Solo play bottlenecks quickly; guilds unlock shared acceleration and territory.',
    details: [
      'Join an active Commerce Guild immediately for build/repair helps, shared resource packs, and rally mechanics.',
      'Establish a Home Port early for passive resource generation and safer trade route staging.',
    ],
  },
  {
    id: 'hoard-currencies',
    title: '6. Hoard Speed-Ups & Prismatic Cores for Events',
    priority: 'Recommended',
    summary: 'Maximize return on investment by spending rare items during rotating server events.',
    details: [
      'Save universal speed-ups, premium credits, and prismatic cores for event milestones.',
      'Participate in Trade Route Defense and Battle Trials to earn rare blueprints (e.g., Blueprint – Opportunity).',
    ],
  },
];

export const ENERGY_SYSTEMS: Record<EnergyType, EnergySystem> = {
  Beam: {
    type: 'Beam',
    beats: 'Kinetic',
    weakTo: 'Ion',
    colorClass: 'text-cyan-400',
    badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40',
    borderClass: 'border-cyan-500/40',
    glowClass: 'shadow-cyan-500/10',
    tagline: 'Sustained High-Intensity Laser & INT Scaling',
    mechanics:
      'Excels in prolonged space engagements with high sustained damage. Deals +5% bonus damage against Kinetic fleets.',
    recommendedCore: 'Evan Rogers (SSS DPS) + Aliya (S Healer / Beam Sync) + Lily (SSS)',
  },
  Kinetic: {
    type: 'Kinetic',
    beats: 'Ion',
    weakTo: 'Beam',
    colorClass: 'text-amber-400',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
    borderClass: 'border-amber-500/40',
    glowClass: 'shadow-amber-500/10',
    tagline: 'Heavy Projectile & Missile AoE Burst',
    mechanics:
      'Fires solid projectiles and thermal swarmers for devastating burst and wide-area AoE damage. Deals +5% bonus damage against Ion fleets.',
    recommendedCore: 'Zora Domini (SSS Carry) + Eva von Trier (S) + Doug Rockwell (S)',
  },
  Ion: {
    type: 'Ion',
    beats: 'Beam',
    weakTo: 'Kinetic',
    colorClass: 'text-purple-400',
    badgeClass: 'bg-purple-500/15 text-purple-300 border-purple-500/40',
    borderClass: 'border-purple-500/40',
    glowClass: 'shadow-purple-500/10',
    tagline: 'Charged Particle Disruption & Control',
    mechanics:
      'Uses charged particles to disrupt enemy flagship systems and reduce their combat potential. Deals +5% bonus damage against Beam fleets.',
    recommendedCore: 'Ajita (SSS) + Lily (SSS) + Jodie Béart (S)',
  },
};

export const CHAMPIONS: Champion[] = [
  {
    id: 'evan-rogers',
    name: 'Evan Rogers',
    image: '/images/champions/evan-rogers.jpg',
    tier: 'SSS',
    rarity: 'Legendary',
    energyTypes: ['Beam'],
    role: 'Cunning Shooter · Beam Attacker',
    scaling: 'Formation ATK & Beam Amplification',
    spaceCombat:
      'Active "Hunting Time": Fires 2 High-Energy Lasers for 2s dealing Formation ATK × 250% every 0.2s (2,500% total).',
    groundCombat:
      '"Killing Machine" converts normal attacks into heavy multi-hit melee strikes with continuously scaling output.',
    verdict: 'Premier DPS anchor for any Beam-focused flagship fleet.',
  },
  {
    id: 'zora-domini',
    name: 'Zora Domini',
    image: '/images/champions/zora-domini.jpg',
    tier: 'SSS',
    rarity: 'Legendary',
    energyTypes: ['Kinetic'],
    role: 'Governor · Kinetic Missile DPS',
    scaling: 'Formation INT & Thermal Swarmers',
    spaceCombat:
      'Active "Unyielding Decree": Fires 8 Thermal Swarmer Missiles dealing Formation INT × 300% each (2,400% total; Awakening: 11 missiles).',
    groundCombat:
      '"Vortex of Order" pulls grouped enemies together before detonating for heavy INT-based burst.',
    verdict: 'Mandatory core carry for Kinetic fleets and mob-clearing ground missions.',
  },
  {
    id: 'ajita',
    name: 'Ajita',
    image: '/images/official/hero-profile-4.png',
    tier: 'SSS',
    rarity: 'Legendary',
    energyTypes: ['Ion'],
    role: 'Ion Fleet Commander / Disruptor',
    scaling: 'Ion Resonance & System Disruption',
    spaceCombat:
      'Top-meta Ion powerhouse capable of crippling Beam-heavy enemy formations through sustained particle disruption.',
    groundCombat:
      'High-impact tactical skills that control enemy waves during landing incursions.',
    verdict: 'Cornerstone Legendary for endgame Ion fleets.',
  },
  {
    id: 'lily',
    name: 'Lily',
    image: '/images/champions/lily.jpg',
    tier: 'SSS',
    rarity: 'Legendary',
    energyTypes: ['Ion'],
    role: 'Blast Geek · Ion Hypercarry',
    scaling: 'Formation ATK AoE Storm',
    spaceCombat:
      'Active "Rupture Effect": Triggers 3 high-energy Ion explosions dealing Formation ATK × 680% each (2,040% total).',
    groundCombat:
      'High burst and reliable skill uptime across both single-target and wave encounters.',
    verdict: 'Premier Ion AoE hypercarry for endgame fleets.',
  },
  {
    id: 'aliya',
    name: 'Aliya',
    image: '/images/champions/aliya.jpg',
    tier: 'S',
    rarity: 'Legendary',
    energyTypes: ['Beam'],
    role: 'Fist of Luminism · Beam Enabler',
    scaling: 'Formation INT & Beam Sync',
    spaceCombat:
      'Active "Guiding Principles": Commands 2 Energy Cannons over 1.5s dealing Formation INT × 200% every 0.3s (1,000% total) and grants Beam Sync.',
    groundCombat:
      '"Reinforced Kick" delivers multi-stage AoE melee damage scaling off both ATK and DEF.',
    verdict: 'Essential Beam Sync enabler; pairs best with Evan Rogers in Beam fleets.',
  },
  {
    id: 'jodie-beart',
    name: 'Jodie Béart',
    image: '/images/champions/jodie-beart.jpg',
    tier: 'S',
    rarity: 'Legendary',
    energyTypes: ['Ion'],
    role: 'Agent · Ion Attacker / Tactician',
    scaling: 'Formation ATK & Ion Resonance',
    spaceCombat:
      'Active "Trace Pursuit": Unleashes 4 Focused Arcs dealing Formation ATK × 192% each (768% total) and grants Ion Resonance.',
    groundCombat:
      'Consistent ranged utility and burst for 3-champion landing squads.',
    verdict: 'Reliable S-tier staple for Ion-focused accounts.',
  },
  {
    id: 'doug-rockwell',
    name: 'Doug Rockwell',
    image: '/images/champions/doug-rockwell.jpg',
    tier: 'S',
    rarity: 'Legendary',
    energyTypes: ['Beam'],
    role: 'Living Legend · Beam Defender / Sustain',
    scaling: 'Formation DEF Repair',
    spaceCombat:
      'Active "Crisis Response": Summons Nano Repair Bots restoring Formation HP equal to Formation DEF × 279%/s for 3s.',
    groundCombat:
      'Durable frontline/midline presence during story and exploration landings.',
    verdict: 'Top Beam sustain defender if you need survivability.',
  },
  {
    id: 'eva-von-trier',
    name: 'Eva von Trier',
    image: '/images/champions/eva-von-trier.jpg',
    tier: 'S',
    rarity: 'Legendary',
    energyTypes: ['Kinetic'],
    role: 'Warden · Kinetic Rocket DPS',
    scaling: 'Formation INT & Kinetic Overload',
    spaceCombat:
      'Active "Tough Love": Launches 6 Kinetic Armor-Piercing Rockets dealing Formation INT × 210% each (1,260% total) and grants Kinetic Overload.',
    groundCombat:
      'Dependable crowd control and steady damage in prolonged landing stages.',
    verdict: 'Core S-tier Kinetic partner for Zora Domini.',
  },
  {
    id: 'cocoon',
    name: 'Cocoon',
    image: '/images/champions/cocoon.jpg',
    tier: 'A',
    rarity: 'Legendary',
    energyTypes: ['Kinetic'],
    role: 'Unyielding Loyalty · Kinetic Tank',
    scaling: 'Formation DEF Shielding',
    spaceCombat:
      'Active "Danger Awareness": Generates a Shield equal to Formation DEF × 792% and reduces damage taken by 10% for 3s.',
    groundCombat:
      'Heavy armored frontline shield bearer for planetary exploration.',
    verdict: 'Premier Legendary Kinetic tank for absorbing burst damage.',
  },
  {
    id: 'lucius-pullo',
    name: 'Lucius Pullo',
    image: '/images/champions/lucius-pullo.jpg',
    tier: 'A',
    rarity: 'Epic',
    energyTypes: ['Beam'],
    role: 'Centurion · Beam Frontline Striker',
    scaling: 'Formation ATK',
    spaceCombat:
      'Active "Focused Firepower": Commands 1 Beam Cannon to attack for 2s dealing Formation ATK × 124.8% every 0.5s (499.2% total).',
    groundCombat:
      'Durable enough to absorb early ground pressure while your carry deals damage.',
    verdict: 'Dependable A-tier early/mid-game Beam filler.',
  },
  {
    id: 'kama-moai',
    name: 'Kama Moai',
    image: '/images/champions/kama-moai.jpg',
    tier: 'A',
    rarity: 'Epic',
    energyTypes: ['Ion'],
    role: 'Birdmaster · Ion INT Specialist',
    scaling: 'Formation INT',
    spaceCombat:
      'Active "Precise Strikes": Launches 2 Ion orbs dealing Formation INT × 336% each (672% total).',
    groundCombat:
      'Respectable ranged skirmish presence in early/mid sectors.',
    verdict: 'Strong budget Epic Ion damage dealer.',
  },
  {
    id: 'klara',
    name: 'Klara',
    image: '/images/champions/klara.jpg',
    tier: 'B',
    rarity: 'Epic',
    energyTypes: ['Beam'],
    role: 'Navigator · Beam Healer / Support',
    scaling: 'Formation INT Heal',
    spaceCombat:
      'Active "Nano Repair": Releases Nano Repair materials restoring Formation HP equal to Formation INT × 486%.',
    groundCombat:
      'Crucial early-game healer to keep your 3-champion strike team alive through tough landing incursions.',
    verdict: 'Best F2P early-game Beam healer until replaced by higher-tier Legendaries.',
  },
  {
    id: 'phade',
    name: 'Phade',
    image: '/images/champions/phade.jpg',
    tier: 'B',
    rarity: 'Epic',
    energyTypes: ['Ion'],
    role: 'Shroud · Ion Backline Support',
    scaling: 'Formation ATK Heal',
    spaceCombat:
      'Active "Backline Command": Commands the crew into a defensive stance, restoring Formation HP equal to Formation ATK × 540%.',
    groundCombat:
      'Basic ranged support until replaced by S/SSS-tier units.',
    verdict: 'Solid early-game Epic Ion healer/support.',
  },
  {
    id: 'lani-verita',
    name: 'Lani Verita',
    image: '/images/champions/lani-verita.jpg',
    tier: 'B',
    rarity: 'Epic',
    energyTypes: ['Kinetic'],
    role: 'Secret Police · Kinetic Missile Striker',
    scaling: 'Formation ATK Missiles',
    spaceCombat:
      'Active "Hot Pursuit": Fires 5 Thermal Missiles dealing Formation ATK × 124% each (620% total; Awakening: 6 missiles).',
    groundCombat:
      'Adequate for Chapter 1–3 landing missions; do not over-invest shards late game.',
    verdict: 'Solid early-game Epic Kinetic missile filler.',
  },
  {
    id: 'riian-dessos',
    name: 'Riian Dessos',
    image: '/images/champions/riian-dessos.jpg',
    tier: 'B',
    rarity: 'Epic',
    energyTypes: ['Kinetic'],
    role: 'Space Cowboy · Kinetic Starter',
    scaling: 'Formation ATK Rockets',
    spaceCombat:
      'Active "Blazing Ammunition": Fires 4 Kinetic Rockets dealing Formation ATK × 124% each (496% total).',
    groundCombat:
      'Fast sidearm skirmisher; outscaled by Zora Domini and Eva von Trier.',
    verdict: 'Replace as soon as you pull higher-tier Kinetic champions.',
  },
];

export const FLAGSHIPS: FlagshipProfile[] = [
  {
    id: 'gungnir',
    name: 'Gungnir',
    energyType: 'Beam',
    image: '/images/flagships/gungnir.jpg',
    classTitle: 'Precision Beam Dreadnought',
    strengths: 'Sustained high-intensity laser damage, armor-piercing precision, and +5% counter bonus vs Kinetic.',
    synergyBonus: 'Up to +20% ATK / DEF / INT when paired with Beam Combat Craft (T4/T5) and Beam Champions.',
    recommendedCrew: ['Evan Rogers (SSS)', 'Aliya (S)', 'Lily (SSS)'],
    tactics:
      'Anchor with Aliya for Beam Sync (+10% team beam damage) and healing while Evan Rogers ramps his High-Energy Lasers in prolonged boss & PvP fights.',
  },
  {
    id: 'gram',
    name: 'Gram',
    energyType: 'Kinetic',
    image: '/images/flagships/gram.jpg',
    classTitle: 'Heavy Kinetic & Missile Warship',
    strengths: 'Massive projectile impact, thermal swarmer AoE burst, and +5% counter bonus vs Ion.',
    synergyBonus: 'Up to +20% ATK / DEF / INT when paired with Kinetic Combat Craft (T4/T5) and Kinetic Champions.',
    recommendedCrew: ['Zora Domini (SSS)', 'Eva von Trier (S)', 'Doug Rockwell (S)'],
    tactics:
      'Designed to delete clustered enemy fleets and Ion disruptors rapidly using Zora Domini’s Unyielding Decree missile salvos.',
  },
  {
    id: 'demerzel',
    name: 'Demerzel',
    energyType: 'Ion',
    image: '/images/flagships/demerzel.jpg',
    classTitle: 'Ionic Particle Disruptor Flagship',
    strengths: 'Charged particle disruption, enemy debuffs/control, and +5% counter bonus vs Beam.',
    synergyBonus: 'Up to +20% ATK / DEF / INT when paired with Ion Combat Craft (T4/T5) and Ion Champions.',
    recommendedCrew: ['Ajita (SSS)', 'Lily (SSS)', 'Jodie Béart (S)'],
    tactics:
      'Hard-counters Beam-heavy server metas by disrupting enemy flagship systems and starving their sustained laser output.',
  },
];

export const DAY_BY_DAY_EVENTS: DayEventGuide[] = [
  {
    day: 'Day 1',
    title: 'Foundation & Survival Infrastructure',
    theme: 'Project Daybreak · Base Setup & Story Rush',
    whatToBuild: [
      'Energy Core: Rush continuously—it is the #1 progression gate for all cabins, Champion level caps, and Port claims.',
      'Life-Support Cabins: Build & upgrade Oxygen Farm, Water Recycler, and Food Processing Room before heavy weapons.',
      'Crew Cabins & Repair Cabin: Keep workforce ahead of construction queues and unlock fleet repair.',
      'Research Lab: Start early Economy & Construction speed technologies.',
    ],
    eventsToDo: [
      '8-Day Login (Day 1): Claim Day 1 login reward from the Event tab & Mail.',
      'Project Daybreak (Day 1): Clear early campaign chapters, base-building milestones, and resource-gathering tasks.',
      'Vault Trial / Battle Trials: Push as far as possible with your starter 3-hero squad.',
    ],
    spendToday: [
      'Construction-specific speed-ups on high-power Energy Core & Cabin upgrades.',
      'Metal & Water for mandatory main-quest building upgrades.',
      'Redeem all 38 active Gift Codes (Settings → Account → Redeem Gift Code) for free speed-ups and resources.',
    ],
    hoardForLater: [
      'Universal Speed-ups (save for Day 3 Tech / Day 4 Flagships / Day 5 Dash).',
      'Unopened Blueprint Choice Chests, Milestone Chests, and Prismatic Cores.',
      'Deep Space Beacons & extra Champion Recruitment Tickets (save for Day 2/Day 3).',
    ],
    mustDoChecklist: [
      'Bind your account immediately (Google / Apple / FunPlus) for cross-platform safety.',
      'Follow the main story questline strictly—do not waste resources on random side rooms.',
      'Mine large Ice Ore (fires/crew rescue) and Metal Ore (fleet repairs) nodes on the map.',
    ],
  },
  {
    day: 'Day 2',
    title: 'Champions, Starry Recruitment & 3-Hero Squad',
    theme: 'Military Expansion & Ground Combat Power',
    whatToBuild: [
      'Energy Core & Recruitment Hall: Upgrade to unlock higher Champion level caps and recruitment slots.',
      'Combat Craft Dock: Begin training T3/T4 ships matching your chosen Flagship energy type (Beam, Kinetic, or Ion).',
      'Food Processing & Crew Cabins: Ensure Food production sustains Champion leveling.',
    ],
    eventsToDo: [
      '8-Day Login (Day 2): Claim Day 2 streak rewards.',
      'Project Daybreak / Starry Recruitment (Day 2): Pull and level Champions for recruitment & power milestones.',
      'Ground Modes: Clear Kaboom Robots and the Prime Radiant gauntlet with your upgraded 3-hero team.',
      'Guild Arms Race (if active): Time Champion upgrades to match the active 24–48h Arms Race window.',
    ],
    spendToday: [
      'Saved Champion Fragments, Training Manuals, and Food strictly on ONE core 3-hero squad (1 DPS + 1 Sub-DPS/Tank + 1 Healer like Klara/Aliya).',
      'Saved Recruitment Tickets during Starry / Talent Recruitment milestone windows.',
    ],
    hoardForLater: [
      'Technology Speed-ups & Deep Space Beacons (save for Day 3).',
      'Flagship Blueprints, Computational Components & Prismatic Cores (save for Day 4).',
      'Daily Commissions: Complete them but leave rewards UNCLAIMED until Day 2/Day 4 power-spike windows (Commission Stacking).',
    ],
    mustDoChecklist: [
      'Upgrade Ground Combat skills separately from Space Combat skills on your 3 core heroes.',
      'Do NOT spread fragments or EXP across unused B-tier champions.',
      'Join an active Commerce Guild ([GOTG]) if you haven’t already.',
    ],
  },
  {
    day: 'Day 3',
    title: 'Research Lab, Crew & Nexus Expansion',
    theme: 'Technology Power Rating & Guild Integration',
    whatToBuild: [
      'Research Lab: Push Economic & Military tech trees continuously—Tech Power is a primary Day 3 scoring metric.',
      'Mothership Nexus: Upgrade Nexus structures using Echo Modules and breakthroughs via Echoes of Deep Space.',
      'Energy Core & Storage: Keep upgrading so resource caps don’t overflow before Day 4.',
    ],
    eventsToDo: [
      '8-Day Login (Day 3): Claim Day 3 streak rewards.',
      'Project Daybreak / Top 100 (Day 3): Complete Tech Power, Crew Recruitment, and Nexus milestones.',
      'Calamity Event (if active): Coordinate guild strike teams for 3-hour spawns (aim for 5 kills/day).',
      'Trade Route Defense (if active): Position fleet at a choke point and use Auto-Battle for maximum DPS.',
    ],
    spendToday: [
      'Accumulated Technology Speed-ups on high-value Research Lab nodes.',
      'Saved Deep Space Beacons to recruit economy & tech crew specialists (Holly Nico, Boca Lopa, Murphy Riley).',
      'Echo Modules & Echoes of Deep Space on Nexus upgrades.',
    ],
    hoardForLater: [
      'Computational Components (do NOT confuse with Echo Modules—save components for Day 4 Flagships).',
      'Flagship Blueprints & Prismatic Cores (save for Day 4 reset!).',
      'Stacked Commissions & Milestone Chests meant for Flagship / Fleet Might days.',
    ],
    mustDoChecklist: [
      'Donate Alliance Tech ONLY to nodes marked with a Green Thumb (R4/R5 recommended).',
      'Push your power above 500K–750K+ to meet GOTG R1/R2 rank standards.',
      'Tap Guild Help for all teammates and claim Guild Gifts.',
    ],
  },
  {
    day: 'Day 4',
    title: 'Flagships, Blueprints & Fleet Might Surge',
    theme: 'Flagship Power, Components & Prismatic Cores',
    whatToBuild: [
      'Primary Flagship (Gungnir / Gram / Demerzel): Level up your flagship and its core weapon/shield components.',
      'Combat Craft (T4/T5): Train full marches matching your Flagship Energy Type for up to +20% ATK/DEF/INT synergy.',
      'Repair Cabin & Dockyards: Ensure rapid turnaround for upcoming Port Raids.',
    ],
    eventsToDo: [
      '8-Day Login (Day 4): Claim Day 4 streak rewards.',
      'Project Daybreak / Top 100 (Day 4): Push Flagship Blueprint spending, Component Empowerment, and Fleet Might milestones.',
      'Vault Trial / Battle Trials: Push higher stages using your newly empowered Flagship +5% counter advantage.',
    ],
    spendToday: [
      'Saved Flagship Blueprints and Computational Components on your main Flagship.',
      'Prismatic Cores to empower Flagship components.',
      'Cash in stacked Commissions to hit Day 4 power-spike leaderboard tiers.',
    ],
    hoardForLater: [
      'A small reserve of Universal Speed-ups & Prismatic Cores for Day 5 Dash / final 30-minute sniping.',
      'Excess stamina / rally refills if Day 5/Day 6 has PvP or Port Raid stamina demands.',
    ],
    mustDoChecklist: [
      'Verify your Flagship, Combat Craft, and assigned Champions all share the same Energy Type (Beam, Kinetic, or Ion).',
      'Harvest large Ice & Metal Ore nodes to fund heavy Flagship & Dock repairs.',
      'Respect GOTG PvP rules: NO PvP on Planets Level 1–3 (PvP allowed on Level 4+ only).',
    ],
  },
  {
    day: 'Day 5',
    title: 'All-Out Infrastructure & Dash Phase',
    theme: 'Compound Power Rush Before PvP Opens',
    whatToBuild: [
      'Mothership Modules: Finalize Energy Core, Crew Cabins, and Repair Cabin levels before regional conflicts start.',
      'Secondary Fleet / 2nd & 3rd March Queues: Ensure escort fleets are ready for Trade Routes and Port Raids.',
      'Military Tech: Prioritize Fleet Capacity, March Speed, and Counter Damage nodes.',
    ],
    eventsToDo: [
      '8-Day Login (Day 5): Claim Day 5 streak rewards.',
      'Project Daybreak (Day 5 Dash): Compound all remaining building, tech, and promotion points into final growth milestones.',
      'Guild Mobilization (if active): Coordinate high-point tasks with GOTG officers to unlock pooled Lily shards.',
    ],
    spendToday: [
      'Remaining Universal Speed-ups, unopened milestone chests, and promotion materials to lock in Top 100 rankings.',
      'Clear accumulated PvE stamina across uncharted planets and ruins.',
    ],
    hoardForLater: [
      'Shields / Peace Treaties and Repair Speed-ups for Day 6 PvP & Port Wars.',
    ],
    mustDoChecklist: [
      'Double-check your defensive fleet formation and Flagship counter setup before Day 6 reset.',
      'Coordinate with GOTG leadership (IceFiend / Vulxry) on target Star Ports for Day 6.',
    ],
  },
  {
    day: 'Day 6',
    title: 'Server Showdown, Port Raids & Guild Wars',
    theme: 'Territorial Control & Alliance PvP',
    whatToBuild: [
      'Defense & Repair Bays: Keep Repair Cabin and shields stocked for active fleet skirmishes.',
      'Rally Capacity (Energy Core / Command): Maximize rally size for Star Port and Planet Port sieges.',
    ],
    eventsToDo: [
      '8-Day Login (Day 6): Claim Day 6 streak rewards.',
      'Port Raid / Port Occupation: Join GOTG’s 1-hour assault window—use ALL attacks on the Port Commander!',
      'Shadowfront (if scheduled): 20-player guild control event—capture Lesser Vaults & rotate defenses.',
    ],
    spendToday: [
      'Repair speed-ups and fleet buffs during scheduled 1-hour Port Raid windows.',
      'Stamina/attacks strictly on Port Commander and coordinated guild rallies.',
    ],
    hoardForLater: [
      'Save next week’s recruitment tickets and construction speed-ups for the next Arms Race / Top 100 cycle.',
    ],
    mustDoChecklist: [
      'Follow [Executive Manager] Vulxry’s Port Raid order: ALL attacks on Port Commander.',
      'Sync final-hit fleet arrivals in Guild Chat—never attack solo ahead of the rally timer.',
      'Strictly obey Planet Level 1–3 No-PvP rule; PvP is Level 4+ only.',
    ],
  },
  {
    day: 'Day 7+',
    title: 'Weekly Settlement, 8-Day Login & Endgame Prep',
    theme: 'Rankings Payout & Seasonal Transitions',
    whatToBuild: [
      'Long-Term Endgame: Work toward Level 35 Mothership buildings and unlocking the 4th Battle Queue (Epoch of Fusion).',
      'Season 2 Prep: Build up Magnetic Resistance (~6,000 target) on endgame vessels.',
    ],
    eventsToDo: [
      '8-Day Login (Day 7–8): Claim final streak milestones (culminating in Demerzel Ion Flagship unlock!).',
      'Weekly Leaderboard Settlement: Collect opening-week ranking chests and Stellar Shop rewards.',
      'Dominion Warzone & Seasonal Arcs: Prepare for multi-server wars and Astral Alignment / Reignite the Stars.',
    ],
    spendToday: [
      'Event-specific currencies (e.g., Stellar Shop tokens) before seasonal shops expire.',
    ],
    hoardForLater: [
      'Begin hoarding chests, commissions, and speed-ups for the next recurring Arms Race / Top 100 Galactic Traders rotation.',
    ],
    mustDoChecklist: [
      'Claim all 8-Day Login rewards so you don’t miss the Demerzel Flagship unlock.',
      'Review GOTG Rank Tiers (R1 <750K, R2 750K–1.5M, R3 1.5M+) and keep pushing power.',
    ],
  },
];

export const MOTHERSHIP_CABINS: CabinModule[] = [
  {
    order: 1,
    name: 'Energy Core',
    image: '/images/buildings/energy-core.jpg',
    category: 'Core',
    priority: 'Priority #1',
    description:
      'The spine of your entire mothership. Gates every other room, raises Champion & Flagship level caps, expands rally capacity, and unlocks higher-tier Planetary Ports.',
    tip: 'Follow your main quest line—it paces Energy Core upgrades alongside Metal & Water income.',
  },
  {
    order: 2,
    name: 'Oxygen Farm & Water Recycler',
    image: '/images/buildings/life-support.jpg',
    category: 'Survival',
    priority: 'Essential',
    description:
      'Maintains deep-space life support for your crew. Neglecting life support causes onboard emergencies and stalls construction.',
    tip: 'Keep Oxygen and Water production ahead of your crew population growth.',
  },
  {
    order: 3,
    name: 'Food Processing & Crew Cabins',
    image: '/images/official/lv35-fusion-building.png',
    category: 'Survival',
    priority: 'Essential',
    description:
      'Houses your workforce and Champions while boosting construction efficiency and Champion leveling.',
    tip: 'Upgrade Crew Cabins right after Energy Core thresholds to avoid workforce bottlenecks.',
  },
  {
    order: 4,
    name: 'Repair Cabin & Hangar',
    image: '/images/buildings/hangar-repair.jpg',
    category: 'Utility',
    priority: 'Essential',
    description:
      'Fixes hull damage and recovers combat craft between hazardous space exploration and fleet battles.',
    tip: 'Always keep Metal Shards stocked for rapid fleet repairs.',
  },
  {
    order: 5,
    name: 'Recruitment Hall & Research Lab',
    image: '/images/official/fleet-jump-gate.png',
    category: 'Recruitment',
    priority: 'Mid-Game',
    description:
      'Unlocks Star Crew recruitment (Chapter 4) and Echo Hub technology trees (+18–20% compounding speed).',
    tip: 'Save recruitment tickets/cores for targeted banners or server events.',
  },
];

export const SHIP_COMPONENTS: ShipComponentGuide[] = [
  {
    slot: 'Core Component',
    image: '/images/official/style-synergy-infographic.png',
    energyMatch: 'Sets Beam (Blue) / Kinetic (Yellow) / Ion (Purple)',
    priority: 'Priority #1',
    targetThreshold: 'Tier 7+',
    notes: 'Locks in your Flagship damage identity and +5% counter bonus.',
  },
  {
    slot: 'Weapon Array',
    image: '/images/official/component-upgrade-ui.jpg',
    energyMatch: 'Must match Core Energy Type',
    priority: 'Priority #2',
    targetThreshold: 'Evenly to Tier 7',
    notes: 'In-game Component Upgrade UI (e.g., Comet 2000 – Control Cube).',
  },
  {
    slot: 'Shield & Armor Matrix',
    image: '/images/official/flagship-loadout-ui.jpg',
    energyMatch: 'Universal / Season 2 Magnetic Resistance',
    priority: 'Priority #3',
    targetThreshold: '~6,000 Mag. Res.',
    notes: '5-slot Flagship Loadout (e.g., GRAM + Galaxy Zero Omni Radar).',
  },
  {
    slot: 'Prismatic Empowerment',
    image: '/images/buildings/energy-core.jpg',
    energyMatch: '1 Primary Flagship Only',
    priority: 'Event-Only',
    targetThreshold: 'Day 4 / Top 100',
    notes: 'Never spread Prismatic Cores across multiple side flagships early.',
  },
];

export const GIFT_CODES: GiftCode[] = [
  { code: 'FOUNDATION', rewards: '30m Universal Speedups ×3, 10,000 Water ×3, 10,000 Metal ×3', status: 'Active' },
  { code: 'FURTHERFUTURE', rewards: '30m Universal Speedups ×3, 10,000 Water ×3, 10,000 Metal ×3', status: 'Active' },
  { code: 'CHAMPIONSPIRIT', rewards: 'Champion Progression Pack & Resources', status: 'Active' },
  { code: 'PLAYONPC2026', rewards: 'PC / Steam Launch Celebration Pack & Resources', status: 'Active' },
  { code: 'FLEET777', rewards: 'Fleet Resource & Speedup Pack', status: 'Active' },
  { code: 'HERO777', rewards: 'Hero Recruitment & Resource Pack', status: 'Active' },
  { code: 'AKTUBE0327', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'Bdwayne', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'FantasyLibrary', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'fujinattugift', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'GAMEMA27', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'ggya0327', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'hawkeyegamegift', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'TONBOKIRI', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'ugeple007', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'yamamidoriirogift', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'YUNSEO0327', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'yuyu', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'yuyu3155', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'YObonus', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'vinegar2026', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'sixwong', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'pudding1223', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'mizuyuno', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'Misoshirudayo', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'niu0716', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'HIT114', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'HMT888', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'JiForceV', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'KOOGNUJ0', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'LEVELMAP0327', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'NARI0327', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'NATV0327', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'nemaru', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'ranchannelgift', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'SSAMDOL0327', rewards: 'Creator Promo Pack & Resources', status: 'Active' },
  { code: 'FGFAnnivCheers', rewards: 'Anniversary Celebration Pack & Resources', status: 'Event / Limited' },
  { code: 'FNDBOO26', rewards: 'Seasonal Event Pack & Resources', status: 'Event / Limited' },
];

export const REDEMPTION_STEPS = [
  'Launch Foundation: Galactic Frontier on Mobile or PC (Steam).',
  'Tap your Profile Icon in the upper-left corner of the main screen.',
  'Open the Settings menu and navigate to the Account tab.',
  'Scroll down and tap the Redeem Gift Code button.',
  'Paste the active code (case-sensitive) and confirm Exchange.',
  'Open your in-game Mail to claim your rewards.',
];

export const GAME_EVENTS: GameEventGuide[] = [
  {
    id: 'port-raid',
    name: 'Port Raid / Port Occupation',
    scope: 'Guild',
    category: 'Guild War',
    cadence: 'Scheduled Guild War',
    summary:
      'Guild-level warfare to capture Star Ports and Planet Ports—the lifeblood of trade networks, regional influence, and passive resource income.',
    tactics: [
      'Only Commerce Guild Chairmen and Executive Managers can declare a Port War. Once the countdown hits zero, a strict 1-hour assault window opens.',
      'To attack a Planet Port, your guild must control a Star Port in the same or an adjacent star system (Level 1 Planet Ports are exempt as entry points). To attack a Star Port, you must hold at least one Planet Port in that system.',
      'Sync fleet arrivals with GOTG leadership for coordinated final-hit burst damage and match your flagship energy type against static port defenses.',
    ],
  },
  {
    id: 'shadowfront',
    name: 'Shadowfront (20-Player Guild PvP)',
    scope: 'Guild',
    category: 'Guild War',
    cadence: 'Scheduled Guild PvP',
    summary:
      'A strategic 20-player guild squad event focused entirely on map control and capturing Vaults rather than raw kill counts: "Kills win fights, but Vaults win Shadowfront."',
    tactics: [
      'Lesser Vaults generate steady Battle Points per second plus a chunk bonus if held when the "Brief Awakening" phase ends.',
      'Central Vaults offer higher points but often turn into meat-grinders—avoid over-committing your entire guild to the center while losing the outer map.',
      'Lower-power and F2P members play crucial roles by capturing uncontested Lesser Vaults and screening reinforcements.',
    ],
  },
  {
    id: 'trade-route-defense',
    name: 'Trade Route Defense',
    scope: 'Guild',
    category: 'PvE Co-op',
    cadence: 'Every ~5 Days',
    summary:
      'A 3-phase convoy escort event where your guild defends a massive dreadnought against escalating waves for rare blueprints (e.g., Blueprint – Opportunity).',
    tactics: [
      'Phase 1 (Swarm): Clear fast-moving small ships quickly with high-DPS setups.',
      'Phase 2 (Shrine Chaos): Balance escort duty while managing spread-out peripheral threats.',
      'Phase 3 (Flagship Boss): Pool server/guild damage on the massive flagship boss.',
      'Pro Secret (Semi-AFK): Manually position your fleet at an optimal choke point before the wave spawns, then toggle Auto-Battle—the AI snaps to new spawns faster than manual tapping.',
    ],
  },
  {
    id: 'guild-mobilization',
    name: 'Guild Mobilization',
    scope: 'Guild',
    category: 'PvE Co-op',
    cadence: 'Periodic Guild Milestone',
    summary:
      'Cooperative milestone event where guild members complete shared tasks to unlock high-tier pooled rewards, including rare Champion shards (such as Lily shards).',
    tactics: [
      'Coordinate task selection with GOTG officers so every member hits high-value point thresholds without wasting rare speed-ups.',
      'Active participation from all 129/129 members unlocks the top guild reward tiers.',
    ],
  },
  {
    id: 'top-100-traders',
    name: 'Top 100 Galactic Traders (Multi-Day)',
    scope: 'Solo',
    category: 'Solo / Leaderboard',
    cadence: 'Multi-Day Ranking Event (Day 1–4+)',
    summary:
      'High-stakes individual server leaderboard rewarding specific progression metrics each day (Construction → Champions → Crew/Nexus → Flagships).',
    tactics: [
      'Follow the Day 1–4+ Playbook strictly: never open milestone/blueprint chests or spend universal speed-ups on the wrong day.',
      'Use the Commission Stacking trick before Day 2 and Day 4 to surge past rivals.',
    ],
  },
  {
    id: 'calamity-event',
    name: 'Calamity Event (2-Day Sprint)',
    scope: 'Solo',
    category: 'Solo / Leaderboard',
    cadence: '2-Day Sprint (Spawns every 3h)',
    summary:
      'Fast-paced PvE boss sprint where Calamities spawn every 3 hours. Defeat 5 per day to maximize solo milestones like Cocoon Crystals and Blueprints.',
    tactics: [
      'Coordinate strike teams across time zones in guild chat so members never miss 3-hour spawn windows.',
      'Counter the Calamity boss energy type (Beam > Kinetic > Ion) for faster clears and lower repair costs.',
    ],
  },
  {
    id: 'project-daybreak',
    name: 'Project Daybreak & 8-Day Login',
    scope: 'Solo',
    category: 'Solo / Leaderboard',
    cadence: 'Server Launch (Days 1–8)',
    summary:
      'Introductory 5–6 day growth roadmap (Project Daybreak) paired with the 8-Day Login track that culminates in major flagship unlocks such as the Demerzel Star Flagship (Ion).',
    tactics: [
      'Never break your 8-Day Login streak—log in daily and claim rewards from the Event tab and in-game Mail.',
      'Align your flagship tokens (Gungnir for Beam, Gram for Kinetic, Demerzel for Ion) with the Champion roster you are investing in.',
      'Follow the Day 1–7 schedule above to avoid resource bottlenecks before PvP unlocks on Day 6.',
    ],
  },
  {
    id: 'vault-trial',
    name: 'Vault Trial & Battle Trials',
    scope: 'Solo',
    category: 'Solo / Leaderboard',
    cadence: 'Daily / Rotating Trials',
    summary:
      'Tactical solo combat trials testing squad synergy, manual dodging, and counter-picking against fixed enemy compositions.',
    tactics: [
      'Always counter the enemy fleet energy type (Beam > Kinetic > Ion > Beam) for the +5% damage bonus.',
      'Watch for red circular AoE telegraphs in ground trials and manually reposition your 3-hero squad out of danger.',
      'Save ultimate abilities for boss shield-breaks or phase transitions instead of firing on auto-cooldown.',
    ],
  },
  {
    id: 'arms-race',
    name: 'Guild Arms Race & Event Calendar',
    scope: 'Solo',
    category: 'Solo / Leaderboard',
    cadence: '24–48h Recurring Loop (UTC)',
    summary:
      'Fast-cycling progression sprints tracked in your in-game Event Calendar (synced to server creation UTC timestamp), rewarding construction, tech, and fleet upgrades.',
    tactics: [
      'Check the Event Calendar icon on your main HUD daily to see exact countdowns for Arms Race, Calamity, and Trade Route Defense.',
      'Never spend speed-ups or upgrade materials outside an active matching Arms Race window.',
    ],
  },
  {
    id: 'battle-trials',
    name: 'Dominion Warzone & Seasonal Arcs',
    scope: 'Guild',
    category: 'Seasonal',
    cadence: 'Seasonal / Multi-Server',
    summary:
      'Large-scale multi-server and seasonal campaigns (Season 2: The Usurper, Astral Alignment, Reignite the Stars, Port Parade Race) with Stellar Shop rewards.',
    tactics: [
      'Complete daily celebration missions first to unlock milestone chests without spending premium credits.',
      'Prepare ~6,000 magnetic resistance on endgame vessels when your server advances into Season 2.',
    ],
  },
];

export const LATEST_UPDATES: PatchHighlight[] = [
  {
    version: 'Season 2',
    title: 'Season 2 Rollout & Endgame Magnetic Resistance',
    details: [
      'Newer server batches advancing into Season 2 introduce higher-tier progression checks, including ~6,000 magnetic resistance requirements for endgame system vessels.',
      'Weekly rotating crew and weapon passes provide targeted progression paths.',
    ],
  },
  {
    version: 'Epoch of Fusion',
    title: 'LV35 Buildings, 4th Battle Queue & Steam PC Launch',
    details: [
      'Expanded late-game cap with Level 35 Mothership buildings and a 4th Battle Queue for multi-front fleet operations.',
      'Official PC client launched on Steam with full cross-platform progression.',
    ],
  },
  {
    version: 'Crew Meta',
    title: 'Economy & Commission Specialists',
    details: [
      'Holly Nico: Boosts Galactic Coins and shipment optimization.',
      'Boca Lopa: Scales research time reduction for faster tech trees.',
      'Murphy Riley: Enhances trader commissions and bonus chest triggers.',
    ],
  },
];
