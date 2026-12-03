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
  focus: string;
  scoreMetrics: string;
  actions: string[];
  proTrick: string;
}

export interface CabinModule {
  order: number;
  name: string;
  category: 'Core' | 'Survival' | 'Utility' | 'Recruitment';
  priority: 'Priority #1' | 'Essential' | 'Mid-Game';
  description: string;
  tip: string;
}

export interface GiftCode {
  code: string;
  rewards: string;
  status: 'Active' | 'Event / Limited';
}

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
    colorClass: 'text-purple-400',
    badgeClass: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
    borderClass: 'border-purple-500/40',
    glowClass: 'shadow-purple-500/10',
    tagline: 'Sustained High-Intensity Laser & INT Scaling',
    mechanics:
      'Excels in prolonged space engagements with high sustained damage. Deals +5% bonus damage against Kinetic fleets.',
    recommendedCore: 'Evan Rogers (SSS DPS) + Aliya (S Healer / Beam Sync) + Lily (SSS)',
  },
  Kinetic: {
    type: 'Kinetic',
    beats: 'Ion',
    weakTo: 'Beam',
    colorClass: 'text-rose-400',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    borderClass: 'border-rose-500/40',
    glowClass: 'shadow-rose-500/10',
    tagline: 'Heavy Projectile & Missile AoE Burst',
    mechanics:
      'Fires solid projectiles and thermal swarmers for devastating burst and wide-area AoE damage. Deals +5% bonus damage against Ion fleets.',
    recommendedCore: 'Zora Domini (SSS Carry) + Eva von Trier (S) + Doug Rockwell (S)',
  },
  Ion: {
    type: 'Ion',
    beats: 'Beam',
    weakTo: 'Kinetic',
    colorClass: 'text-sky-400',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    borderClass: 'border-sky-500/40',
    glowClass: 'shadow-sky-500/10',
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
    image: '/images/official/hero-1.png',
    tier: 'SSS',
    rarity: 'Legendary',
    energyTypes: ['Beam'],
    role: 'Balanced Attacker / Beam Specialist',
    scaling: 'ATK & Beam Amplification',
    spaceCombat:
      'Active "High-Energy Lasers" deals heavy sustained beam damage over time. Passives "Beam Amplification" and "Glacial Hunt" ramp his attack power in longer fights.',
    groundCombat:
      '"Killing Machine" converts normal attacks into heavy multi-hit melee strikes with continuously scaling output.',
    verdict: 'Premier DPS anchor for any Beam-focused flagship fleet.',
  },
  {
    id: 'zora-domini',
    name: 'Zora Domini',
    image: '/images/official/hero-2.png',
    tier: 'SSS',
    rarity: 'Legendary',
    energyTypes: ['Kinetic'],
    role: 'Kinetic DPS / Missile Strategist',
    scaling: 'INT & Missile AoE',
    spaceCombat:
      '"Unyielding Decree" launches thermal swarmers for massive wide-area AoE damage; "Vengeful Gaze" amplifies kinetic/missile flagship stats.',
    groundCombat:
      '"Vortex of Order" pulls grouped enemies together before detonating for heavy INT-based burst.',
    verdict: 'Mandatory core carry for Kinetic fleets and mob-clearing ground missions.',
  },
  {
    id: 'ajita',
    name: 'Ajita',
    image: '/images/official/hero-3.png',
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
    image: '/images/official/hero-4.png',
    tier: 'SSS',
    rarity: 'Legendary',
    energyTypes: ['Ion', 'Beam'],
    role: 'Dual-Synergy Hypercarry',
    scaling: 'Multi-Fleet Versatility',
    spaceCombat:
      'Rare dual-affinity versatility fitting seamlessly into both top-tier Ion and Beam compositions.',
    groundCombat:
      'High burst and reliable skill uptime across both single-target and wave encounters.',
    verdict: 'One of the highest-value pulls in the game due to dual-type flexibility.',
  },
  {
    id: 'aliya',
    name: 'Aliya',
    image: '/images/official/hero-5.png',
    tier: 'S',
    rarity: 'Legendary',
    energyTypes: ['Beam', 'Kinetic'],
    role: 'Hybrid Defender / Healer & Buffer',
    scaling: 'ATK + DEF Hybrid & Beam Sync',
    spaceCombat:
      'Deals damage while healing friendly targets. "Beam Sync" boosts team-wide beam ability damage by 10% for a critical burst window.',
    groundCombat:
      '"Reinforced Kick" delivers multi-stage AoE melee damage scaling off both ATK and DEF.',
    verdict: 'Essential sustain-tank hybrid; pairs best with Evan Rogers in Beam fleets.',
  },
  {
    id: 'jodie-beart',
    name: 'Jodie Béart',
    image: '/images/official/hero-6.png',
    tier: 'S',
    rarity: 'Legendary',
    energyTypes: ['Ion'],
    role: 'Ion Support / Tactician',
    scaling: 'Ion Fleet Synergy',
    spaceCombat:
      'Strong Ion enabler who pairs reliably with Ajita and Lily to maintain pressure against Beam opponents.',
    groundCombat:
      'Consistent ranged utility for 3-champion landing squads.',
    verdict: 'Reliable S-tier staple for Ion-focused accounts.',
  },
  {
    id: 'doug-rockwell',
    name: 'Doug Rockwell',
    image: '/images/official/hero-7.png',
    tier: 'S',
    rarity: 'Legendary',
    energyTypes: ['Beam', 'Kinetic'],
    role: 'Fleet Striker',
    scaling: 'Offensive Pressure',
    spaceCombat:
      'Flexible offensive commander who slots cleanly into either Beam or Kinetic setups.',
    groundCombat:
      'Solid frontline/midline damage output during story and exploration landings.',
    verdict: 'Great secondary DPS if you are missing one of the SSS carries.',
  },
  {
    id: 'eva-von-trier',
    name: 'Eva von Trier',
    image: '/images/official/hero-8.png',
    tier: 'S',
    rarity: 'Legendary',
    energyTypes: ['Kinetic', 'Beam'],
    role: 'Tactical Support / Sub-DPS',
    scaling: 'Kinetic & Beam Support',
    spaceCombat:
      'Frequently paired with Zora Domini to round out Kinetic missile fleets with extra utility and damage.',
    groundCombat:
      'Dependable crowd control and steady damage in prolonged landing stages.',
    verdict: 'Strong S-tier support-striker for Kinetic and hybrid fleets.',
  },
  {
    id: 'cocoon',
    name: 'Cocoon',
    image: '/images/official/hero-9.png',
    tier: 'A',
    rarity: 'Epic',
    energyTypes: ['Ion', 'Beam'],
    role: 'Utility Specialist',
    scaling: 'Budget Fleet Filler',
    spaceCombat:
      'Bridges early-to-mid-game Ion or Beam rosters before full Legendary lineups are unlocked.',
    groundCombat:
      'Serviceable utility skills for early planetary exploration.',
    verdict: 'Solid A-tier bridge champion for mid-game progression.',
  },
  {
    id: 'lucius-pullo',
    name: 'Lucius Pullo',
    image: '/images/official/hero-profile-4.png',
    tier: 'A',
    rarity: 'Epic',
    energyTypes: ['Beam', 'Kinetic'],
    role: 'Frontline Brawler',
    scaling: 'Balanced Stats',
    spaceCombat:
      'Provides steady stats for early Beam or Kinetic flagships.',
    groundCombat:
      'Durable enough to absorb early ground pressure while your carry deals damage.',
    verdict: 'Dependable A-tier early/mid-game filler.',
  },
  {
    id: 'kama-moai',
    name: 'Kama Moai',
    image: '/images/official/hero-profile-5.png',
    tier: 'A',
    rarity: 'Epic',
    energyTypes: ['Kinetic'],
    role: 'Kinetic Bruiser',
    scaling: 'Kinetic Synergy',
    spaceCombat:
      'Helps trigger Kinetic flagship resonance bonuses before you acquire full S/SSS Kinetic heroes.',
    groundCombat:
      'Respectable single-target and skirmish presence in early sectors.',
    verdict: 'Good budget Kinetic option.',
  },
  {
    id: 'klara',
    name: 'Klara',
    image: '/images/official/hero-profile-6.png',
    tier: 'B',
    rarity: 'Epic',
    energyTypes: ['Beam', 'Kinetic'],
    role: 'Early-Game Healer / Support',
    scaling: 'INT–INT–Normal DMG Buff',
    spaceCombat:
      'Budget-friendly sustain and standard attack cycle buff for early Beam flagship builds.',
    groundCombat:
      'Crucial early-game healer to keep your 3-champion strike team alive through tough landing incursions.',
    verdict: 'Use temporarily for early sustain, then replace with Aliya or higher-tier Legendaries.',
  },
  {
    id: 'phade',
    name: 'Phade',
    image: '/images/official/hero-profile-7.png',
    tier: 'B',
    rarity: 'Epic',
    energyTypes: ['Beam'],
    role: 'Starter Beam Support',
    scaling: 'Early Beam Synergy',
    spaceCombat:
      'Fills an empty Beam flagship slot early on.',
    groundCombat:
      'Basic ranged support until replaced by A/S-tier units.',
    verdict: 'Early-game placeholder only.',
  },
  {
    id: 'lani-verita',
    name: 'Lani Verita',
    image: '/images/official/hero-profile-8.png',
    tier: 'B',
    rarity: 'Epic',
    energyTypes: ['Ion', 'Kinetic'],
    role: 'Starter Tactician',
    scaling: 'Early Utility',
    spaceCombat:
      'Entry-level option for filling early Ion or Kinetic slots.',
    groundCombat:
      'Adequate for Chapter 1–3 landing missions; do not over-invest shards.',
    verdict: 'Temporary stepping stone.',
  },
  {
    id: 'riian-dessos',
    name: 'Riian Dessos',
    image: '/images/official/hero-profile-9.png',
    tier: 'B',
    rarity: 'Epic',
    energyTypes: ['Ion'],
    role: 'Starter Ion Unit',
    scaling: 'Early Ion Resonance',
    spaceCombat:
      'Helps activate basic Ion resonance early.',
    groundCombat:
      'Outscaled quickly by Ajita, Lily, and Jodie Béart.',
    verdict: 'Replace as soon as you pull A-tier or higher Ion champions.',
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
    focus: 'Project Daybreak: Base Infrastructure & Energy Core',
    scoreMetrics: 'Mothership Construction, Energy Core & Early Campaign',
    actions: [
      'Bind your account, redeem active gift codes, and follow the main story/questline strictly.',
      'Rush your Energy Core and essential life-support rooms (Food, Water, Oxygen, Crew Cabins).',
      'Use construction-specific speed-ups on high-power structural upgrades that count toward Day 1 milestones.',
    ],
    proTrick: 'Do NOT burn universal speed-ups or open blueprint/milestone chests early—hoard them for Day 2–5.',
  },
  {
    day: 'Day 2',
    focus: 'Military Expansion, Starry Recruitment & 3-Hero Squad',
    scoreMetrics: 'Champion Recruitment, Fragment Conversions & Ground Power',
    actions: [
      'Convert saved Champion Fragments, Training Manuals, and Food to level up a single core 3-hero landing squad.',
      'Push Starry Recruitment / Talent Recruitment milestones using saved recruitment tickets.',
      'Clear ground modes like Kaboom Robots and the Prime Radiant gauntlet.',
    ],
    proTrick:
      'Commission Stacking Trick: Complete daily commissions ahead of time and leave them unclaimed—claim the entire backlog on Day 2 or Day 4 to surge up the Top 100 leaderboard.',
  },
  {
    day: 'Day 3',
    focus: 'Technology, Research Lab, Crew & Nexus Expansion',
    scoreMetrics: 'Tech Power Rating, Deep Space Beacons & Echo Modules',
    actions: [
      'Invest heavily in the Research Lab (Economic & Military tech trees) using accumulated Technology Speed-ups.',
      'Spend saved Deep Space Beacons to pull high-tier crew specialists (Holly Nico, Boca Lopa, Murphy Riley).',
      'Upgrade Mothership Nexus structures with Echo Modules and push breakthroughs using Echoes of Deep Space.',
      'Join an active Commerce Guild ([GOTG]) for build helps, shared resources, and cooperative events.',
    ],
    proTrick:
      'Pre-Day 4 Alert: Do NOT spend Flagship Blueprints, Prismatic Cores, or Computational Components yet—save them for Day 4 reset!',
  },
  {
    day: 'Day 4',
    focus: 'Flagship Power, Blueprints & Fleet Might Surge',
    scoreMetrics: 'Flagship Leveling, Component Upgrades & Prismatic Cores',
    actions: [
      'Cash in stacked commissions and saved resources to level up your primary Flagship (Gungnir, Gram, or Demerzel).',
      'Spend saved Flagship Blueprints and empower components with Prismatic Cores for massive Fleet Might gains.',
      'Harvest large-scale Ice and Metal Ore nodes on the map and keep your Energy Core upgrading continuously.',
    ],
    proTrick:
      'Match your Flagship Energy Type, T4/T5 Combat Craft, and Champions before pushing Fleet Might milestones to maximize +20% synergy.',
  },
  {
    day: 'Day 5',
    focus: 'Project Daybreak All-Out Infrastructure & Dash Phase',
    scoreMetrics: 'Compound Power Rush & Pre-PvP Optimization',
    actions: [
      'Final major window to optimize Mothership infrastructure, promote Champions, and clear accumulated PvE stamina.',
      'Compound previous day tasks into Day 5 rush milestones before regional PvP breaks out on Day 6.',
      'Finalize your Flagship weapon tree (Beam, Kinetic, or Ion) and align Commerce Guild tech.',
    ],
    proTrick: 'Hold a small reserve of speed-ups and Prismatic Cores for the final 30 minutes before daily reset.',
  },
  {
    day: 'Day 6',
    focus: 'Server-Wide Showdown, Initial PvP & Port Occupations',
    scoreMetrics: 'PvP Skirmishes, Star Port Control & Guild Mobilization',
    actions: [
      'Major server-wide and Guild-vs-Guild (GvG) conflicts unlock across Star Ports and Border Regions.',
      'Coordinate with GOTG Chairmen and Executive Managers for timed Port Raid assault windows.',
      'Verify your defensive fleet energy counter setup before logging off.',
    ],
    proTrick: 'Always scout enemy flagship energy types before engaging (+5% counter damage: Beam > Kinetic > Ion).',
  },
  {
    day: 'Day 7',
    focus: 'Settlement, Rankings & Dominion Warzone Prep',
    scoreMetrics: 'Opening-Week Leaderboard Payouts & Weekly Resets',
    actions: [
      'Lock in opening-week leaderboard standings and claim ranking reward chests.',
      'Claim your 8-Day Login streak milestones (building toward the Demerzel Ion Flagship unlock).',
      'Organize guild squads for recurring multi-server events like Shadowfront and Dominion Warzone.',
    ],
    proTrick: 'Never break your 8-Day Login streak—even a quick 1-minute login secures cumulative flagship tokens.',
  },
];

export const MOTHERSHIP_CABINS: CabinModule[] = [
  {
    order: 1,
    name: 'Energy Core',
    category: 'Core',
    priority: 'Priority #1',
    description:
      'The spine of your entire mothership. Gates every other room, raises Champion & Flagship level caps, expands rally capacity, and unlocks higher-tier Planetary Ports.',
    tip: 'Follow your main quest line—it paces Energy Core upgrades alongside Metal & Water income.',
  },
  {
    order: 2,
    name: 'Oxygen Farm & Water Recycler',
    category: 'Survival',
    priority: 'Essential',
    description:
      'Maintains deep-space life support for your crew. Neglecting life support causes onboard emergencies and stalls construction.',
    tip: 'Keep Oxygen and Water production ahead of your crew population growth.',
  },
  {
    order: 3,
    name: 'Food Processing & Crew Cabins',
    category: 'Survival',
    priority: 'Essential',
    description:
      'Houses your workforce and Champions while boosting construction efficiency and Champion leveling.',
    tip: 'Upgrade Crew Cabins right after Energy Core thresholds to avoid workforce bottlenecks.',
  },
  {
    order: 4,
    name: 'Repair Cabin',
    category: 'Utility',
    priority: 'Essential',
    description:
      'Fixes hull damage and recovers combat craft between hazardous space exploration and fleet battles.',
    tip: 'Always keep Metal Shards stocked for rapid fleet repairs.',
  },
  {
    order: 5,
    name: 'Recruitment Hall',
    category: 'Recruitment',
    priority: 'Mid-Game',
    description:
      'Unlocks and manages Star Crew recruitment, allowing you to pull Epic & Legendary Champions and collect shards.',
    tip: 'Save recruitment tickets/cores for targeted banners or server events.',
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
